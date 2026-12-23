import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, useLocation } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api_base", () => ({ apiBase: "/api" }));

const auth = vi.hoisted(() => ({ user: null, sessionReady: true, refreshSession: vi.fn() }));
vi.mock("@/AuthContext", () => ({ useAuth: () => auth }));

import ContinueFromApp from "@/pages/ContinueFromApp";
import SignIn from "@/pages/SignIn";
import { ACCOUNT_SUBSCRIPTION_URL } from "@/lib/site";
import { stubResizeObserver } from "./dom_stubs";

const challenge = "the-challenge";
const codeLabel = "Code from your authenticator app, or a backup code";
const account = { user_id: "u1", username: "maya", email: "maya@misty.dev" };

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

const asked = () => json({ code: "second_factor_required", challenge }, 401);
const refused = (code: string) => () => json({ code }, 401);

function serve(answers: (() => Response | Promise<Response>)[], more: Record<string, () => Response> = {}) {
  const queue = [...answers];
  const fetch = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>((url) => {
    if (url === "/api/auth/second-factor") return Promise.resolve(queue.shift()!());
    if (url === "/api/login") return Promise.resolve(asked());
    return Promise.resolve(more[url]?.() ?? json({ message: "unexpected" }, 500));
  });
  vi.stubGlobal("fetch", fetch);
  return {
    urls: () => fetch.mock.calls.map(([url]) => url),
    codes: () =>
      fetch.mock.calls
        .filter(([url]) => url === "/api/auth/second-factor")
        .map(([, init]) => JSON.parse(String(init!.body)) as { challenge: string; code: string }),
  };
}

function Where() {
  const location = useLocation();
  return (
    <p>
      At {location.pathname} from {(location.state as { from?: string } | null)?.from ?? "nowhere"}
    </p>
  );
}

function renderAt(path: string, element: React.ReactNode, entry: object = {}) {
  const router = createMemoryRouter(
    [
      { path, element },
      { path: "*", element: <Where /> },
    ],
    { initialEntries: [{ pathname: path, ...entry }] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

function enterPassword() {
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "maya@misty.dev" } });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: "a long password" } });
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
}

async function enterCode(code: string) {
  fireEvent.change(await screen.findByLabelText(codeLabel), { target: { value: code } });
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
}

beforeEach(() => {
  auth.refreshSession.mockReset();
  auth.refreshSession.mockResolvedValue({ id: "u1" });
  sessionStorage.clear();
  stubResizeObserver();
  window.history.replaceState(null, "", "/pricing");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("two-factor at sign-in", () => {
  it("asks for the code after the password, then signs in as usual", async () => {
    const server = serve([() => json(account)]);
    const onSignedIn = vi.fn();
    renderAt("/signin", <SignIn onSignedIn={onSignedIn} />, { state: { from: "/pricing#plans" } });
    enterPassword();

    expect(await screen.findByRole("heading", { name: "Enter your code" })).toBeInTheDocument();
    expect(screen.getByLabelText(codeLabel)).toHaveFocus();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeDisabled();
    expect(auth.refreshSession).not.toHaveBeenCalled();
    await enterCode("123 456");

    await waitFor(() => expect(window.location.hash).toBe("#plans"));
    expect(server.codes()).toEqual([{ challenge, code: "123456" }]);
    expect(onSignedIn).toHaveBeenCalledWith(
      { id: "u1", name: "maya", email: "maya@misty.dev" },
      { email: "maya@misty.dev", password: "a long password", me: { id: "u1" } },
    );
  });

  it("lets a wrong code be tried again without refreshing the session", async () => {
    const server = serve([refused("wrong_code"), () => json(account)]);
    renderAt("/signin", <SignIn />);
    enterPassword();
    await enterCode("000000");
    expect(await screen.findByRole("alert")).toHaveTextContent("That code didn't work.");
    expect(auth.refreshSession).not.toHaveBeenCalled();

    await enterCode("123456");
    await waitFor(() => expect(auth.refreshSession).toHaveBeenCalledOnce());
    expect(server.codes().map(({ code }) => code)).toEqual(["000000", "123456"]);
    expect(server.urls()).not.toContain("/api/auth/refresh");
  });

  it("takes a backup code", async () => {
    const server = serve([() => json(account)]);
    renderAt("/signin", <SignIn />);
    enterPassword();
    await enterCode(" ABCD-EFGH-IJKL-MNOP ");
    await waitFor(() => expect(auth.refreshSession).toHaveBeenCalled());
    expect(server.codes()).toEqual([{ challenge, code: "ABCD-EFGH-IJKL-MNOP" }]);
  });

  it("goes back to the password when the challenge has expired", async () => {
    serve([refused("second_factor_expired")]);
    renderAt("/signin", <SignIn />);
    enterPassword();
    await enterCode("123456");
    expect(await screen.findByLabelText("Password")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("maya@misty.dev");
    expect(screen.getByRole("alert")).toHaveTextContent("That took too long, or there were too many tries.");
    expect(auth.refreshSession).not.toHaveBeenCalled();
  });

  it.each<[string, () => Response | Promise<Response>, string]>([
    ["there were too many tries", () => new Response("too many requests", { status: 429 }), "Wait a minute"],
    ["the server fails", () => new Response("internal error", { status: 500 }), "Something went wrong. Try again."],
    ["the server can't be reached", () => Promise.reject(new TypeError("Failed to fetch")), "Could not connect"],
  ])("keeps the code step when %s", async (_when, answer, message) => {
    serve([answer]);
    renderAt("/signin", <SignIn />);
    enterPassword();
    await enterCode("123456");
    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    expect(screen.getByLabelText(codeLabel)).toHaveValue("123456");
    expect(screen.getByRole("button", { name: "Sign in" })).toBeEnabled();
  });

  it("offers the card page when a failed payment suspended the account", async () => {
    serve([() => json({ code: "account_suspended", message: "Suspended", proof: "p1" }, 403)], {
      [ACCOUNT_SUBSCRIPTION_URL]: () =>
        json({ subscribed: true, status: "past_due", cancel_at_period_end: false }),
    });
    renderAt("/signin", <SignIn />);
    enterPassword();
    await enterCode("123456");
    expect(await screen.findByRole("button", { name: "Update card" })).toBeInTheDocument();
  });

  it("says so on the sign-in form when the account can't be read after a right code", async () => {
    auth.refreshSession.mockRejectedValue(new Error("Failed to load account"));
    serve([() => json(account)]);
    renderAt("/signin", <SignIn />);
    enterPassword();
    await enterCode("123456");
    expect(await screen.findByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Failed to load account");
  });

  it("goes back to the password on request", async () => {
    serve([]);
    renderAt("/signin", <SignIn />);
    enterPassword();
    fireEvent.click(await screen.findByRole("button", { name: "Back to sign in" }));
    expect(screen.getByLabelText("Email")).toHaveValue("maya@misty.dev");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("keeps the challenge and code out of the address, history, storage and logs", async () => {
    const logs = (["log", "info", "warn", "error", "debug"] as const).map((level) =>
      vi.spyOn(console, level).mockImplementation(() => {}),
    );
    serve([refused("wrong_code")]);
    const router = renderAt("/signin", <SignIn />);
    enterPassword();
    await enterCode("424242");
    await screen.findByRole("alert");
    const kept = JSON.stringify([
      router.state.location,
      window.location.href,
      window.history.state,
      Object.entries(sessionStorage),
      Array.from({ length: localStorage.length }, (_, index) => localStorage.getItem(localStorage.key(index)!)),
      logs.flatMap((log) => log.mock.calls.map((call) => call.map(String))),
    ]);
    expect(kept).not.toContain(challenge);
    expect(kept).not.toContain("424242");
  });
});

describe("two-factor after Google", () => {
  it("asks for the code, then goes where the Google sign-in was headed", async () => {
    sessionStorage.setItem("misty.google-sign-in", JSON.stringify({ token: "flow", returnTo: "/pricing#plans" }));
    window.history.replaceState(null, "", "/pricing#google_code=back-from-google");
    const server = serve([() => json(account)], { "/api/auth/google/complete": asked });
    renderAt("/signin", <SignIn />);
    await enterCode("123456");
    await waitFor(() => expect(window.location.hash).toBe("#plans"));
    expect(auth.refreshSession).toHaveBeenCalledOnce();
    expect(server.codes()).toEqual([{ challenge, code: "123456" }]);
    expect(server.urls()).toEqual(["/api/auth/google/complete", "/api/auth/second-factor"]);
  });
});

describe("two-factor when continuing from the app", () => {
  const link = { search: "?next=/settings/subscription", hash: "#code=one-time" };

  it("asks for the code, then goes where the app asked", async () => {
    const server = serve([() => json(account)], { "/api/auth/web-handoff": asked });
    renderAt("/continue", <ContinueFromApp />, link);
    await enterCode("123456");
    expect(await screen.findByText("At /settings/subscription from nowhere")).toBeInTheDocument();
    expect(auth.refreshSession).toHaveBeenCalledOnce();
    expect(server.urls()).toEqual(["/api/auth/web-handoff", "/api/auth/second-factor"]);
  });

  it("offers sign-in when the challenge has expired", async () => {
    serve([refused("second_factor_expired")], { "/api/auth/web-handoff": asked });
    renderAt("/continue", <ContinueFromApp />, link);
    await enterCode("123456");
    expect(await screen.findByRole("status")).toHaveTextContent("This link has expired or was already used.");
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("At /signin from /settings/subscription")).toBeInTheDocument();
  });
});

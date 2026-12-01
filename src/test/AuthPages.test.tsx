import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, useLocation } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api_base", () => ({ apiBase: "/api" }));

const auth = vi.hoisted(() => ({
  user: null,
  sessionReady: true,
  refreshSession: vi.fn(),
}));
const postProofForm = vi.hoisted(() => vi.fn());

vi.mock("@/AuthContext", () => ({ useAuth: () => auth }));
vi.mock("@/lib/account_proof", async (original) => ({
  ...(await original<typeof import("@/lib/account_proof")>()),
  postProofForm,
}));

import CloudWelcome from "@/pages/CloudWelcome";
import ContinueFromApp from "@/pages/ContinueFromApp";
import Register from "@/pages/Register";
import SignIn from "@/pages/SignIn";
import SignInLink from "@/pages/SignInLink";
import { ACCOUNT_SUBSCRIPTION_URL, BILLING_URL } from "@/lib/site";
import { stubResizeObserver } from "./dom_stubs";

type Route = (init: RequestInit | undefined) => Response;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

function serve(routes: Record<string, Route>) {
  const fetch = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const route = routes[String(input)];
    return Promise.resolve(route ? route(init) : json({ message: "unexpected" }, 500));
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

function Where() {
  const location = useLocation();
  return (
    <p>
      At {location.pathname} from {(location.state as { from?: string } | null)?.from ?? "nowhere"}
    </p>
  );
}

function renderAt(element: React.ReactNode, path: string, state?: unknown) {
  const router = createMemoryRouter(
    [
      { path: path.split(/[?#]/)[0], element },
      { path: "*", element: <Where /> },
    ],
    { initialEntries: [{ pathname: path.split(/[?#]/)[0], search: path.match(/\?[^#]*/)?.[0] ?? "", hash: path.match(/#.*/)?.[0] ?? "", state }] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

beforeEach(() => {
  auth.refreshSession.mockReset();
  auth.refreshSession.mockResolvedValue({});
  postProofForm.mockReset();
  sessionStorage.clear();
  stubResizeObserver();
  window.history.replaceState(null, "", "/");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("sign in", () => {
  function fill() {
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "maya@misty.dev" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "a long password" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
  }

  it("signs in, refreshes the session and hands the account to the caller", async () => {
    const me = { id: "u1" };
    auth.refreshSession.mockResolvedValue(me);
    serve({ "/api/login": () => json({ user_id: "u1", username: "maya", email: "maya@misty.dev" }) });
    const onSignedIn = vi.fn();
    renderAt(<SignIn onSignedIn={onSignedIn} />, "/signin", { from: "/settings/privacy" });
    fill();
    await waitFor(() =>
      expect(onSignedIn).toHaveBeenCalledWith(
        { id: "u1", name: "maya", email: "maya@misty.dev" },
        { email: "maya@misty.dev", password: "a long password", me },
      ),
    );
    expect(auth.refreshSession).toHaveBeenCalled();
  });

  it("says when the server can't be reached", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject("offline")));
    renderAt(<SignIn />, "/signin");
    fill();
    expect(await screen.findByText("Could not connect to server")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeEnabled();
  });

  it("opens the card page and goes back from it", async () => {
    serve({
      "/api/login": () => json({ code: "account_suspended", message: "Suspended", proof: "p1" }, 403),
      [ACCOUNT_SUBSCRIPTION_URL]: () => json({ subscribed: true, status: "past_due", cancel_at_period_end: false }),
    });
    renderAt(<SignIn />, "/signin");
    fill();
    fireEvent.click(await screen.findByRole("button", { name: "Update card" }));
    expect(postProofForm).toHaveBeenCalledWith(expect.stringMatching(/\/account\/portal$/), "p1");
  });

  it("links to creating an account, keeping where to go after", async () => {
    renderAt(<SignIn />, "/signin", { from: "/pricing" });
    fireEvent.click(screen.getByRole("link", { name: "Don’t have an account? Create one" }));
    expect(await screen.findByText("At /register from /pricing")).toBeInTheDocument();
  });

  it("explains a Google sign-in Google refused", () => {
    window.history.replaceState(null, "", "/signin#google_error=access_denied");
    renderAt(<SignIn />, "/signin");
    expect(screen.getByText("Google sign-in was cancelled.")).toBeInTheDocument();
    expect(window.location.hash).toBe("");
  });

  it("finishes a Google sign-in that came back with a code", async () => {
    sessionStorage.setItem("misty.google-sign-in", JSON.stringify({ token: "flow", returnTo: "/pricing" }));
    const fetch = serve({ "/api/auth/google/complete": () => json({}) });
    window.history.replaceState(null, "", "/signin#google_code=back-from-google");
    renderAt(<SignIn />, "/signin");
    expect(screen.getByRole("button", { name: "Sign in" })).toBeDisabled();
    await waitFor(() => expect(auth.refreshSession).toHaveBeenCalled());
    expect(JSON.parse(String(fetch.mock.calls[0][1]!.body))).toEqual({ flow_token: "flow", completion_code: "back-from-google" });
  });

  it("says when a Google sign-in can't be finished", async () => {
    window.history.replaceState(null, "", "/signin#google_code=stale");
    renderAt(<SignIn />, "/signin");
    expect(await screen.findByText("This Google sign-in has expired. Try again.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeEnabled();
  });

  it("offers the card page when a Google sign-in finds the account suspended for payment", async () => {
    sessionStorage.setItem("misty.google-sign-in", JSON.stringify({ token: "flow", returnTo: null }));
    serve({
      "/api/auth/google/complete": () => json({ code: "account_suspended", message: "Suspended", proof: "p2" }, 403),
      [ACCOUNT_SUBSCRIPTION_URL]: () => json({ subscribed: true, status: "unpaid", cancel_at_period_end: false }),
    });
    window.history.replaceState(null, "", "/signin#google_code=x");
    renderAt(<SignIn />, "/signin");
    fireEvent.click(await screen.findByRole("button", { name: "Back to sign in" }));
    expect(await screen.findByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("starts a Google sign-in, remembering where to return", async () => {
    serve({ "/api/auth/google": () => json({ url: "https://accounts.example/auth", flow_token: "f1" }) });
    renderAt(<SignIn />, "/signin", { from: "/download" });
    fireEvent.click(screen.getByRole("button", { name: "Continue with Google" }));
    await waitFor(() => expect(sessionStorage.getItem("misty.google-sign-in")).not.toBeNull());
    expect(JSON.parse(sessionStorage.getItem("misty.google-sign-in")!)).toEqual({ token: "f1", returnTo: "/download" });
  });

  it("says when Google sign-in can't start", async () => {
    serve({ "/api/auth/google": () => json({ message: "Google sign-in is off" }, 503) });
    renderAt(<SignIn />, "/signin");
    fireEvent.click(screen.getByRole("button", { name: "Continue with Google" }));
    expect(await screen.findByText("Google sign-in is off")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue with Google" })).toBeEnabled();
  });
});

describe("create an account", () => {
  function fill(password = "a good password!") {
    fireEvent.change(screen.getByLabelText("Username"), { target: { value: "maya" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "maya@misty.dev" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: password } });
  }

  it("waits for the terms to be accepted", () => {
    renderAt(<Register />, "/register");
    expect(screen.getByRole("button", { name: "Create account" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Continue with Google" })).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("button", { name: "Create account" })).toBeEnabled();
    expect(screen.getByRole("link", { name: "Terms of service" })).toHaveAttribute("href", "/terms");
  });

  it("refuses a weak password before asking the server", () => {
    const fetch = serve({});
    renderAt(<Register />, "/register");
    fill("short");
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(screen.getByText("Use at least 8 characters.")).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("asks to confirm the email when the server wants that", async () => {
    const fetch = serve({ "/api/register": () => json({ status: "confirm_email" }) });
    renderAt(<Register />, "/register");
    fill();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(await screen.findByRole("status")).toHaveTextContent("We sent a link to maya@misty.dev.");
    expect(JSON.parse(String(fetch.mock.calls[0][1]!.body))).toEqual({
      username: "maya",
      email: "maya@misty.dev",
      password: "a good password!",
    });
    expect(auth.refreshSession).not.toHaveBeenCalled();
  });

  it("signs straight in when no confirmation is needed", async () => {
    serve({ "/api/register": () => json({}) });
    renderAt(<Register />, "/register", { from: "/pricing" });
    fill();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    await waitFor(() => expect(auth.refreshSession).toHaveBeenCalled());
  });

  it("shows why the server refused", async () => {
    serve({ "/api/register": () => json({ message: "That email is taken" }, 409) });
    renderAt(<Register />, "/register");
    fill();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(await screen.findByText("That email is taken")).toBeInTheDocument();
  });

  it("says when the server can't be reached", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject("offline")));
    renderAt(<Register />, "/register");
    fill();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));
    expect(await screen.findByText("Could not connect to server")).toBeInTheDocument();
  });

  it("links back to sign in", async () => {
    renderAt(<Register />, "/register", { from: "/download" });
    fireEvent.click(screen.getByRole("link", { name: "Already have an account? Sign in" }));
    expect(await screen.findByText("At /signin from /download")).toBeInTheDocument();
  });
});

describe("continue from the app", () => {
  it("redeems the app's code, then goes where the app asked", async () => {
    const fetch = serve({ "/api/auth/web-handoff": () => json({}) });
    const router = renderAt(<ContinueFromApp />, "/continue?next=/settings/subscription#code=%20one-time%20");
    expect(await screen.findByText("At /settings/subscription from nowhere")).toBeInTheDocument();
    expect(JSON.parse(String(fetch.mock.calls[0][1]!.body))).toEqual({ code: "one-time" });
    expect(auth.refreshSession).toHaveBeenCalled();
    expect(router.state.location.hash).toBe("");
  });

  it("goes home when the app asks for somewhere off the site", async () => {
    serve({ "/api/auth/web-handoff": () => json({}) });
    auth.refreshSession.mockRejectedValue(new Error("no session"));
    const router = renderAt(<ContinueFromApp />, "/continue?next=//evil.example#code=abc");
    await waitFor(() => expect(router.state.location.pathname).toBe("/"));
  });

  it("offers sign in when the link was already used", async () => {
    serve({ "/api/auth/web-handoff": () => json({ message: "used" }, 400) });
    renderAt(<ContinueFromApp />, "/continue?next=/pricing#code=abc");
    fireEvent.click(await screen.findByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("At /signin from /pricing")).toBeInTheDocument();
  });

  it("offers sign in when there is no code", () => {
    const fetch = serve({});
    renderAt(<ContinueFromApp />, "/continue");
    expect(screen.getByRole("status")).toHaveTextContent("This link has expired or was already used.");
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("get a sign-in link", () => {
  it("posts the email to billing", () => {
    renderAt(<SignInLink />, "/sign-in");
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "maya@misty.dev" } });
    const form = screen.getByRole("button", { name: "Email me a link" }).closest("form")!;
    expect(form).toHaveAttribute("action", `${BILLING_URL}/sign-in-link`);
    expect(form).toHaveAttribute("method", "post");
    expect(new FormData(form).get("email")).toBe("maya@misty.dev");
    expect(screen.getByRole("link", { name: "Run a server" })).toBeInTheDocument();
  });

  it("says the link is on its way", () => {
    renderAt(<SignInLink />, "/sign-in?sent=1");
    expect(screen.getByRole("status")).toHaveTextContent("a sign-in link is on its way");
    expect(screen.queryByRole("button", { name: "Email me a link" })).not.toBeInTheDocument();
  });
});

describe("after subscribing", () => {
  it("walks through getting started and links to the subscription", () => {
    renderAt(<CloudWelcome />, "/cloud/welcome");
    expect(screen.getByRole("link", { name: "Download" })).toHaveAttribute("href", "/download");
    const help = screen.getByRole("navigation", { name: "Subscription help" });
    expect(help).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Manage subscription" })).toHaveAttribute("href", "/settings/subscription");
  });
});

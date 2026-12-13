import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, useLocation } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api_base", () => ({ apiBase: "/api" }));

const auth = vi.hoisted(() => ({
  user: null as { id: string; name: string; email: string } | null,
  sessionReady: true,
  logout: vi.fn(),
  setUser: vi.fn(),
  refreshSession: vi.fn(),
}));

vi.mock("@/AuthContext", () => ({ useAuth: () => auth }));

import { AccountSettingsDialog } from "@/pages/AccountSettings";
import type { MeResponse } from "@/pages/AccountSettings/api";
import type { Tab } from "@/pages/AccountSettings/tabs";
import { useUserStore } from "@/store/user_store";

const me: MeResponse = {
  id: "user-1",
  username: "maya",
  email: "maya@misty.dev",
  provider: "misty",
  created_at: "2026-02-03T12:00:00Z",
  avatar_version: 2,
};

type Route = (init: RequestInit | undefined) => Response | Promise<Response>;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

let routes: Record<string, Route>;

function serve(extra: Record<string, Route> = {}) {
  routes = {
    "/api/me": () => json(me),
    "/api/me/invite-code": () => json({ code: "INVITE9" }),
    "/api/me/sessions": () => json({ sessions: [] }),
    "/api/me/settings": (init) =>
      init?.method === "PUT"
        ? new Response(null, { status: 204 })
        : json({ email_updates_enabled: true, analytics_enabled: false, error_reporting_enabled: true }),
    ...extra,
  };
  const fetch = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const route = routes[String(input)];
    return Promise.resolve(route ? route(init) : json({}, 503));
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

function SignInProbe() {
  const location = useLocation();
  return <p>Sign in page from {(location.state as { from?: string } | null)?.from ?? "nowhere"}</p>;
}

function renderDialog({
  path = "/",
  tab,
  onTabChange,
}: { path?: string; tab?: Tab; onTabChange?: (tab: Tab) => void } = {}) {
  const onOpenChange = vi.fn();
  const router = createMemoryRouter(
    [
      {
        path: "*",
        element: <AccountSettingsDialog open onOpenChange={onOpenChange} tab={tab} onTabChange={onTabChange} />,
      },
      { path: "/signin", element: <SignInProbe /> },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
  return { onOpenChange, router };
}

beforeEach(() => {
  auth.user = { id: me.id, name: me.username, email: me.email };
  auth.sessionReady = true;
  auth.logout.mockReset();
  auth.setUser.mockReset();
  useUserStore.getState().clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("opening account settings", () => {
  it("loads the account and shows its details", async () => {
    const fetch = serve();
    renderDialog();
    expect(await screen.findByDisplayValue("maya")).toBeInTheDocument();
    expect(screen.getByDisplayValue("maya@misty.dev")).toBeDisabled();
    expect(screen.getByText("user-1")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Forgot your password?" })).toHaveAttribute("href", "/sign-in");
    expect(useUserStore.getState().me).toEqual(me);
    expect(fetch.mock.calls.some(([url]) => String(url) === "/api/me")).toBe(true);
  });

  it("uses the account already loaded", async () => {
    useUserStore.getState().setMe({ ...me, provider: "google" });
    const fetch = serve();
    renderDialog();
    expect(screen.getByDisplayValue("maya")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Forgot your password?" })).not.toBeInTheDocument();
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(fetch.mock.calls.some(([url]) => String(url) === "/api/me")).toBe(false);
  });

  it("says when the account can't be loaded", async () => {
    serve({ "/api/me": () => new Response("Database is down", { status: 500 }) });
    renderDialog();
    expect(await screen.findByText("Database is down")).toBeInTheDocument();
    expect(screen.getByText("Account details are unavailable")).toBeInTheDocument();
  });

  it("signs out when the session has ended", async () => {
    serve({ "/api/me": () => new Response("", { status: 401 }), "/api/auth/refresh": () => new Response("", { status: 401 }) });
    const { onOpenChange } = renderDialog();
    await waitFor(() => expect(auth.logout).toHaveBeenCalledWith("/signin"));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("sends a signed-out visitor to sign in, then back to the settings page", async () => {
    auth.user = null;
    serve();
    const { onOpenChange } = renderDialog({ path: "/settings/privacy", tab: "privacy" });
    expect(await screen.findByText("Sign in page from /settings/privacy")).toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("sends a signed-out visitor to sign in without a way back from elsewhere", async () => {
    auth.user = null;
    serve();
    renderDialog({ path: "/pricing" });
    expect(await screen.findByText("Sign in page from nowhere")).toBeInTheDocument();
  });

  it("waits for the session check before deciding", async () => {
    auth.user = null;
    auth.sessionReady = false;
    serve();
    const { onOpenChange } = renderDialog();
    await act(() => Promise.resolve());
    expect(onOpenChange).not.toHaveBeenCalled();
  });
});

describe("moving between sections", () => {
  it("switches sections and closes", async () => {
    serve();
    const { onOpenChange } = renderDialog();
    await screen.findByDisplayValue("maya");
    const nav = screen.getByRole("navigation", { name: "Account settings sections" });
    fireEvent.click(within(nav).getByRole("button", { name: "Privacy" }));
    expect(await screen.findByRole("switch", { name: "Product update emails" })).toBeChecked();
    fireEvent.click(within(nav).getByRole("button", { name: "Subscription" }));
    expect(screen.queryByRole("switch", { name: "Product update emails" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close account settings" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("reports the section picked when the page owns it", async () => {
    serve();
    const onTabChange = vi.fn();
    renderDialog({ tab: "privacy", onTabChange });
    const nav = screen.getByRole("navigation", { name: "Account settings sections" });
    fireEvent.click(within(nav).getByRole("button", { name: "Profile" }));
    expect(onTabChange).toHaveBeenCalledWith("account");
  });
});

describe("the profile", () => {
  it("saves a new username and shares it with the rest of the site", async () => {
    const fetch = serve({ "/api/me/username": () => json({ username: "maya_lin" }) });
    renderDialog();
    const field = await screen.findByDisplayValue("maya");
    const save = screen.getByRole("button", { name: "Save changes" });
    expect(save).toBeDisabled();
    fireEvent.change(field, { target: { value: "   " } });
    expect(save).toBeDisabled();
    fireEvent.change(field, { target: { value: " maya lin " } });
    fireEvent.click(save);
    expect(await screen.findByText("Saved.")).toBeInTheDocument();
    expect(screen.getByDisplayValue("maya_lin")).toBeInTheDocument();
    const put = fetch.mock.calls.find(([url]) => String(url) === "/api/me/username")!;
    expect(JSON.parse(String(put[1]!.body))).toEqual({ username: "maya lin" });
    expect(useUserStore.getState().me?.username).toBe("maya_lin");
    expect(auth.setUser).toHaveBeenCalledWith({ id: me.id, name: "maya_lin", email: me.email });
  });

  it("clears the saved note after a moment", async () => {
    serve({ "/api/me/username": () => json({ username: "maya2" }) });
    renderDialog();
    fireEvent.change(await screen.findByDisplayValue("maya"), { target: { value: "maya2" } });
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(screen.getByText("Saved.")).toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(2500));
    expect(screen.queryByText("Saved.")).not.toBeInTheDocument();
  });

  it("shows why a username was refused", async () => {
    serve({ "/api/me/username": () => new Response("That username is taken", { status: 409 }) });
    renderDialog();
    fireEvent.change(await screen.findByDisplayValue("maya"), { target: { value: "taken" } });
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("That username is taken");
  });

  it("offers an invite link", async () => {
    serve();
    renderDialog();
    expect(await screen.findByText(`${window.location.origin}/r/INVITE9`)).toBeInTheDocument();
  });

  it("says when the invite link isn't available", async () => {
    serve({ "/api/me/invite-code": () => new Response("", { status: 500 }) });
    renderDialog();
    expect(await screen.findByText("Your invite link isn't available right now.")).toBeInTheDocument();
  });
});

describe("the profile picture", () => {
  let blob: Blob | null;
  let context: CanvasRenderingContext2D | null;
  const close = vi.fn();

  beforeEach(() => {
    blob = new Blob(["png"], { type: "image/png" });
    context = { drawImage: vi.fn() } as unknown as CanvasRenderingContext2D;
    close.mockReset();
    vi.stubGlobal("createImageBitmap", vi.fn(() => Promise.resolve({ width: 800, height: 600, close })));
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() => context as never);
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((callback) => callback(blob));
  });

  async function choosePicture() {
    await screen.findByDisplayValue("maya");
    const input = screen.getByLabelText("Profile picture") as HTMLInputElement;
    const click = vi.spyOn(input, "click");
    fireEvent.click(screen.getByRole("button", { name: "Change picture" }));
    expect(click).toHaveBeenCalled();
    fireEvent.change(input, { target: { files: [new File(["x"], "me.jpg", { type: "image/jpeg" })] } });
  }

  it("crops the picture square, uploads it and shows the new version", async () => {
    const fetch = serve({ "/api/me/avatar": () => new Response(null, { status: 204 }) });
    renderDialog();
    await choosePicture();
    await waitFor(() => expect(useUserStore.getState().me?.avatar_version).toBe(3));
    expect(context!.drawImage).toHaveBeenCalledWith(expect.anything(), 100, 0, 600, 600, 0, 0, 512, 512);
    expect(close).toHaveBeenCalled();
    const upload = fetch.mock.calls.find(([url]) => String(url) === "/api/me/avatar")!;
    expect(upload[1]!.body).toBe(blob);
  });

  it("refuses a picture too large to upload", async () => {
    blob = new Blob([new Uint8Array(5 * 1024 * 1024 + 1)]);
    serve();
    renderDialog();
    await choosePicture();
    expect(await screen.findByText("That image is too large. Try a smaller one.")).toBeInTheDocument();
  });

  it("says when the picture can't be read or processed", async () => {
    context = null;
    serve();
    renderDialog();
    await choosePicture();
    expect(await screen.findByText("Could not read that image.")).toBeInTheDocument();

    context = { drawImage: vi.fn() } as unknown as CanvasRenderingContext2D;
    blob = null;
    fireEvent.change(screen.getByLabelText("Profile picture"), {
      target: { files: [new File(["x"], "me.png", { type: "image/png" })] },
    });
    expect(await screen.findByText("Could not process that image.")).toBeInTheDocument();
  });

  it("ignores an empty pick and a refusal that isn't an error", async () => {
    serve();
    vi.stubGlobal("createImageBitmap", vi.fn(() => Promise.reject("nope")));
    renderDialog();
    await screen.findByDisplayValue("maya");
    const input = screen.getByLabelText("Profile picture");
    fireEvent.change(input, { target: { files: [] } });
    fireEvent.change(input, { target: { files: [new File(["x"], "me.png")] } });
    expect(await screen.findByText("Could not update your picture.")).toBeInTheDocument();
  });
});

describe("deleting the account", () => {
  async function askToDelete() {
    await screen.findByDisplayValue("maya");
    const remove = screen.getByRole("button", { name: "Delete my account" });
    expect(remove).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "secret words" } });
    fireEvent.change(screen.getByLabelText("Type DELETE to confirm"), { target: { value: "delete" } });
    expect(remove).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Type DELETE to confirm"), { target: { value: "DELETE" } });
    fireEvent.click(remove);
    const confirm = await screen.findByRole("alertdialog");
    fireEvent.click(within(confirm).getByRole("button", { name: "Delete account" }));
  }

  it("schedules deletion and signs out", async () => {
    const fetch = serve({ "/api/me/deletion": () => json({ status: "scheduled" }) });
    renderDialog();
    await askToDelete();
    expect(await screen.findByText("Deletion requested.")).toBeInTheDocument();
    expect(auth.logout).toHaveBeenCalledWith("/");
    const request = fetch.mock.calls.find(([url]) => String(url) === "/api/me/deletion")!;
    expect(JSON.parse(String(request[1]!.body))).toEqual({ password: "secret words", confirmation: "DELETE" });
  });

  it("names the Spaces to hand over first", async () => {
    serve({ "/api/me/deletion": () => json({ spaces: [{ id: "s1", name: "Design team" }, { id: "s2", name: "Family" }] }, 409) });
    renderDialog();
    await askToDelete();
    expect(await screen.findByText("Design team")).toBeInTheDocument();
    expect(screen.getByText("Family")).toBeInTheDocument();
    expect(screen.getByText("Hand over or delete the spaces you own before deleting the account.")).toBeInTheDocument();
    expect(auth.logout).not.toHaveBeenCalled();
  });

  it("shows why deletion was refused", async () => {
    serve({ "/api/me/deletion": () => new Response("Wrong password", { status: 403 }) });
    renderDialog();
    await askToDelete();
    expect(await screen.findByText("Wrong password")).toBeInTheDocument();
  });
});

describe("privacy", () => {
  it("saves every preference together when one changes", async () => {
    const fetch = serve();
    renderDialog({ tab: "privacy" });
    const analytics = await screen.findByRole("switch", { name: "Anonymous usage analytics" });
    expect(analytics).not.toBeChecked();
    fireEvent.click(analytics);
    await waitFor(() => expect(analytics).toBeChecked());
    await waitFor(() => expect(analytics).toBeEnabled());
    const put = fetch.mock.calls.find(([, init]) => init?.method === "PUT")!;
    expect(JSON.parse(String(put[1]!.body))).toEqual({
      email_updates_enabled: true,
      analytics_enabled: true,
      error_reporting_enabled: true,
    });
  });

  it("puts a preference back when saving it fails", async () => {
    serve({
      "/api/me/settings": (init) =>
        init?.method === "PUT"
          ? new Response("Preferences are read-only", { status: 500 })
          : json({ email_updates_enabled: true, analytics_enabled: false, error_reporting_enabled: true }),
    });
    renderDialog({ tab: "privacy" });
    const emails = await screen.findByRole("switch", { name: "Product update emails" });
    fireEvent.click(emails);
    expect(await screen.findByRole("status")).toHaveTextContent("Preferences are read-only");
    expect(emails).toBeChecked();
  });

  it("says when the preferences can't be loaded", async () => {
    serve({ "/api/me/settings": () => new Response("Preferences offline", { status: 500 }) });
    renderDialog({ tab: "privacy" });
    expect(await screen.findByText("Preferences are unavailable")).toBeInTheDocument();
    expect(screen.getByText("Preferences offline")).toBeInTheDocument();
  });

  it("links to the legal pages", async () => {
    serve();
    renderDialog({ tab: "privacy" });
    await screen.findByRole("switch", { name: "Product update emails" });
    expect(screen.getAllByRole("link", { name: "Read" }).map((link) => link.getAttribute("href"))).toEqual([
      "/privacy",
      "/terms",
      "/license",
    ]);
  });
});

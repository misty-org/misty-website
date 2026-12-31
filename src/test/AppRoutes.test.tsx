import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "@misty-ui/desktop";

// Loading the whole library takes seconds, so it happens once, before the tests' timers start.
// A mock's result outlives resetModules.
vi.mock("@misty-ui/desktop", (original) => original());

vi.mock("@/lib/apiBase", () => ({ apiBase: "/api" }));
vi.mock("@/pages/Docs", () => ({
  default: () => <h1>Docs home</h1>,
  DocsNavbarControls: () => null,
}));


import { stubIntersectionObserver, stubMatchMedia, stubResizeObserver } from "./domStubs";

const account = {
  id: "user-1",
  username: "maya",
  email: "maya@misty.dev",
  provider: "misty",
  created_at: "2026-02-03T12:00:00Z",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

function serve(signedIn: boolean) {
  const fetch = vi.fn((input: RequestInfo | URL) => {
    const url = String(input);
    if (url === "/api/me") return Promise.resolve(signedIn ? json(account) : new Response("", { status: 401 }));
    if (url === "/api/auth/refresh") return Promise.resolve(new Response("", { status: 401 }));
    if (url === "/api/me/settings")
      return Promise.resolve(json({ email_updates_enabled: true, analytics_enabled: true, error_reporting_enabled: true }));
    if (url === "/api/logout") return Promise.resolve(new Response(null, { status: 204 }));
    if (url.includes("api.github.com")) return Promise.resolve(json([]));
    return Promise.resolve(json({}, 404));
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

async function load(path: string) {
  window.history.replaceState(null, "", path);
  vi.resetModules();
  const { router } = await import("@/Router");
  const view = render(<RouterProvider router={router} />);
  return { ...view, router };
}

let scrollIntoView: ReturnType<typeof vi.fn>;

beforeEach(() => {
  sessionStorage.clear();
  stubMatchMedia(() => false);
  stubResizeObserver();
  stubIntersectionObserver();
  vi.stubGlobal("scrollTo", vi.fn());
  scrollIntoView = vi.fn();
  Element.prototype.scrollIntoView = scrollIntoView as unknown as Element["scrollIntoView"];
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const pages: [string, string][] = [
  ["/pricing", "Pricing | Misty"],
  ["/download", "Download Misty | macOS and Windows beta"],
  ["/privacy", "Privacy policy | Misty"],
  ["/terms", "Terms of service | Misty"],
  ["/license", "License | Misty"],
  ["/changelog", "Changelog | Misty beta updates"],
  ["/blog", "Blog | Notes from Misty"],
  ["/roadmap", "Roadmap | What Misty is building"],
  ["/connected", "You're connected | Misty"],
  ["/cloud/welcome", "Thanks for subscribing | Misty"],
  ["/setup", "Set up Misty | Misty"],
  ["/signin", "Sign in | Misty"],
  ["/register", "Create an account | Misty"],
  ["/r/friend-code", "You're invited | Misty"],
  ["/confirm-email", "Confirm your email | Misty"],
  ["/forgot-password", "Forgot your password? | Misty"],
  ["/reset-password", "Choose a new password | Misty"],
  ["/continue", "Continue from Misty | Misty"],
  ["/sign-in", "Get a sign-in link | Misty"],
  ["/no-such-page", "Page not found | Misty"],
];

describe("the site's routes", () => {
  it("gives every page its own title, description and canonical address", async () => {
    serve(false);
    const { router } = await load("/");
    await waitFor(() => expect(document.title).toBe("Misty | The space for humans and agents"));
    expect(screen.getByRole("heading", { level: 1, name: "The space for humans and agents" })).toBeInTheDocument();

    for (const [path, title] of pages) {
      await act(() => router.navigate(path));
      await waitFor(() => expect(document.title).toBe(title));
      expect(router.state.location.pathname).toBe(path);
      expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute("href", `https://mistysys.com${path}`);
      expect(document.head.querySelector('meta[property="og:title"]')).toHaveAttribute("content", title);
      expect(screen.getAllByRole("contentinfo").length).toBeGreaterThan(0);
    }
    expect(document.head.querySelector('meta[name="description"]')!.getAttribute("content")).toBe(
      "The requested Misty page could not be found.",
    );
  }, 30000);

  it("sends old addresses on", async () => {
    serve(false);
    const { router } = await load("/cloud");
    await waitFor(() => expect(router.state.location.pathname).toBe("/pricing"));
    await act(() => router.navigate("/self-hosting"));
    await waitFor(() => expect(router.state.location.pathname).toBe("/docs/self-hosting"));
  });

  it("moves focus to the new page's heading after navigating", async () => {
    serve(false);
    const { router } = await load("/pricing");
    await act(() => router.navigate("/download"));
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("heading", { level: 1, name: "Download" })));
    expect(document.activeElement).toHaveAttribute("tabindex", "-1");
  });

  it("brings a linked section into view", async () => {
    serve(false);
    const { router } = await load("/pricing");
    await act(() => router.navigate("/privacy#cookies"));
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledWith({ block: "start" }));
    expect(scrollIntoView.mock.contexts.at(-1)).toHaveAttribute("id", "cookies");
  });

  it("skips to the content", async () => {
    serve(false);
    await load("/pricing");
    fireEvent.click(screen.getByRole("link", { name: "Skip to content" }));
    expect(document.activeElement).toHaveAttribute("id", "main-content");
  });

  it("follows an old hash route", async () => {
    serve(false);
    const { router } = await load("/#/pricing");
    await waitFor(() => expect(router.state.location.pathname).toBe("/pricing"));
  });

  it("forgets a saved scroll position for a page opened at a section", async () => {
    serve(false);
    sessionStorage.setItem("misty-scroll-positions", JSON.stringify({ "/privacy": 400, "/terms": 10 }));
    await load("/privacy#cookies");
    const saved = JSON.parse(sessionStorage.getItem("misty-scroll-positions")!);
    expect(saved["/privacy"]).toBeUndefined();
    expect(saved["/terms"]).toBe(10);
  });

  it("copes with a broken saved scroll position", async () => {
    serve(false);
    sessionStorage.setItem("misty-scroll-positions", "{broken");
    await load("/terms#cloud");
    expect(await screen.findByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});

describe("account settings on the site", () => {
  it("opens a settings address on its first section and keeps the address in step", async () => {
    serve(true);
    const { router } = await load("/settings");
    expect(await screen.findByDisplayValue("maya")).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/settings");
    await waitFor(() => expect(document.title).toBe("Account settings | Misty"));

    const nav = screen.getByRole("navigation", { name: "Account settings sections" });
    fireEvent.click(within(nav).getByRole("button", { name: "Privacy" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/settings/privacy"));
    expect(await screen.findByRole("switch", { name: "Product update emails" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close account settings" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/"));
  });

  it("sends an unknown section to the first one", async () => {
    serve(true);
    const { router } = await load("/settings/billing");
    await waitFor(() => expect(router.state.location.pathname).toBe("/settings/account"));
  });

  it("sends a signed-out visitor to sign in", async () => {
    serve(false);
    const { router } = await load("/settings/privacy");
    await waitFor(() => expect(router.state.location.pathname).toBe("/signin"));
    expect(router.state.location.state).toEqual({ from: "/settings/privacy" });
  });

  it("opens settings from the account menu without leaving the page", async () => {
    serve(true);
    const { router } = await load("/pricing");
    const menu = await screen.findByRole("button", { name: "Open account menu" });
    fireEvent.keyDown(menu, { key: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: "Settings" }));
    expect(await screen.findByDisplayValue("maya")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close account settings" }));
    await waitFor(() => expect(screen.queryByDisplayValue("maya")).not.toBeInTheDocument());
    expect(router.state.location.pathname).toBe("/pricing");
  });

  it("signs out from the account menu", async () => {
    const fetch = serve(true);
    await load("/pricing");
    const menu = await screen.findByRole("button", { name: "Open account menu" });
    fireEvent.keyDown(menu, { key: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    expect(await screen.findAllByRole("link", { name: "Sign in" })).not.toHaveLength(0);
    await waitFor(() => expect(fetch.mock.calls.some(([url]) => String(url) === "/api/logout")).toBe(true));
  });
});

describe("the docs", () => {
  it("serves the docs at /docs and every page under it", async () => {
    serve(false);
    const { router } = await load("/docs");
    expect(await screen.findByRole("heading", { name: "Docs home" })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("Docs | Misty"));
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute("href", "https://mistysys.com/docs");

    await act(() => router.navigate("/docs/get-started/install"));
    expect(router.state.location.pathname).toBe("/docs/get-started/install");
    expect(screen.getByRole("heading", { name: "Docs home" })).toBeInTheDocument();
    expect(screen.queryByRole("contentinfo")).toBeInTheDocument();
  });
});

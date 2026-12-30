import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, useLocation } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const auth = vi.hoisted(() => ({
  user: null as { id: string; name: string; email: string } | null,
  sessionReady: true,
  logout: vi.fn(),
}));

vi.mock("@/AuthContext", () => ({ useAuth: () => auth }));
vi.mock("@/pages/Docs", () => ({ DocsNavbarControls: () => <span>Docs switcher</span> }));

import Navbar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import { useUserStore } from "@/store/user_store";
import { stubResizeObserver } from "./dom_stubs";

function Where() {
  const location = useLocation();
  return <p>Now at {location.pathname} from {(location.state as { from?: string } | null)?.from ?? "nowhere"}</p>;
}

function renderNavbar(path = "/pricing") {
  const onOpenSettings = vi.fn();
  const router = createMemoryRouter(
    [
      {
        path: "*",
        element: (
          <>
            <Navbar onOpenSettings={onOpenSettings} />
            <Where />
          </>
        ),
      },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
  return { onOpenSettings, router };
}

function primary() {
  return screen.getByRole("navigation", { name: "Primary navigation" });
}

beforeEach(() => {
  auth.user = null;
  auth.sessionReady = true;
  auth.logout.mockReset();
  useUserStore.getState().clear();
  stubResizeObserver();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("the navbar", () => {
  it("stays empty until the session is known", () => {
    auth.sessionReady = false;
    renderNavbar();
    expect(within(primary()).queryByRole("link")).not.toBeInTheDocument();
  });

  it("links to the main pages and marks the open one", () => {
    renderNavbar("/pricing");
    const nav = primary();
    expect(within(nav).getByRole("link", { name: "Misty home" })).toHaveAttribute("href", "/");
    const pricing = within(nav).getAllByRole("link", { name: "Pricing" });
    expect(pricing[0]).toHaveAttribute("data-active", "true");
    expect(within(nav).getAllByRole("link", { name: "Download" })[0]).toHaveAttribute("data-active", "false");
    expect(within(nav).getByRole("link", { name: "Misty on GitHub" })).toHaveAttribute("href", "https://github.com/misty-org");
  });

  it("signs in from the page the visitor is on", async () => {
    renderNavbar("/download");
    fireEvent.click(within(primary()).getAllByRole("link", { name: "Sign in" })[0]);
    expect(await screen.findByText("Now at /signin from /download")).toBeInTheDocument();
  });

  it("opens Resources on hover, follows a pick, and closes once the pointer leaves", async () => {
    renderNavbar();
    const resources = within(primary()).getByRole("button", { name: "Resources" });
    fireEvent.pointerEnter(resources);
    const menu = await screen.findByRole("menu");
    fireEvent.click(within(menu).getByRole("menuitem", { name: "Blog" }));
    expect(await screen.findByText(/Now at \/blog/)).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());

    fireEvent.pointerEnter(resources);
    await screen.findByRole("menu");
    vi.useFakeTimers();
    fireEvent.pointerLeave(resources);
    fireEvent.pointerEnter(screen.getByRole("menu"));
    act(() => vi.advanceTimersByTime(200));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.pointerLeave(screen.getByRole("menu"));
    act(() => vi.advanceTimersByTime(200));
    vi.useRealTimers();
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  });

  it("marks Resources while one of its pages is open", () => {
    renderNavbar("/changelog");
    expect(within(primary()).getByRole("button", { name: "Resources" })).toHaveAttribute("data-active", "true");
  });

  it("offers settings and sign out from the account menu", async () => {
    auth.user = { id: "u1", name: "maya lin", email: "maya@misty.dev" };
    useUserStore.getState().setMe({
      id: "u1",
      username: "maya lin",
      email: "maya@misty.dev",
      provider: "misty",
      created_at: "",
      avatar_version: 4,
      avatar_decoration: { outline: "#aabbcc" },
    });
    const { onOpenSettings } = renderNavbar();
    const trigger = within(primary()).getByRole("button", { name: "Open account menu" });
    expect(within(trigger).getByText("ML")).toBeInTheDocument();
    fireEvent.keyDown(trigger, { key: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: "Settings" }));
    expect(onOpenSettings).toHaveBeenCalled();

    // The closed menu hands the focus back a moment later; one opened before that closes again.
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 0)));
    fireEvent.keyDown(trigger, { key: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    expect(auth.logout).toHaveBeenCalledWith();
  });

  it("falls back to the email's first letter for an account without a name", () => {
    auth.user = { id: "u1", name: "", email: "zed@misty.dev" };
    renderNavbar();
    expect(within(primary()).getByText("Z")).toBeInTheDocument();
  });

  it("shows the docs trail on the docs", () => {
    renderNavbar("/docs/get-started/install");
    expect(within(primary()).getByText("Docs switcher")).toBeInTheDocument();
    expect(within(primary()).getByRole("link", { name: "Docs" })).toBeInTheDocument();
  });
});

describe("the mobile menu", () => {
  it("opens, navigates and closes", async () => {
    renderNavbar("/");
    const toggle = within(primary()).getByRole("button", { name: "Open navigation menu" });
    fireEvent.click(toggle);
    const sheet = document.getElementById("mobile-navigation")!;
    expect(within(sheet).getByRole("link", { name: "GitHub" })).toHaveAttribute("target", "_blank");
    expect(within(sheet).getByRole("link", { name: "Blog" })).toBeInTheDocument();
    fireEvent.click(within(sheet).getByRole("link", { name: "Pricing" }));
    expect(await screen.findByText(/Now at \/pricing/)).toBeInTheDocument();
    expect(within(primary()).getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(within(primary()).getByRole("button", { name: "Open navigation menu" }));
    fireEvent.click(within(primary()).getByRole("button", { name: "Close navigation menu" }));
    expect(within(primary()).getByRole("button", { name: "Open navigation menu" })).toBeInTheDocument();
  });

  it("closes when an external link or sign in is picked", async () => {
    renderNavbar("/download");
    fireEvent.click(within(primary()).getByRole("button", { name: "Open navigation menu" }));
    let sheet = document.getElementById("mobile-navigation")!;
    fireEvent.click(within(sheet).getByRole("link", { name: "GitHub" }));
    expect(within(primary()).getByRole("button", { name: "Open navigation menu" })).toBeInTheDocument();

    fireEvent.click(within(primary()).getByRole("button", { name: "Open navigation menu" }));
    sheet = document.getElementById("mobile-navigation")!;
    fireEvent.click(within(sheet).getByRole("link", { name: "Sign in" }));
    expect(await screen.findByText("Now at /signin from /download")).toBeInTheDocument();
  });

  it("offers settings and sign out to a signed-in visitor", () => {
    auth.user = { id: "u1", name: "maya", email: "maya@misty.dev" };
    const { onOpenSettings } = renderNavbar();
    fireEvent.click(within(primary()).getByRole("button", { name: "Open navigation menu" }));
    fireEvent.click(within(document.getElementById("mobile-navigation")!).getByRole("button", { name: "Settings" }));
    expect(onOpenSettings).toHaveBeenCalled();
    fireEvent.click(within(primary()).getByRole("button", { name: "Open navigation menu" }));
    fireEvent.click(within(document.getElementById("mobile-navigation")!).getByRole("button", { name: "Sign out" }));
    expect(auth.logout).toHaveBeenCalled();
  });
});

describe("the footer", () => {
  it("links to the site, the legal pages and Misty's socials", () => {
    const router = createMemoryRouter([{ path: "*", element: <Footer /> }], { initialEntries: ["/pricing"] });
    render(<RouterProvider router={router} />);
    const explore = screen.getByRole("navigation", { name: "Explore footer links" });
    expect(within(explore).getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/pricing");
    expect(within(explore).getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
    const resources = screen.getByRole("navigation", { name: "Resources footer links" });
    expect(within(resources).getByRole("link", { name: "Support" })).toHaveAttribute("href", "mailto:support@mistysys.com");
    expect(within(screen.getByRole("navigation", { name: "Legal" })).getByRole("link", { name: "Cookies" })).toHaveAttribute(
      "href",
      "/privacy#cookies",
    );
    expect(screen.getByRole("link", { name: "X.com" })).toHaveAttribute("href", "https://x.com/mistysys");
    expect(screen.getByRole("link", { name: "X.com" })).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "Discord" })).toHaveAttribute("href", "https://discord.gg/cZBgADznvp");
    expect(screen.getByRole("link", { name: "Discord" })).toHaveAttribute("target", "_blank");
    expect(screen.queryByRole("link", { name: /YouTube/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Instagram/i })).not.toBeInTheDocument();
  });
});

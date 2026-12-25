import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import Home from "@/pages/Home";
import {
  setScrollY,
  stubAnimationFrames,
  stubIntersectionObserver,
  stubMatchMedia,
  stubResizeObserver,
} from "./dom_stubs";

let frames: ReturnType<typeof stubAnimationFrames>;
let sight: ReturnType<typeof stubIntersectionObserver>;
let scrollTo: ReturnType<typeof vi.fn>;

function renderHome(path = "/") {
  const router = createMemoryRouter([{ path: "*", element: <Home /> }], { initialEntries: [path] });
  const view = render(<RouterProvider router={router} />);
  return { ...view, router, root: view.container.querySelector<HTMLElement>(".mist-home")! };
}

beforeEach(() => {
  setScrollY(0);
  frames = stubAnimationFrames();
  sight = stubIntersectionObserver();
  stubResizeObserver();
  scrollTo = vi.fn();
  vi.stubGlobal("scrollTo", scrollTo);
  vi.stubGlobal("fetch", vi.fn(() => Promise.resolve(new Response("[]", { status: 200 }))));
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
    { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 200, x: 0, y: 0, toJSON: () => ({}) } as DOMRect,
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("the homepage", () => {
  it("tells its story, then answers questions and ends with a download", async () => {
    stubMatchMedia(() => false);
    renderHome();
    expect(screen.getByRole("heading", { level: 1, name: "The space for humans and agents" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Works with your favorite agents" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Control multiple agents on all your devices" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Bots help you orchestrate your agents automatically" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Work doesn’t have to be solo" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "You and your agents use the same tools" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Why we're building Misty" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Questions" })).toBeInTheDocument();
    const closing = screen.getByRole("region", { name: "Give your agents a better place to work" });
    expect(within(closing).getByRole("link", { name: /Download/ })).toHaveAttribute("href", "/download");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    await waitFor(() => expect(fetch).toHaveBeenCalled());
  });
});

describe("the tools and spaces sections", () => {
  it("marks the tool the page has scrolled to and jumps to one on click", () => {
    stubMatchMedia(() => false);
    const { root } = renderHome();
    const section = root.querySelector<HTMLElement>("#tools")!;
    const tools = within(section);
    expect(tools.getAllByRole("button", { name: /^(Browser|Changes|Files|Terminal|Simulator|Background tasks|Automations)$/ })).toHaveLength(7);
    expect(tools.getByRole("button", { name: "Browser" })).toHaveAttribute("aria-current", "step");
    expect(tools.getByRole("img", { name: /The Files pane/ })).toBeInTheDocument();

    // A third of the way through is the third tool's turn.
    const height = innerHeight * 4;
    vi.spyOn(section, "getBoundingClientRect").mockReturnValue({ top: -innerHeight, height } as DOMRect);
    fireEvent.scroll(window);
    act(() => frames.flush());
    expect(tools.getByRole("button", { name: "Files" })).toHaveAttribute("aria-current", "step");
    expect(tools.getByRole("button", { name: "Browser" })).not.toHaveAttribute("aria-current");

    fireEvent.click(tools.getByRole("button", { name: "Terminal" }));
    expect(scrollTo).toHaveBeenCalledWith({ top: innerHeight * (3 * (3.5 / 7) - 1), behavior: "smooth" });
  });

  it("marks the Space page the scroll has reached and jumps to one on click", () => {
    stubMatchMedia(() => false);
    const { root } = renderHome();
    const section = root.querySelector<HTMLElement>("#spaces")!;
    const spaces = within(section);
    // Only the bar's own buttons: the drawn pages below them have buttons of their own.
    expect([...section.querySelectorAll(".sp-list > li > h3 button")].map((button) => button.textContent)).toEqual(["Chat & Calls", "Tasks", "Calendar", "Memory", "Library"]);
    expect(spaces.getByRole("button", { name: "Chat & Calls" })).toHaveAttribute("aria-current", "step");

    // Half of the way through is the middle of the third page's turn, where it holds still.
    vi.spyOn(section, "getBoundingClientRect").mockReturnValue({ top: -innerHeight, height: innerHeight * 3 } as DOMRect);
    fireEvent.scroll(window);
    act(() => frames.flush());
    expect(spaces.getByRole("button", { name: "Calendar" })).toHaveAttribute("aria-current", "step");
    expect(section.style.getPropertyValue("--slide")).toBe("2.0000");

    fireEvent.click(spaces.getByRole("button", { name: "Library" }));
    expect(scrollTo).toHaveBeenCalledWith({ top: expect.closeTo(innerHeight * 0.8), behavior: "smooth" });
  });
});

describe("the homepage's scene motion", () => {
  it("tracks how far each scene has scrolled into view", () => {
    stubMatchMedia(() => false);
    const { root } = renderHome();
    const hero = root.querySelector<HTMLElement>("#overview")!;
    expect(hero.style.getPropertyValue("--mist-progress")).toBe((innerHeight / (innerHeight + 200)).toFixed(4));
    expect(hero.style.getPropertyValue("--mist-entry")).toBe("1.0000");

    fireEvent.scroll(window);
    fireEvent(window, new Event("resize"));
    expect(frames.pending()).toBeGreaterThan(0);
    act(() => frames.flush());

    sight.show(hero, false);
    expect(hero.dataset.mistVisible).toBe("false");
  });

  it("holds every scene still for reduced motion", () => {
    stubMatchMedia((query) => query.includes("reduce)"));
    const { root } = renderHome();
    const hero = root.querySelector<HTMLElement>("#overview")!;
    expect(hero.style.getPropertyValue("--mist-progress")).toBe("0.5000");
    expect(hero.style.getPropertyValue("--mist-entry")).toBe("1.0000");
  });

  it("notes when the tab is hidden and skips work until it shows again", () => {
    stubMatchMedia(() => false);
    const { root } = renderHome();
    expect(root.dataset.tabHidden).toBe("false");
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    fireEvent(document, new Event("visibilitychange"));
    expect(root.dataset.tabHidden).toBe("true");
    act(() => frames.flush());
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
    fireEvent(document, new Event("visibilitychange"));
    expect(root.dataset.tabHidden).toBe("false");
  });
});

describe("the homepage's reveals", () => {
  it("marks the page ready and reveals each part once it comes into view", () => {
    stubMatchMedia(() => false);
    const { root, unmount } = renderHome();
    expect(root).toHaveAttribute("data-motion", "ready");
    const heading = screen.getByRole("heading", { name: "Questions" });
    expect(sight.watching(heading)).toBe(true);
    sight.show(heading, false);
    expect(heading).not.toHaveAttribute("data-revealed");
    sight.show(heading);
    expect(heading).toHaveAttribute("data-revealed", "true");
    expect(sight.watching(heading)).toBe(false);

    const stagger = root.querySelector<HTMLElement>(".mist-faq-list")!;
    expect((stagger.children[1] as HTMLElement).style.getPropertyValue("--i")).toBe("1");

    unmount();
    expect(root).not.toHaveAttribute("data-motion");
  });

  it("watches parts added or marked later", async () => {
    stubMatchMedia(() => false);
    const { root } = renderHome();
    const added = document.createElement("div");
    added.innerHTML = "<p data-reveal>Added later</p>";
    root.append(added);
    const marked = root.querySelector<HTMLElement>("#faq-title")!.parentElement!;
    marked.setAttribute("data-reveal", "");
    await waitFor(() => expect(sight.watching(added.firstElementChild!)).toBe(true));
    await waitFor(() => expect(sight.watching(marked)).toBe(true));
  });

  it("follows the pointer across a spotlight card", () => {
    stubMatchMedia(() => false);
    const { root } = renderHome();
    const card = document.createElement("div");
    card.setAttribute("data-spotlight", "");
    card.innerHTML = "<span>inside</span>";
    root.append(card);
    fireEvent.pointerMove(card.firstElementChild!, { clientX: 30, clientY: 40 });
    expect(card.style.getPropertyValue("--mx")).toBe("30px");
    expect(card.style.getPropertyValue("--my")).toBe("40px");
    fireEvent.pointerMove(root, { clientX: 5, clientY: 5 });
  });
});

describe("returning to the homepage", () => {
  it("scrolls back to the top for a new visit, but not for a link to a section", async () => {
    stubMatchMedia(() => false);
    const { router } = renderHome();
    act(() => frames.flush());
    expect(scrollTo).not.toHaveBeenCalled();

    await act(() => router.navigate("/"));
    act(() => frames.flush());
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

    scrollTo.mockClear();
    await act(() => router.navigate("/#faq"));
    act(() => frames.flush());
    await act(() => router.navigate(-1));
    act(() => frames.flush());
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("jumps without animating for reduced motion", async () => {
    stubMatchMedia((query) => query.includes("reduce)"));
    const { router } = renderHome();
    await act(() => router.navigate("/"));
    act(() => frames.flush());
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "instant" });
  });
});

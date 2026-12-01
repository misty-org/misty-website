import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import Home from "@/pages/Home";
import { STEP } from "@/pages/Home/midnight/stepped_scroll";
import {
  setScrollY,
  stubAnimationFrames,
  stubIntersectionObserver,
  stubMatchMedia,
  stubResizeObserver,
} from "./dom_stubs";

const PINNED = (query: string) => !query.includes("reduce)");

let frames: ReturnType<typeof stubAnimationFrames>;
let sight: ReturnType<typeof stubIntersectionObserver>;
let scrollTo: ReturnType<typeof vi.fn>;
let stepsTop = 0;

function renderHome(path = "/") {
  const router = createMemoryRouter([{ path: "*", element: <Home /> }], { initialEntries: [path] });
  const view = render(<RouterProvider router={router} />);
  return { ...view, router, root: view.container.querySelector<HTMLElement>(".mist-home")! };
}

beforeEach(() => {
  stepsTop = 0;
  setScrollY(0);
  frames = stubAnimationFrames();
  sight = stubIntersectionObserver();
  stubResizeObserver();
  scrollTo = vi.fn();
  vi.stubGlobal("scrollTo", scrollTo);
  vi.stubGlobal("fetch", vi.fn(() => Promise.resolve(new Response("[]", { status: 200 }))));
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    const top = this.classList.contains("mist-steps") ? stepsTop : 0;
    return { top, left: 0, right: 0, bottom: 0, width: 0, height: 200, x: 0, y: top, toJSON: () => ({}) } as DOMRect;
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("the homepage", () => {
  it("tells its story, then answers questions and ends with a download", async () => {
    stubMatchMedia(() => false);
    renderHome();
    expect(screen.getByRole("heading", { level: 1, name: "The space for humans and agents" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Works with your favorite engines" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Why we're building Misty" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Questions" })).toBeInTheDocument();
    const closing = screen.getByRole("region", { name: "Ready to build together with AI?" });
    expect(within(closing).getByRole("link", { name: /Download/ })).toHaveAttribute("href", "/download");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    await waitFor(() => expect(fetch).toHaveBeenCalled());
  });

  it("draws a sketch for every screenshot that can't load", () => {
    stubMatchMedia(PINNED);
    const { container } = renderHome();
    const images = [...container.querySelectorAll<HTMLImageElement>(".mist-zoom-shot img")];
    expect(images.length).toBeGreaterThan(0);
    for (const image of images) fireEvent.error(image);
    expect(images.filter((image) => image.isConnected)).toHaveLength(0);
    expect(container.querySelectorAll(".mist-zoom-mock").length).toBeGreaterThan(0);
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

describe("what you can do together", () => {
  it("opens an example when it is picked on a small screen", () => {
    stubMatchMedia(() => false);
    renderHome();
    const examples = screen.getByRole("list", { name: "Examples" });
    const trip = within(examples).getByRole("button", { name: "Plan a trip with friends." });
    expect(within(examples).getByRole("button", { name: "Catch the team up on a launch." })).toHaveAttribute("aria-current", "step");
    fireEvent.click(trip);
    expect(trip).toHaveAttribute("aria-current", "step");
  });

  it("follows the page's scroll while pinned, and scrolls to an example when it is picked", () => {
    const media = stubMatchMedia(PINNED);
    renderHome();
    const examples = screen.getByRole("list", { name: "Examples" });
    const third = within(examples).getByRole("button", { name: "Write the weekly update as a team." });

    stepsTop = -2 * STEP;
    fireEvent.scroll(window);
    act(() => frames.flush());
    expect(third).toHaveAttribute("aria-current", "step");

    setScrollY(1000);
    stepsTop = 50;
    fireEvent.click(within(examples).getByRole("button", { name: "Plan a trip with friends." }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 50 + 1000 + 4 * STEP, behavior: "smooth" });

    act(() => media.set(() => false));
    act(() => frames.flush());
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

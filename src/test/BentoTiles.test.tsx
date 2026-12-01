import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BentoTiles, type Feature } from "@/pages/Home/midnight/Tiles";
import { STEP } from "@/pages/Home/midnight/stepped_scroll";
import {
  setScrollY,
  stubAnimationFrames,
  stubMatchMedia,
  stubResizeObserver,
} from "./dom_stubs";

const FEATURES: readonly Feature[] = [
  {
    span: 6,
    title: "Chats",
    sketch: <p>Chats sketch</p>,
    shots: [
      { src: "/chats-a.webp", alt: "First chat", name: "Running", icon: null, sketch: <p>Running sketch</p> },
      { src: "/chats-b.webp", alt: "Second chat", name: "History", icon: null },
    ],
  },
  {
    span: 6,
    title: "Spaces",
    sketch: <p>Spaces sketch</p>,
    shots: [
      { src: "/spaces-a.webp", alt: "A space", name: "Chat", icon: null },
      { src: "/spaces-b.webp", alt: "Its files", name: "Files", icon: null },
    ],
  },
];

let trackTop = 0;
let frames: ReturnType<typeof stubAnimationFrames>;
let media: ReturnType<typeof stubMatchMedia>;
let scrollTo: ReturnType<typeof vi.fn>;

function atStep(step: number) {
  trackTop = -step * STEP;
  fireEvent.scroll(window);
}

function settle(now: number) {
  act(() => frames.flush(now));
  act(() => frames.flush(now + 1000));
}

function views(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>(".mist-zoom-view")];
}

beforeEach(() => {
  trackTop = 0;
  setScrollY(0);
  frames = stubAnimationFrames();
  stubResizeObserver();
  scrollTo = vi.fn();
  vi.stubGlobal("scrollTo", scrollTo);
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    const top = this.classList.contains("mist-zoom-track") ? trackTop : 0;
    return { top, left: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: top, toJSON: () => ({}) } as DOMRect;
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("BentoTiles on a small screen", () => {
  it("is a plain grid of tiles with no zoomed views", () => {
    media = stubMatchMedia(() => false);
    const { container } = render(<BentoTiles features={FEATURES} />);
    expect(screen.getByRole("heading", { name: "Chats" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Spaces" })).toBeInTheDocument();
    expect(views(container)).toHaveLength(0);
    expect(container.querySelector(".mist-zoom-track")).not.toHaveAttribute("data-pinned");
  });

  it("pins once the screen grows large enough", () => {
    media = stubMatchMedia(() => false);
    const { container } = render(<BentoTiles features={FEATURES} />);
    act(() => media.set(() => true));
    expect(views(container)).toHaveLength(2);
    expect(container.querySelector(".mist-zoom-track")).toHaveAttribute("data-pinned", "true");
  });
});

describe("BentoTiles pinned", () => {
  beforeEach(() => {
    media = stubMatchMedia(() => true);
  });

  it("sizes the track for every step", () => {
    const { container } = render(<BentoTiles features={FEATURES} />);
    const track = container.querySelector<HTMLElement>(".mist-zoom-track")!;
    expect(track.style.getPropertyValue("--scene-px")).toBe(`${7 * STEP}px`);
  });

  it("zooms into a tile, steps through its shots, then zooms back out", () => {
    const { container } = render(<BentoTiles features={FEATURES} />);
    const [chats, spaces] = views(container);
    const outline = container.querySelector(".mist-zoom-outline")!;
    const grid = container.querySelector(".mist-tiles")!;
    expect(chats).not.toHaveAttribute("data-shown");

    atStep(1);
    act(() => frames.flush(1000));
    expect(grid).toHaveAttribute("data-busy");
    act(() => frames.flush(1350));
    expect(chats).toHaveAttribute("data-shown");
    expect(chats).not.toHaveAttribute("data-expanded");
    expect(outline).toHaveAttribute("data-shown");
    act(() => frames.flush(2000));
    expect(chats).toHaveAttribute("data-expanded");
    const tabs = within(chats).getAllByRole("button");
    expect(tabs[0]).toHaveAttribute("aria-pressed", "true");
    expect(tabs[1]).toHaveAttribute("aria-pressed", "false");

    atStep(2);
    act(() => frames.flush(3000));
    act(() => frames.flush(3200));
    const shots = chats.querySelectorAll<HTMLElement>(".mist-zoom-shot");
    expect(shots[1].style.transform).toMatch(/^translateY/);
    expect(shots[0].style.transform).toMatch(/^scale/);
    act(() => frames.flush(4000));
    expect(tabs[1]).toHaveAttribute("aria-pressed", "true");
    expect(shots[1].style.opacity).toBe("1");
    expect(shots[0].style.opacity).toBe("0");

    atStep(1);
    settle(5000);
    expect(tabs[0]).toHaveAttribute("aria-pressed", "true");

    atStep(4);
    act(() => frames.flush(6000));
    act(() => frames.flush(6200));
    atStep(1);
    act(() => frames.flush(6300));
    act(() => frames.flush(7500));
    expect(chats).toHaveAttribute("data-expanded");

    atStep(4);
    settle(8000);
    settle(10000);
    expect(chats).not.toHaveAttribute("data-shown");
    expect(spaces).toHaveAttribute("data-expanded");

    atStep(6);
    settle(12000);
    expect(spaces).not.toHaveAttribute("data-shown");
    expect(outline).not.toHaveAttribute("data-shown");
    expect(grid).not.toHaveAttribute("data-busy");
  });

  it("jumps to a shot when its tab is picked", () => {
    setScrollY(500);
    trackTop = 100;
    const { container } = render(<BentoTiles features={FEATURES} />);
    const spaces = views(container)[1];
    fireEvent.click(within(spaces).getByRole("button", { name: "Files" }));
    expect(scrollTo).toHaveBeenCalledWith({ top: 100 + 500 + (3 + 1 + 1) * STEP, behavior: "smooth" });
  });

  it("draws the sketch when a screenshot can't load", () => {
    const { container } = render(<BentoTiles features={FEATURES} />);
    const chats = views(container)[0];
    fireEvent.error(within(chats).getByAltText("First chat"));
    fireEvent.error(within(chats).getByAltText("Second chat"));
    expect(within(chats).getByText("Running sketch")).toBeInTheDocument();
    expect(within(chats).getByText("Chats sketch")).toBeInTheDocument();
  });

  it("measures again after a resize and lets go of everything when unmounted", () => {
    const resize = stubResizeObserver();
    const { container, unmount } = render(<BentoTiles features={FEATURES} />);
    const track = container.querySelector<HTMLElement>(".mist-zoom-track")!;
    atStep(1);
    settle(1000);
    resize.fire();
    expect(frames.pending()).toBe(1);
    unmount();
    expect(track.style.getPropertyValue("--scene-px")).toBe("");
    expect(media.listenerCount()).toBe(0);
  });
});

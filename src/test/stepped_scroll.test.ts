import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { holdWheelToSteps, settleStep, STEP } from "@/pages/Home/midnight/stepped_scroll";
import { setScrollY } from "./dom_stubs";

function wheel(timeStamp: number, deltaY: number, init: WheelEventInit = {}) {
  const event = new WheelEvent("wheel", { deltaY, cancelable: true, ...init });
  Object.defineProperty(event, "timeStamp", { value: timeStamp });
  window.dispatchEvent(event);
  return event;
}

describe("settleStep", () => {
  it("rounds to the nearest step inside the range", () => {
    expect(settleStep(1.4, -1, 5)).toBe(1);
    expect(settleStep(1.6, -1, 5)).toBe(2);
    expect(settleStep(-3, -1, 5)).toBe(0);
    expect(settleStep(9, -1, 5)).toBe(5);
  });

  it("keeps the previous step until the position moves well past it", () => {
    expect(settleStep(2.55, 2, 5)).toBe(2);
    expect(settleStep(1.45, 2, 5)).toBe(2);
    expect(settleStep(2.7, 2, 5)).toBe(3);
  });
});

describe("holdWheelToSteps", () => {
  let scrollTo: ReturnType<typeof vi.fn>;
  let release: () => void;
  let origin = 0;

  beforeEach(() => {
    origin = 0;
    setScrollY(0);
    scrollTo = vi.fn();
    vi.stubGlobal("scrollTo", scrollTo);
    release = holdWheelToSteps(() => origin, 3);
  });

  afterEach(() => {
    release();
    vi.unstubAllGlobals();
  });

  it("moves one step per gesture and holds the rest of that gesture", () => {
    const first = wheel(1000, 100);
    expect(first.defaultPrevented).toBe(true);
    expect(scrollTo).toHaveBeenLastCalledWith({ top: STEP, behavior: "instant" });

    setScrollY(STEP);
    const rest = wheel(1050, 80);
    expect(rest.defaultPrevented).toBe(true);
    expect(scrollTo).toHaveBeenCalledTimes(1);

    wheel(1700, 60);
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 2 * STEP, behavior: "instant" });
  });

  it("steps back up for an upward gesture", () => {
    setScrollY(2 * STEP);
    wheel(1000, -50);
    expect(scrollTo).toHaveBeenLastCalledWith({ top: STEP, behavior: "instant" });
  });

  it("lets the page scroll on past the first and last steps", () => {
    setScrollY(3 * STEP);
    expect(wheel(1000, 50).defaultPrevented).toBe(false);
    setScrollY(0);
    expect(wheel(2000, -50).defaultPrevented).toBe(false);
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("catches a gesture that would jump into the section from above", () => {
    origin = 500;
    setScrollY(300);
    expect(wheel(1000, 50).defaultPrevented).toBe(false);
    wheel(2000, 400);
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 500, behavior: "instant" });
  });

  it("catches a gesture that would jump into the section from below", () => {
    origin = 0;
    setScrollY(6 * STEP);
    expect(wheel(1000, -50).defaultPrevented).toBe(false);
    wheel(2000, -600);
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 3 * STEP, behavior: "instant" });
  });

  it("ignores pinch zoom, sideways and empty wheels", () => {
    wheel(1000, 50, { ctrlKey: true });
    wheel(1500, 0);
    wheel(2000, 5, { deltaX: 50 });
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("holds a tiny bounce the other way inside a held gesture", () => {
    wheel(1000, 100);
    setScrollY(STEP);
    const bounce = wheel(1050, -3);
    expect(bounce.defaultPrevented).toBe(true);
    expect(scrollTo).toHaveBeenCalledTimes(1);
  });

  it("measures wheels given in lines and pages", () => {
    origin = 1000;
    setScrollY(1000 - 2 * STEP);
    wheel(1000, 20, { deltaMode: 1 });
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 1000, behavior: "instant" });

    release();
    release = holdWheelToSteps(() => origin, 3);
    setScrollY(1000 - 2 * STEP);
    wheel(3000, 1, { deltaMode: 2 });
    expect(scrollTo).toHaveBeenCalledTimes(2);
  });

  it("lets a fast flick scroll freely", () => {
    expect(wheel(1000, 2000).defaultPrevented).toBe(false);
    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("lets a burst of gestures scroll freely, then steps again once they stop", () => {
    for (const [at, delta] of [[1000, 5], [1200, -5], [1400, 5], [1600, -5]] as const) wheel(at, delta);
    const rushed = wheel(1650, -5);
    expect(rushed.defaultPrevented).toBe(false);

    setScrollY(STEP);
    wheel(3000, 40);
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 2 * STEP, behavior: "instant" });
  });

  it("starts a new step when a decaying gesture picks up again", () => {
    wheel(1000, 100);
    setScrollY(STEP);
    wheel(1100, 20);
    wheel(1250, 10);
    wheel(1400, 15);
    wheel(1500, 40);
    expect(scrollTo).toHaveBeenCalledTimes(2);
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 2 * STEP, behavior: "instant" });
  });

  it("stops listening once released", () => {
    release();
    wheel(1000, 100);
    expect(scrollTo).not.toHaveBeenCalled();
  });
});

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Drives a section that stays in place while the page scrolls through its steps, each marked `data-step`. Every step gets
 * an equal turn. `--slide` on the section says which step is showing: it rests on a whole number for the middle of a turn
 * and eases to the next one around the end of it. With Reduce Motion on it only ever holds whole numbers.
 */
export function useScrollSteps() {
  const track = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      // Counted from the page, so an open tab stays right when the list changes under it.
      const last = root.querySelectorAll("[data-step]").length - 1;
      const at = Math.max(0, Math.min(1, -box.top / Math.max(1, box.height - innerHeight))) * (last + 1);
      const now = Math.min(last, Math.floor(at));
      const edge = Math.round(at), turn = Math.max(0, Math.min(1, (at - edge + 0.25) * 2));
      const slide = Math.max(0, Math.min(last, edge - 1 + turn * turn * (3 - 2 * turn)));
      root.style.setProperty("--slide", (still.matches ? now : slide).toFixed(4));
      setActive(now);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    still.addEventListener("change", schedule);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      still.removeEventListener("change", schedule);
    };
  }, []);

  /** Scrolls to the middle of a step's turn, where it has settled. */
  const goTo = useCallback((index: number) => {
    const root = track.current;
    if (!root) return;
    const box = root.getBoundingClientRect(), count = root.querySelectorAll("[data-step]").length;
    const top = scrollY + box.top + ((index + 0.5) / count) * (box.height - innerHeight);
    scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, []);

  return { track, active, goTo };
}

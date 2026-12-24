import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const reduce = "(prefers-reduced-motion: reduce)";
const watch = (query: string) => (notify: () => void) => {
  const list = matchMedia(query);
  list.addEventListener("change", notify);
  return () => list.removeEventListener("change", notify);
};
export const useMedia = (query: string) => useSyncExternalStore(watch(query), () => matchMedia(query).matches);
export const useStill = () => useMedia(reduce);

/** Calls back once a frame while the page scrolls or resizes. */
export function onScrollFrame(run: () => void) {
  let frame = 0;
  const ask = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      run();
    });
  };
  run();
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("scroll", ask);
    removeEventListener("resize", ask);
  };
}

/** How far an element has travelled up the screen: 0 as it enters, 1 as it leaves. */
export function useTravel(ref: RefObject<HTMLElement | null>, name = "--p") {
  useEffect(
    () =>
      onScrollFrame(() => {
        const node = ref.current;
        if (!node) return;
        const box = node.getBoundingClientRect();
        if (box.bottom < -200 || box.top > innerHeight + 200) return;
        const p = (innerHeight - box.top) / (innerHeight + box.height);
        node.style.setProperty(name, Math.min(1, Math.max(0, p)).toFixed(4));
      }),
    [ref, name],
  );
}

/** Turns true the first time an element is on screen. */
export function useSeen(ref: RefObject<HTMLElement | null>, margin = "-12%") {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const eye = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: `0px 0px ${margin} 0px` });
    eye.observe(ref.current);
    return () => eye.disconnect();
  }, [ref, margin, seen]);
  return seen;
}

export const clamp = (n: number, low = 0, high = 1) => Math.min(high, Math.max(low, n));
/** The part of `t` between two points, as 0 to 1. */
export const part = (t: number, from: number, to: number) => clamp((t - from) / (to - from));

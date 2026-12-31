import { createContext, createElement, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";

const StillLiveContext = createContext(false);

/** Renders any live `@misty-ui/desktop` preview inside as its calm, composed resting frame with no timers or glides. */
export function StillLive({ children }: { children: ReactNode }) {
  return createElement(StillLiveContext.Provider, { value: true }, children);
}

export function useStillLive() {
  return useContext(StillLiveContext);
}

/** Counts up every `ms` while the element is on screen. When still or with Reduce Motion on, it stays at `still`. */
export function useTicks<T extends HTMLElement>(ms: number, still = 0): [RefObject<T | null>, number] {
  const frozen = useStillLive();
  const ref = useRef<T>(null);
  const [tick, setTick] = useState(still);
  useEffect(() => {
    if (frozen || !ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(() => { if (!document.hidden) setTick(now => now + 1); }, ms);
    }, { threshold: 0.2 });
    seen.observe(ref.current);
    return () => {
      clearInterval(timer);
      seen.disconnect();
    };
  }, [ms, frozen]);
  return [ref, frozen ? still : tick];
}

/** When `change` changes, everything marked `data-glide` in the element slides from its old place to its new one, and new things fade in. */
export function useGlide(ref: RefObject<HTMLElement | null>, change: unknown) {
  const frozen = useStillLive();
  const places = useRef(new Map<string, { x: number; y: number }>());
  useLayoutEffect(() => {
    if (frozen) return;
    const root = ref.current;
    if (!root) return;
    const origin = root.getBoundingClientRect();
    const next = new Map<string, { x: number; y: number }>();
    const items = [...root.querySelectorAll<HTMLElement>("[data-glide]")];
    // A slide that is still running would be measured on its way instead of at its place.
    for (const item of items) item.getAnimations?.().forEach(slide => { if (slide.id === "glide") slide.cancel(); });
    for (const item of items) {
      const id = item.dataset.glide!, box = item.getBoundingClientRect();
      const place = { x: box.left - origin.left, y: box.top - origin.top };
      next.set(id, place);
      const was = places.current.get(id);
      if (!places.current.size) continue;
      const timing = { id: "glide", duration: 750, easing: "cubic-bezier(.3, .8, .2, 1)" };
      if (!was) item.animate?.([{ opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 }], timing);
      else if (Math.abs(was.x - place.x) + Math.abs(was.y - place.y) > 1) {
        item.animate?.([{ transform: `translate(${was.x - place.x}px, ${was.y - place.y}px)`, zIndex: 2 }, { transform: "none", zIndex: 2 }], timing);
      }
    }
    places.current = next;
  }, [ref, change, frozen]);
}

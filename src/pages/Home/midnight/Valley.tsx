import { useEffect, useRef, type ReactNode } from "react";
import { Landscape } from "@/components/marketing/Landscape";
import "./valley.css";

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smoothstep = (value: number) => value * value * (3 - 2 * value);

/**
 * The valley behind the whole page. It stays pinned in place while the page scrolls in front of it, keeping the dusk
 * palette throughout while its sky and layered hills shift in parallax. When the CrewHills section crosses the viewport,
 * the backdrop's own hills dip gently out of the way so two hill ranges don't stack on top of each other.
 */
export function Valley({ children }: { children: ReactNode }) {
  const span = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = span.current;
    const stage = view.current;
    if (!root || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const paint = () => {
      frame = 0;
      const viewport = window.innerHeight || 1;
      const rect = root.getBoundingClientRect();
      const scroll = reduced.matches ? 0 : clamp(-rect.top / Math.max(1, rect.height - viewport));
      stage.style.setProperty("--valley-scroll", scroll.toFixed(4));

      const crew = root.querySelector<HTMLElement>("#background .crew-hills");
      let hide = 0;
      if (crew) {
        const crewRect = crew.getBoundingClientRect();
        const enter = smoothstep(clamp((viewport * 1.05 - crewRect.top) / (viewport * 0.45)));
        const exit = smoothstep(clamp((crewRect.bottom - viewport * 0.15) / (viewport * 0.45)));
        hide = enter * exit;
      }
      stage.style.setProperty("--hills-hide", hide.toFixed(4));
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    paint();

    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={span} className="valley">
      <div className="valley-track" aria-hidden="true">
        <div ref={view} className="valley-view">
          <Landscape />
        </div>
      </div>
      {children}
    </div>
  );
}

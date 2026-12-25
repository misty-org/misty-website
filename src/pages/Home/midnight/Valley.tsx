import { useEffect, useRef, type ReactNode } from "react";
import { Landscape } from "@/components/marketing/Landscape";
import "./valley.css";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/**
 * The valley behind the whole page. It stays in place while the page scrolls in front of it, and the time of day follows
 * the scroll: dusk turns to night by the tools, then night to dawn between the Spaces section and the download at the end.
 */
export function Valley({ children }: { children: ReactNode }) {
  const span = useRef<HTMLDivElement>(null);
  const night = useRef<HTMLDivElement>(null);
  const dawn = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = span.current;
    if (!root) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const top = (id: string) => root.querySelector(`#${id}`)?.getBoundingClientRect().top ?? 0;
      const start = root.getBoundingClientRect().top, tools = top("tools"), spaces = top("spaces"), end = top("download");
      // How far the top of the window is between two places on the page.
      const between = (from: number, to: number) => clamp(-from / Math.max(1, to - from));
      night.current!.style.opacity = between(start, tools).toFixed(3);
      dawn.current!.style.opacity = between(spaces, end).toFixed(3);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    paint();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <div ref={span} className="valley">
      <div className="valley-track" aria-hidden="true">
        <div className="valley-view">
          <Landscape time="dusk" />
          <div ref={night} style={{ opacity: 0 }}><Landscape time="night" /></div>
          <div ref={dawn} style={{ opacity: 0 }}><Landscape time="dawn" /></div>
        </div>
      </div>
      {children}
    </div>
  );
}

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { Avatar, AvatarFallback } from "@misty/ui/display/Avatar";
import { Landscape, type Hour } from "./Sky";
import { useStill } from "./scroll";

export type SceneProps = { t: number; live: boolean };

export const Face = ({ name, tone, size = "sm" }: { name: string; tone: "green" | "red" | "blue" | "violet" | "amber"; size?: "xs" | "sm" | "default" | "lg" }) => (
  <Avatar size={size} tone={tone as never}>
    <AvatarFallback>{name[0]}</AvatarFallback>
  </Avatar>
);

/** Plays a picture once, from 0 to 1, the first time most of it is on screen. Then it rests. */
export function usePlay(ref: RefObject<HTMLElement | null>, seconds: number) {
  const still = useStill();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (still || !ref.current) return;
    let timer = 0;
    const eye = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        eye.disconnect();
        const from = performance.now();
        timer = window.setInterval(() => {
          const next = Math.min(1, (performance.now() - from) / (seconds * 1000));
          setT(Math.round(next * 50) / 50);
          if (next === 1) clearInterval(timer);
        }, 80);
      },
      { threshold: 0.4 },
    );
    eye.observe(ref.current);
    return () => {
      eye.disconnect();
      clearInterval(timer);
    };
  }, [ref, seconds, still]);
  return still ? 1 : t;
}

/** One app window, drawn at its real size and shown a little smaller. */
export const Window = ({ title, w, h, className = "", children }: { title: string; w: number; h: number; className?: string; children: ReactNode }) => (
  <div className={`window ${className}`} data-form-factor="desktop" style={{ "--w": `${w}px`, "--h": `${h}px` } as CSSProperties}>
    <div className="window-top"><i /><i /><i /><span>{title}</span></div>
    <div className="window-body">{children}</div>
  </div>
);

/** A picture: a time of day, with parts of the app in front of it. */
export function Picture({ hour, shift = 0, seconds = 6, className = "", children }: { hour: Hour; shift?: number; seconds?: number; className?: string; children: (t: number) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = usePlay(ref, seconds);
  return (
    <div className={`picture ${className}`} ref={ref}>
      <Landscape hour={hour} shift={shift} span={760} />
      {children(t)}
    </div>
  );
}

import { cn } from "@misty/ui";
import "./landscape.css";

const HILLS = [
  "M0 170C130 100 220 80 340 135S560 220 700 120 960 30 1200 140V460H0Z",
  "M0 260C160 180 300 200 430 250S700 300 850 215 1080 160 1200 200V460H0Z",
  "M0 320C200 280 330 360 520 325S880 260 1200 340V460H0Z",
  "M0 410C240 350 420 410 640 395S1000 360 1200 410V460H0Z",
];
// Fixed places, so the sky is the same on every visit.
const STARS = Array.from({ length: 56 }, (_, i) => ({
  x: (i * 197.3) % 1200,
  y: ((i * i * 13.7) % 340) + 8,
  r: 0.4 + ((i * 7) % 10) / 12,
}));

/**
 * One valley at three times of day, with paler versions for the light theme. The nearest hill is the page's own color.
 * The hills never move, so one time of day can fade into the next.
 */
export function Landscape({ time = "dusk", className }: { time?: "dusk" | "night" | "dawn"; className?: string }) {
  return (
    <div className={cn("landscape", className)} data-time={time} aria-hidden="true">
      <svg className="landscape-stars" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMin slice">
        {STARS.map(({ x, y, r }) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </svg>
      <svg className="landscape-hills" viewBox="0 0 1200 460" preserveAspectRatio="none">
        {HILLS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </div>
  );
}

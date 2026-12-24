const HILLS = [
  "M0 610C130 540 220 520 340 575S560 660 700 560 960 470 1200 580V900H0Z",
  "M0 700C160 620 300 640 430 690S700 740 850 655 1080 600 1200 640V900H0Z",
  "M0 760C200 720 330 800 520 765S880 700 1200 780V900H0Z",
  "M0 850C240 790 420 850 640 835S1000 800 1200 850V900H0Z",
];
// Fixed places, so the sky is the same on every visit.
const STARS = Array.from({ length: 70 }, (_, i) => ({ x: (i * 197.3) % 1200, y: ((i * i * 13.7) % 470) + 8, r: 0.5 + ((i * 7) % 10) / 9 }));

export type Hour = "dawn" | "morning" | "noon" | "gold" | "dusk" | "night";

/** One time of day. `shift` and `span` pick which part of the hills is in view, so no two pictures match. */
export function Landscape({ hour, shift = 0, span = 1200 }: { hour: Hour; shift?: number; span?: number }) {
  return (
    <div className="land" data-hour={hour} aria-hidden="true">
      {(hour === "night" || hour === "dusk") && (
        <svg className="land-stars" viewBox={`${shift} 0 ${span} 500`} preserveAspectRatio="xMidYMin slice">
          {STARS.map((star, i) => <circle key={i} cx={star.x} cy={star.y} r={star.r} />)}
        </svg>
      )}
      <i className="orb" />
      <svg className="land-hills" viewBox={`${shift} 440 ${span} 460`} preserveAspectRatio="xMidYMax slice">
        {HILLS.map((d, i) => <path key={d} d={d} className={`hill-${i + 1}`} />)}
      </svg>
    </div>
  );
}

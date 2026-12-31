import { useEffect, useRef, type CSSProperties } from "react";
import { BotIcon, Mark, type BotSpriteVariant } from "@misty-ui/desktop";
import "./crewHills.css";

interface Hill {
  /** How far it runs ahead of the page while scrolling. Far hills hang back, so theirs is below zero. */
  speed: number;
  /** How high its walkers are, in pixels. */
  size: number;
  /** The ridge: its middle line as a share of the scene's height, then waves of [height, count, shift]. */
  base: number;
  waves: readonly (readonly [number, number, number])[];
  /** From left to right: `engine:<id>` for an agent's mark or `bot:<look>` for a Bot, then the things it says. */
  crew: readonly (readonly [string, ...string[]])[];
}

/** Far to near. */
const HILLS: readonly Hill[] = [
  { speed: -0.45, size: 24, base: 0.18, waves: [[0.045, 1.3, 0.4], [0.016, 3.1, 1.2]], crew: [
    ["bot:amber-cloud", "The weekly report is ready", "Nothing broke overnight"],
    ["engine:opencode", "Cleaning up old code", "Done. 14 files are simpler now"],
    ["bot:violet-squircle", "Sorted 18 new issues", "Two of these look urgent"],
    ["engine:grok", "Still reading the docs", "Found what’s slowing us down"],
  ] },
  { speed: 0.15, size: 38, base: 0.47, waves: [[0.045, 1.1, 3.4], [0.015, 2.7, 0.3]], crew: [
    ["engine:codex", "Search is twice as fast now", "Running the tests again"],
    ["bot:pink-gumdrop", "2 prices went up today", "Checking prices again at 7:00"],
    ["engine:copilot", "Fixed the menu on phones", "On to the next one"],
    ["bot:orange-orb", "Your meeting notes are ready", "Tomorrow’s plan is ready"],
  ] },
  { speed: 0.85, size: 60, base: 0.76, waves: [[0.04, 0.9, 1.1], [0.014, 2.3, 2.2]], crew: [
    ["bot:teal-squircle", "6 replies are ready for you to check", "No new emails. I’ll look again soon"],
    ["engine:claude", "Go get lunch. I’ve got this", "Checkout is fixed and the tests pass"],
    ["bot:blue-pillow", "Checkout still works. I just tried it", "Tested it 24 times today"],
    ["engine:agy", "The new cart page is ready to try", "I have one question for you"],
  ] },
];
/** Hills are never drawn narrower than this, so they stay gentle on a phone. */
const MIN_WIDTH = 900;
const POINTS = 96;

/** How far down the ridge is at `x`, both as shares of the scene. */
const ridge = ({ base, waves }: Hill, x: number) =>
  waves.reduce((y, [height, count, shift]) => y + height * Math.sin(x * count * Math.PI * 2 + shift), base);

/** The hill as a shape in a 1000 by 1000 box, drawn well past the bottom so it never runs out while it moves. */
const outline = (hill: Hill) =>
  `M${Array.from({ length: POINTS + 1 }, (_, i) => `${((i / POINTS) * 1000).toFixed(1)} ${(ridge(hill, i / POINTS) * 1000).toFixed(1)}`).join("L")}V1600H0Z`;

const between = (low: number, high: number) => low + Math.random() * (high - low);

interface Walker { node: HTMLElement; body: HTMLElement; bubble: HTMLElement; line: HTMLElement; lines: readonly string[]; said: number; hill: Hill; x: number; dir: number; pace: number; step: number; rest: number; left: number; reach: readonly [number, number] }

/** How long a message is being typed, how long it then stays, and the wait before somebody else speaks up, in milliseconds. */
const TYPES_FOR = 900, SAYS_FOR = 3600, NEXT_AFTER = 1300;

/**
 * Agents at work in the background: they and the Bots stroll over hills that slide past each other as the page scrolls,
 * and stop now and then to say how a job is going. The scene is decoration, so screen readers get the words above it.
 */
export function CrewHills() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scene.current;
    if (!root) return;
    const ground = root.querySelector<HTMLElement>(".crew-hill")!;
    let width = ground.clientWidth, height = ground.clientHeight;
    const walkers: Walker[] = HILLS.flatMap((hill, layer) =>
      [...root.querySelectorAll<HTMLElement>(`[data-hill="${layer}"] > [data-walker]`)].map((node, i, all) => ({
        node, body: node.firstElementChild as HTMLElement, bubble: node.lastElementChild as HTMLElement, line: node.querySelector<HTMLElement>(".crew-line")!, hill,
        lines: hill.crew[i].slice(1), said: Math.floor(between(0, 2)),
        x: (i + 0.5) / all.length, dir: (i + layer) % 2 ? -1 : 1,
        pace: between(0.8, 1.2), step: between(0, 6), rest: 0, left: between(4, 12), reach: [0, 0],
      })));

    const place = ({ node, body, hill, x, step, rest }: Walker) => {
      const size = node.offsetWidth;
      if (!size) return;
      const world = Math.max(width, MIN_WIDTH), at = (px: number) => ridge(hill, (px + (world - width) / 2) / world) * height;
      const px = size / 2 + x * (width - size);
      const slope = Math.atan2(at(px + size / 4) - at(px - size / 4), size / 2);
      const swing = rest > 0 ? 0 : Math.sin(step);
      node.style.transform = `translate3d(${(px - size / 2).toFixed(1)}px, ${(at(px) - size * 0.96 - Math.abs(swing) * size * 0.09).toFixed(1)}px, 0)`;
      body.style.transform = `rotate(${(slope * 40 + swing * 6).toFixed(1)}deg)`;
    };

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const timers = new Set<number>();
    const later = (work: () => void, ms: number) => {
      const timer = window.setTimeout(() => { timers.delete(timer); work(); }, ms);
      timers.add(timer);
    };
    const talking = () => walkers.filter(({ node }) => node.dataset.talking === "true");
    /**
     * Shows a walker's next message above it, first as typing dots. The message is kept inside the window. Says no when it
     * would cover another message or walker, or when the walker is too close to the window's edge for the tail to reach it.
     */
    const speak = (walker: Walker) => {
      const { node, bubble, line, lines } = walker, edge = 12;
      line.textContent = lines[walker.said % lines.length];
      node.dataset.typing = String(!still.matches);
      const spot = node.getBoundingClientRect(), scene = root.getBoundingClientRect(), wide = Math.ceil(line.offsetWidth + 2 * parseFloat(getComputedStyle(bubble).paddingLeft));
      const middle = spot.left - scene.left + spot.width / 2;
      if (Math.min(middle, scene.width - middle) < edge + 28) return false;
      const nudge = Math.min(scene.width - edge - wide / 2, Math.max(edge + wide / 2, middle)) - middle;
      const box = { left: scene.left + middle + nudge - wide / 2, top: spot.top - bubble.offsetHeight - 10 };
      // Somebody still typing counts as wide as the message will be.
      const others = [
        ...talking().map(other => {
          const there = other.node.getBoundingClientRect(), { top, bottom } = other.bubble.getBoundingClientRect(), center = there.left + there.width / 2;
          return { left: center - other.reach[0], right: center + other.reach[1], top, bottom };
        }),
        ...walkers.filter(other => other !== walker && other.node.offsetWidth).map(other => other.body.getBoundingClientRect()),
      ];
      const blocked = others.some(there =>
        box.left < there.right + 8 && box.left + wide > there.left - 8 && box.top < there.bottom + 6 && box.top + bubble.offsetHeight > there.top - 6);
      if (blocked) return false;
      bubble.style.setProperty("--shift", `${nudge.toFixed(1)}px`);
      bubble.style.setProperty("--wide", `${wide}px`);
      // Settles the dots' size first, so the bubble doesn't start by shrinking from its last message.
      void bubble.offsetWidth;
      walker.reach = [wide / 2 - nudge, wide / 2 + nudge];
      node.dataset.talking = "true";
      walker.said += 1;
      return true;
    };
    const chat = () => {
      const quiet = walkers.filter(({ node }) => node.offsetWidth && node.dataset.talking !== "true");
      // Whoever has said the least goes first, in a random order.
      const next = quiet.sort((a, b) => a.said - b.said || Math.random() - 0.5);
      if (talking().length < (width < 704 ? 2 : 3)) {
        const speaker = next.find(speak);
        if (speaker) {
          // It stands still until it is done talking.
          speaker.rest = (TYPES_FOR + SAYS_FOR) / 1000 + 0.3;
          later(() => { speaker.node.dataset.typing = "false"; }, TYPES_FOR);
          later(() => { speaker.node.dataset.talking = "false"; }, TYPES_FOR + SAYS_FOR);
        }
      }
      later(chat, NEXT_AFTER);
    };
    const hush = () => {
      timers.forEach(clearTimeout);
      timers.clear();
      walkers.forEach(({ node }) => { node.dataset.talking = "false"; });
    };

    let last = 0, frame = 0, seen = false;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (const walker of walkers) {
        if (walker.rest > 0) walker.rest -= dt;
        else {
          // Bigger ones are nearer, so they cover more ground.
          const speed = walker.hill.size * 0.62 * walker.pace;
          walker.x += (walker.dir * speed * dt) / Math.max(1, width - walker.hill.size);
          walker.step += dt * 6.5 * walker.pace;
          walker.left -= dt;
          if (walker.x <= 0.02 || walker.x >= 0.98) {
            walker.x = Math.min(0.98, Math.max(0.02, walker.x));
            walker.dir = walker.x < 0.5 ? 1 : -1;
          }
          if (walker.left <= 0) {
            walker.rest = between(0.8, 2.2);
            walker.left = between(5, 14);
            if (Math.random() < 0.35) walker.dir *= -1;
          }
        }
        place(walker);
      }
      // Neighbors on a hill turn back when they meet, so nobody walks through anybody or under what they are saying.
      walkers.forEach((walker, i) => {
        const next = walkers[i + 1];
        if (!next?.node.offsetWidth || next.hill !== walker.hill) return;
        const { size } = walker.hill;
        const room = Math.max(size * 1.4, ...[walker.node.dataset.talking === "true" ? walker.reach[1] : 0, next.node.dataset.talking === "true" ? next.reach[0] : 0].map(reach => reach + size * 0.6));
        if ((next.x - walker.x) * width > room) return;
        walker.dir = -1;
        next.dir = 1;
      });
    };
    const run = () => {
      cancelAnimationFrame(frame);
      hush();
      if (!seen || document.hidden) return;
      // With Reduce Motion on, a few of them say one thing and nobody moves.
      if (still.matches) { [1, 6, 9].forEach(i => speak(walkers[i])); return; }
      last = performance.now();
      frame = requestAnimationFrame(tick);
      later(chat, 500);
    };
    const resize = new ResizeObserver(() => {
      width = ground.clientWidth;
      height = ground.clientHeight;
      walkers.forEach(place);
    });
    resize.observe(root);
    const sight = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; run(); });
    sight.observe(root);
    document.addEventListener("visibilitychange", run);
    still.addEventListener("change", run);
    walkers.forEach(place);
    return () => {
      cancelAnimationFrame(frame);
      hush();
      resize.disconnect();
      sight.disconnect();
      document.removeEventListener("visibilitychange", run);
      still.removeEventListener("change", run);
    };
  }, []);

  return (
    <section id="background" className="mist-section crew" aria-labelledby="background-title">
      <header className="mist-container crew-words" data-reveal>
        <h2 id="background-title">Your agents are always working in the background</h2>
        <p>Close the window and they keep going. Bots start their next job on time, even when you’re away.</p>
      </header>
      <div ref={scene} className="crew-hills" aria-hidden="true" data-mist-scene>
        {HILLS.map((hill, layer) => (
          <div key={layer} className="crew-hill" data-hill={layer} style={{ "--speed": hill.speed, "--size": `${hill.size}px`, "--min": `${MIN_WIDTH}px` } as CSSProperties}>
            <svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d={outline(hill)} /></svg>
            {hill.crew.map(([id]) => (
              <span key={id} data-walker>
                <span className="crew-body">
                  {id.startsWith("bot:")
                    ? <BotIcon variant={id.slice(4) as BotSpriteVariant["id"]} seed={id} size={hill.size} />
                    : <Mark of={id} size="100%" aria-hidden />}
                </span>
                <span className="crew-says"><span className="crew-dots"><i /><i /><i /></span><span className="crew-line" /></span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

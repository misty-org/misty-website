import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hasMark, Mark } from "@misty/ui";
import "./agent_logos.css";

interface Agent { id: string; name: string; x: number; y: number; depth: 1 | 2 | 3; speed: number; turn: number }

/**
 * Every agent Misty can start, as bare logos. Each one gets a `turn`, the point in the scroll where it grows a little,
 * brightens and moves ahead of the rest, so every brand is picked out once. `depth` sets its size and what it covers (3
 * is nearest) and `speed` how it drifts: far ones hang back, near ones run ahead of the page. `x` and `y` are where a
 * logo rests, as a share of the section: one logo per cell of a loose, staggered grid, so they fill the section evenly
 * and pass behind the words. Each is on screen for its turn and stays clear of the hero above. Gemini CLI and Cursor are
 * left out on purpose. An agent whose official logo isn't in `@misty/ui` yet stays hidden until it is.
 */
const ALL_AGENTS: readonly Agent[] = [
  { id: "opencode", name: "OpenCode", x: 8, y: 46, depth: 1, speed: -0.2, turn: 0.62 },
  { id: "claude", name: "Claude Code", x: 17, y: 58, depth: 3, speed: 3, turn: 0.57 },
  { id: "kiro", name: "Kiro", x: 79, y: 84, depth: 1, speed: 0, turn: 0.74 },
  { id: "muse", name: "Muse", x: 14, y: 85, depth: 2, speed: 1.6, turn: 0.69 },
  { id: "grok", name: "Grok CLI", x: 70, y: 75, depth: 2, speed: 1.9, turn: 0.61 },
  { id: "pi", name: "Pi", x: 38, y: 84, depth: 1, speed: -0.2, turn: 0.57 },
  { id: "codex", name: "Codex", x: 81, y: 60, depth: 3, speed: 2.7, turn: 0.57 },
  { id: "agy", name: "Antigravity", x: 58, y: 77, depth: 2, speed: 1.4, turn: 0.69 },
  { id: "fx", name: "fx", x: 60, y: 84, depth: 1, speed: 0, turn: 0.72 },
  { id: "copilot", name: "GitHub Copilot", x: 25, y: 86, depth: 3, speed: 2.5, turn: 0.51 },
  { id: "amp", name: "Amp", x: 95, y: 28, depth: 1, speed: -0.1, turn: 0.40 },
  { id: "kimi", name: "Kimi", x: 21, y: 77, depth: 1, speed: 0.1, turn: 0.74 },
  { id: "cline", name: "Cline", x: 76, y: 44, depth: 3, speed: 2.8, turn: 0.53 },
  { id: "devin", name: "Devin", x: 7, y: 19, depth: 1, speed: -0.3, turn: 0.49 },
  { id: "goose", name: "Goose", x: 47, y: 13, depth: 1, speed: -0.1, turn: 0.47 },
  { id: "qwen-code", name: "Qwen Code", x: 18, y: 45, depth: 2, speed: 1.9, turn: 0.41 },
  { id: "mistral-vibe", name: "Mistral Vibe", x: 89, y: 46, depth: 1, speed: 0.3, turn: 0.41 },
  { id: "openclaw", name: "OpenClaw", x: 48, y: 76, depth: 1, speed: -0.3, turn: 0.74 },
  { id: "trae", name: "Trae", x: 80, y: 76, depth: 2, speed: 1.6, turn: 0.65 },
  { id: "kilo", name: "Kilocode", x: 40, y: 27, depth: 1, speed: 0.1, turn: 0.40 },
  { id: "hermes", name: "Hermes", x: 54, y: 33, depth: 1, speed: 0.3, turn: 0.40 },
  { id: "minimax-code", name: "MiniMax Code", x: 46, y: 47, depth: 2, speed: 1.4, turn: 0.40 },
  { id: "dsh", name: "DeepSeek Harness", x: 22, y: 13, depth: 1, speed: -0.1, turn: 0.47 },
  { id: "qoder", name: "Qoder CLI", x: 15, y: 30, depth: 1, speed: 0.1, turn: 0.40 },
  { id: "zcode", name: "ZCode", x: 49, y: 89, depth: 2, speed: 2.2, turn: 0.69 },
  { id: "codebuddy", name: "CodeBuddy", x: 69, y: 84, depth: 1, speed: -0.3, turn: 0.60 },
  { id: "omp", name: "OMP", x: 33, y: 13, depth: 1, speed: -0.1, turn: 0.47 },
  { id: "mimo-code", name: "MiMo Code", x: 32, y: 46, depth: 2, speed: 1.9, turn: 0.40 },
  { id: "command-code", name: "Command Code", x: 85, y: 18, depth: 1, speed: 0.3, turn: 0.49 },
  { id: "droid", name: "Droid", x: 30, y: 76, depth: 1, speed: -0.3, turn: 0.74 },
  { id: "aider", name: "Aider", x: 27, y: 57, depth: 2, speed: 1.6, turn: 0.58 },
  { id: "crush", name: "Charm", x: 67, y: 27, depth: 1, speed: 0.1, turn: 0.40 },
  { id: "codebuff", name: "Codebuff", x: 55, y: 56, depth: 1, speed: 0.3, turn: 0.62 },
  { id: "continue", name: "Continue", x: 78, y: 34, depth: 2, speed: 1.4, turn: 0.40 },
  { id: "aug", name: "Auggie", x: 75, y: 13, depth: 1, speed: -0.1, turn: 0.47 },
  { id: "rovo", name: "Rovo Dev", x: 94, y: 58, depth: 1, speed: 0.1, turn: 0.65 },
  { id: "openclaude", name: "OpenClaude", x: 65, y: 62, depth: 2, speed: 2.2, turn: 0.60 },
  { id: "autohand", name: "Autohand Code", x: 93, y: 85, depth: 1, speed: -0.3, turn: 0.55 },
  { id: "ante", name: "Ante", x: 59, y: 13, depth: 1, speed: -0.1, turn: 0.47 },
  { id: "freebuff", name: "Freebuff", x: 26, y: 32, depth: 2, speed: 1.9, turn: 0.40 },
  { id: "jcode", name: "Jcode", x: 63, y: 42, depth: 1, speed: 0.3, turn: 0.56 },
  { id: "reasonix", name: "Reasonix", x: 6, y: 76, depth: 1, speed: -0.3, turn: 0.74 },
  { id: "prime-agent", name: "Prime Agent", x: 41, y: 57, depth: 2, speed: 1.6, turn: 0.58 },
];
const AGENTS = ALL_AGENTS.filter(({ id }) => hasMark(`engine:${id}`));

/**
 * The agents Misty runs. The logos move and take their turns only when the page scrolls (`--mist-progress`, from
 * `useMistMotion`). They appear once the heading scrolls into view.
 */
export function AgentLogos() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const title = heading.current;
    if (!title || arrived) return;
    // Starts just after the heading appears. Everything above that line counts, so a fast scroll can't jump past it.
    const observer = new IntersectionObserver(
      (entries) => { if (entries.some((entry) => entry.isIntersecting)) setArrived(true); },
      { rootMargin: "10000% 0px -12% 0px" },
    );
    observer.observe(title);
    return () => observer.disconnect();
  }, [arrived]);

  return (
    <section className="agent-logos" aria-labelledby="agents-title" data-mist-scene data-arrived={arrived}>
      <div className="mist-container agent-logos-stage">
        <div className="agent-logos-words" data-reveal>
          <h2 id="agents-title" ref={heading}>Works with your favorite agents</h2>
          <p>Keep your existing subscriptions and run your agents on any of your machines.</p>
        </div>
        <ul style={{ "--count": AGENTS.length } as CSSProperties}>
          {AGENTS.map(({ id, name, x, y, depth, speed, turn }, index) => (
            <li
              key={id}
              data-depth={depth}
              style={{ "--x": `${x}%`, "--y": `${y}%`, "--speed": speed, "--turn": turn, "--order": index } as CSSProperties}
            >
              <Mark of={`engine:${id}`} label={name} size="var(--size)" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

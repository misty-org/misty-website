import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hasMark, Mark } from "@misty/ui";
import "./agent_logos.css";

interface Agent { id: string; name: string; x: number; y: number; depth: 1 | 2 | 3; speed: number }

/**
 * Every agent Misty can start, as bare logos at three depths: 3 is nearest, so it is biggest, moves most and covers the
 * others. `x` and `y` are where a logo rests, as a share of the section, spread across the whole stage so logos pass
 * through the words in the middle as the page scrolls. Gemini CLI and Cursor are left out on purpose. An agent whose
 * official logo isn't in `@misty/ui` yet stays hidden until it is.
 */
const ALL_AGENTS: readonly Agent[] = [
  { id: "opencode", name: "OpenCode", x: 7, y: 22, depth: 1, speed: 0.5 },
  { id: "claude", name: "Claude Code", x: 15, y: 32, depth: 3, speed: 1.6 },
  { id: "kiro", name: "Kiro", x: 8, y: 48, depth: 1, speed: 0.6 },
  { id: "muse", name: "Muse", x: 44, y: 59, depth: 2, speed: 1 },
  { id: "grok", name: "Grok CLI", x: 79, y: 34, depth: 2, speed: 1.1 },
  { id: "pi", name: "Pi", x: 88, y: 43, depth: 1, speed: 0.5 },
  { id: "codex", name: "Codex", x: 82, y: 56, depth: 3, speed: 1.5 },
  { id: "agy", name: "Antigravity", x: 62, y: 44, depth: 2, speed: 0.9 },
  { id: "fx", name: "fx", x: 72, y: 82, depth: 1, speed: 0.6 },
  { id: "copilot", name: "GitHub Copilot", x: 32, y: 22, depth: 2, speed: 0.9 },
  { id: "amp", name: "Amp", x: 49, y: 43, depth: 1, speed: 0.55 },
  { id: "kimi", name: "Kimi", x: 26, y: 67, depth: 1, speed: 0.65 },
  { id: "cline", name: "Cline", x: 64, y: 69, depth: 2, speed: 1.2 },
  { id: "devin", name: "Devin", x: 23, y: 16, depth: 1, speed: 0.45 },
  { id: "goose", name: "Goose", x: 46, y: 83, depth: 1, speed: 0.55 },
  { id: "qwen-code", name: "Qwen Code", x: 24, y: 42, depth: 2, speed: 1.1 },
  { id: "mistral-vibe", name: "Mistral Vibe", x: 92, y: 88, depth: 1, speed: 0.75 },
  { id: "openclaw", name: "OpenClaw", x: 49, y: 15, depth: 1, speed: 0.45 },
  { id: "trae", name: "Trae", x: 91, y: 70, depth: 2, speed: 1 },
  { id: "kilo", name: "Kilocode", x: 34, y: 86, depth: 1, speed: 0.65 },
  { id: "hermes", name: "Hermes", x: 67, y: 91, depth: 1, speed: 0.75 },
  { id: "minimax-code", name: "MiniMax Code", x: 55, y: 31, depth: 2, speed: 0.9 },
  { id: "dsh", name: "DeepSeek Harness", x: 55, y: 60, depth: 1, speed: 0.55 },
  { id: "qoder", name: "Qoder CLI", x: 17, y: 58, depth: 1, speed: 0.65 },
  { id: "zcode", name: "ZCode", x: 38, y: 10, depth: 2, speed: 1.2 },
  { id: "codebuddy", name: "CodeBuddy", x: 12, y: 10, depth: 1, speed: 0.45 },
  { id: "omp", name: "OMP", x: 57, y: 85, depth: 1, speed: 0.55 },
  { id: "mimo-code", name: "MiMo Code", x: 8, y: 75, depth: 2, speed: 1.1 },
  { id: "command-code", name: "Command Code", x: 93, y: 54, depth: 1, speed: 0.75 },
  { id: "droid", name: "Droid", x: 15, y: 86, depth: 1, speed: 0.45 },
  { id: "aider", name: "Aider", x: 89, y: 14, depth: 2, speed: 1 },
  { id: "crush", name: "Charm", x: 35, y: 46, depth: 1, speed: 0.65 },
  { id: "codebuff", name: "Codebuff", x: 50, y: 74, depth: 1, speed: 0.75 },
  { id: "continue", name: "Continue", x: 37, y: 69, depth: 2, speed: 0.9 },
  { id: "aug", name: "Auggie", x: 76, y: 12, depth: 1, speed: 0.55 },
  { id: "rovo", name: "Rovo Dev", x: 41, y: 30, depth: 1, speed: 0.65 },
  { id: "openclaude", name: "OpenClaude", x: 61, y: 14, depth: 2, speed: 1.2 },
  { id: "autohand", name: "Autohand Code", x: 71, y: 53, depth: 1, speed: 0.45 },
  { id: "ante", name: "Ante", x: 69, y: 29, depth: 1, speed: 0.55 },
  { id: "freebuff", name: "Freebuff", x: 25, y: 89, depth: 2, speed: 1.1 },
  { id: "jcode", name: "Jcode", x: 92, y: 29, depth: 1, speed: 0.75 },
  { id: "reasonix", name: "Reasonix", x: 78, y: 71, depth: 1, speed: 0.45 },
  { id: "prime-agent", name: "Prime Agent", x: 83, y: 86, depth: 2, speed: 1 },
];
const AGENTS = ALL_AGENTS.filter(({ id }) => hasMark(`engine:${id}`));

/**
 * The agents Misty runs. The logos move only when the page scrolls (`--mist-progress`, from `useMistMotion`). Nearer
 * logos move further, so they slide over the ones behind them. They appear once the heading scrolls into view.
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
        <ul>
          {AGENTS.map(({ id, name, x, y, depth, speed }, index) => (
            <li
              key={id}
              data-depth={depth}
              style={{ "--x": `${x}%`, "--y": `${y}%`, "--speed": speed, "--order": index } as CSSProperties}
            >
              <Mark of={`engine:${id}`} label={name} size="var(--size)" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

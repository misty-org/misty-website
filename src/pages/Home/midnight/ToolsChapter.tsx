import type { CSSProperties, ReactNode } from "react";
import { chatToolIcons } from "@misty-ui/desktop";
import { CalendarClock, Smartphone, type LucideIcon } from "lucide-react";
import { BrowserLive } from "./live/BrowserLive";
import { AutomationsLive, SimulatorLive, TasksLive } from "./live/ToolkitLive";
import { useScrollSteps } from "./useScrollSteps";
import "./tools.css";

interface Tool { id: string; name: string; icon: LucideIcon; title: string; body: string; view: ReactNode }

/** A real capture of one of the toolkit's panes. It can't load lazily: until it slides in it counts as off screen, so it would slide in blank. */
const pane = (name: string, alt: string) => <img src={`/screenshots/home/${name}.webp`} width={1143} height={890} fetchPriority="low" decoding="async" alt={alt} />;

/** Every pane of the app's toolkit, with the glyph it has there, and the automations agents can manage, in the order the page scrolls through them. */
const TOOLS: readonly Tool[] = [
  {
    id: "browser", name: "Browser", icon: chatToolIcons.browser, title: "Browse the web with your agents.",
    body: "Watch them work in their own tabs and take over anytime. Not on every computer yet.",
    view: <BrowserLive />,
  },
  {
    id: "changes", name: "Changes", icon: chatToolIcons.changes, title: "See every line an agent changed.",
    body: "Revert what you don’t want, then commit and open a pull request.",
    view: pane("toolkit-changes", "The Changes pane. Three files changed in the storefront project, with added lines in green and removed lines in red."),
  },
  {
    id: "files", name: "Files", icon: chatToolIcons.files, title: "Keep or undo each edit.",
    body: "Open any file in the project, and fix the rest yourself.",
    view: pane("toolkit-files", "The Files pane. An agent’s edits in order_summary.ts, each with Keep and Undo buttons, and Keep all above them."),
  },
  {
    id: "terminal", name: "Terminal", icon: chatToolIcons.terminal, title: "Run commands in the same project.",
    body: "It opens in the project’s folder, ready to try what your agent built.",
    view: pane("toolkit-terminal", "The Terminal pane. The storefront project’s seven tests, all passing."),
  },
  {
    id: "simulator", name: "Simulator", icon: Smartphone, title: "Try your app on a phone.",
    body: "Run a phone simulator beside the chat. Agents can open pages in it and take screenshots.",
    view: <SimulatorLive />,
  },
  {
    id: "tasks", name: "Background tasks", icon: chatToolIcons.tasks, title: "See what’s still running.",
    body: "Follow every helper and command your agent started, step by step.",
    view: <TasksLive />,
  },
  {
    id: "automations", name: "Automations", icon: CalendarClock, title: "Put a job on a schedule.",
    body: "A Bot runs it every hour, every day or every week, on the computer you pick.",
    view: <AutomationsLive />,
  },
];

/**
 * The tools people and agents share. The section stays in place while the page scrolls through it: the markers on the
 * left light up in turn, and each tool's pane slides over the one before it, which hangs back.
 * On a phone nothing is pinned, and each tool has its pane under it.
 */
export function ToolsChapter() {
  const { track, active, goTo } = useScrollSteps();
  return (
    <section ref={track} id="tools" className="tools" aria-labelledby="tools-title" data-mist-scene style={{ "--count": TOOLS.length } as CSSProperties}>
      <div className="tools-view">
        <div className="mist-container tools-stage">
          <div className="tools-side">
            <h2 id="tools-title" className="bento-title">You and your agents use the same tools</h2>
            <ol className="tools-list">
              {TOOLS.map(({ id, name, icon: Icon, title, body, view }, index) => (
                <li key={id} data-step data-active={index === active} style={{ "--i": index } as CSSProperties}>
                  <h3><button type="button" aria-current={index === active ? "step" : undefined} onClick={() => goTo(index)}><Icon aria-hidden />{name}</button></h3>
                  <div className="tool-words"><div><p><strong>{title}</strong> {body}</p></div></div>
                  <div className="tool-pane" data-tool={id}><div>{view}</div></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

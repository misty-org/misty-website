import type { CSSProperties, ReactNode } from "react";
import { BookOpen, Brain, CalendarDays, CheckSquare, MessageSquare, type LucideIcon } from "lucide-react";
import { BoardLive } from "./live/BoardLive";
import { WeekLive } from "./live/CalendarLive";
import { LibraryLive } from "./live/LibraryLive";
import { MemoryLive } from "./live/MemoryLive";
import { SpaceLive } from "./live/SpaceLive";
import { Recording } from "./Recording";
import { useScrollSteps } from "./use_scroll_steps";
import { SPACE_SHOTS, type SpacePage } from "./work/recordings";
import "./space.css";

interface Page { id: SpacePage; name: string; icon: LucideIcon; title: string; body: string; view: ReactNode }

/** The pages of one shared Space, in the order the page scrolls through them. `view` stands in until `SPACE_SHOTS` has a clip. */
const PAGES: readonly Page[] = [
  {
    id: "chat", name: "Chat & Calls", icon: MessageSquare, title: "Talk, call and share your screen.",
    body: "Your Bots draft replies, and you send them.",
    view: <SpaceLive />,
  },
  {
    id: "tasks", name: "Tasks", icon: CheckSquare, title: "Plan work on a shared board.",
    body: "Hand any task to your own agent in one click.",
    view: <BoardLive />,
  },
  {
    id: "calendar", name: "Calendar", icon: CalendarDays, title: "See your week next to your Bots’ work.",
    body: "A Bot asks before it changes your plans.",
    view: <WeekLive />,
  },
  {
    id: "memory", name: "Memory", icon: Brain, title: "Share a note and everyone’s agents can use it.",
    body: "The rest stay private.",
    view: <MemoryLive />,
  },
  {
    id: "library", name: "Library", icon: BookOpen, title: "Write, plan and draw together.",
    body: "People and agents edit the same file live.",
    view: <LibraryLive />,
  },
];

/**
 * One shared Space in one wide window. The window stays in place while the page scrolls: its pages slide in from the
 * right, the highlight in the bar above it moves along with them, and the line under the headline says what each is for.
 * On a phone nothing is pinned, and each page has its own words above it.
 */
export function SpacesChapter() {
  const { track, active, goTo } = useScrollSteps();
  return (
    <section ref={track} id="spaces" className="sp-track" aria-labelledby="spaces-title" data-mist-scene style={{ "--count": PAGES.length } as CSSProperties}>
      <div className="sp-view">
        <div className="mist-container sp-layout">
          <h2 id="spaces-title" className="bento-title">Work doesn’t have to be solo</h2>
          <div className="sp-window" aria-hidden="true" />
          <div className="sp-bar" aria-hidden="true" />
          <div className="sp-pill" aria-hidden="true" />
          <ol className="sp-list">
            {PAGES.map(({ id, name, icon: Icon, title, body, view }, index) => {
              const shot = SPACE_SHOTS[id];
              return <li key={id} data-step data-active={index === active} data-past={index < active} style={{ "--i": index } as CSSProperties}>
                <h3><button type="button" aria-current={index === active ? "step" : undefined} onClick={() => goTo(index)}><Icon aria-hidden />{name}</button></h3>
                <p className="sp-words"><strong>{title}</strong> {body}</p>
                <div className="sp-pane" data-page={id}><div>{shot ? <Recording {...shot} alt={`The ${name} page of a Space in Misty.`} /> : view}</div></div>
              </li>;
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

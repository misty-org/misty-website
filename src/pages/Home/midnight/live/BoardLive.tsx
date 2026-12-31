import { TaskBoard, TaskBoardColumn, TaskCard, type TaskPriority, type TaskStatus } from "@misty-ui/desktop";
import { Live } from "../Bento";
import { useGlide, useTicks } from "../useLive";
import { Face } from "./demo";

const TASKS: [title: string, priority: TaskPriority, who: string][] = [
  ["Show shipping times at checkout", "high", "Claude Code"],
  ["Menu stays open on phones", "urgent", "Codex"],
  ["Write the returns page", "medium", "Mara"],
  ["Add gift cards", "medium", "Claude Code"],
  ["Make photos load faster", "high", "Antigravity"],
  ["Draft the launch email", "low", "Ana"],
  ["Remember the cart", "high", "Codex"],
  ["Fix the size chart", "medium", "Theo"],
  ["Let people pay with a phone", "high", "Claude Code"],
  ["Email people when it ships", "medium", "Codex"],
  ["Take new lamp photos", "low", "Mara"],
  ["Check every link", "medium", "Antigravity"],
];
/** The step each column starts at, out of 12. */
const COLUMNS: { id: TaskStatus; title: string; from: number; to: number }[] = [
  { id: "todo", title: "Todo", from: 0, to: 3 },
  { id: "in_progress", title: "In progress", from: 3, to: 6 },
  { id: "in_review", title: "In review", from: 6, to: 9 },
  { id: "done", title: "Done", from: 9, to: 12 },
];
const AGENTS = ["Claude Code", "Codex", "Antigravity"];

/** Tasks that keep moving across the board. One that finishes makes room for a new one. */
export function BoardLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1700);
  useGlide(ref, tick);
  const cards = Array.from({ length: 6 }, (_, slot) => {
    const at = tick + slot * 2 + 1, round = Math.floor(at / 12), number = slot + round * 6;
    const [title, priority, who] = TASKS[number % TASKS.length];
    return { step: at % 12, number, title, priority, who };
  }).sort((a, b) => b.step - a.step);
  return (
    <Live className="live-board" says="Harbor’s task board. Agents and people pick up tasks, and the cards move from Todo to Done.">
      <div ref={ref}>
        <TaskBoard label="Storefront">
          {COLUMNS.map(({ id, title, from, to }) => {
            const inside = cards.filter(card => card.step >= from && card.step < to);
            return (
              <TaskBoardColumn key={id} id={id} status={id} title={title} count={inside.length}>
                {inside.map(({ number, title: name, priority, who }) => (
                  <div key={number} data-glide={number} className="relative">
                    <TaskCard
                      id={String(number)} taskKey={`SHOP-${12 + number}`} title={name} priority={priority} status={id}
                      assignee={<Face who={who} size="xs" />}
                      state={id === "in_progress" && AGENTS.includes(who) ? { kind: "working" } : undefined}
                    />
                  </div>
                ))}
              </TaskBoardColumn>
            );
          })}
        </TaskBoard>
      </div>
    </Live>
  );
}

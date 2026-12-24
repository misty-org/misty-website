import { GitMerge, GitPullRequest } from "lucide-react";
import { AgentFace } from "@misty/ui/display/AgentFace";
import { Badge } from "@misty/ui/display/Badge";
import { Text } from "@misty/ui/display/Text";
import { Mark } from "@misty/ui/icons/Mark";
import { PullRequestChecks } from "@misty/ui/patterns/review/PullRequestChecks";
import { TaskBoard, TaskBoardColumn, TaskCard } from "@misty/ui/patterns/tasks/TaskBoard";

import { Face, type SceneProps } from "../shared";

const COLUMNS = [
  { id: "todo", title: "Todo" },
  { id: "in_progress", title: "In progress" },
  { id: "in_review", title: "In review" },
  { id: "done", title: "Done" },
] as const;

export function Ship({ t }: SceneProps) {
  const where = t < 0.22 ? "in_progress" : t < 0.82 ? "in_review" : "done";
  const cards = [
    { column: "todo", taskKey: "HAR-31", title: "Redirect the old links", priority: "high" as const, due: "Jan 4", who: <Face size="xs" name="Sam" tone="green" /> },
    { column: "todo", taskKey: "HAR-27", title: "Draft the launch email", priority: "medium" as const, due: "Jan 8", who: <Face size="xs" name="Ana" tone="red" /> },
    { column: where, taskKey: "HAR-22", title: "New checkout page", priority: "urgent" as const, subtasks: { done: t < 0.22 ? 3 : 4, total: 4 }, who: <AgentFace size="xs" mark="engine:claude" /> },
    { column: "in_progress", taskKey: "HAR-35", title: "Menu stays open in Safari", priority: "high" as const, who: <AgentFace size="xs" mark="engine:codex" /> },
    { column: "in_review", taskKey: "HAR-24", title: "Shorter setup guide", priority: "medium" as const, who: <AgentFace size="xs" mark="engine:gemini" /> },
    { column: "done", taskKey: "HAR-21", title: "Move to the new domain", priority: "low" as const, who: <Face size="xs" name="Sam" tone="green" /> },
  ];
  const check = (name: string, at: number) => ({ name, status: t > at ? ("pass" as const) : ("pending" as const) });
  const merged = t > 0.82;
  return (
    <div className="ship">
      <div className="ship-board">
        <TaskBoard label="Website launch" onMove={() => undefined}>
          {COLUMNS.map((column) => {
            const inside = cards.filter((card) => card.column === column.id);
            return (
              <TaskBoardColumn key={column.id} id={column.id} status={column.id} title={column.title} count={inside.length}>
                {inside.map(({ column: status, who, ...card }) => (
                  <TaskCard key={card.taskKey} id={card.taskKey} {...card} status={status as never} assignee={who} selected={card.taskKey === "HAR-22"} onOpen={() => undefined} />
                ))}
              </TaskBoardColumn>
            );
          })}
        </TaskBoard>
      </div>
      <aside className="pr">
        <div className="pr-top"><Mark of="github" size={18} /><Text size="meta" tone="muted">harbor/shop</Text></div>
        <h3>New checkout page</h3>
        <Badge tone={merged ? ("violet" as never) : ("green" as never)}>{merged ? <GitMerge size={14} /> : <GitPullRequest size={14} />} {merged ? "Merged" : "Open"}</Badge>
        <p className="say">Lists items, shipping and tax separately, and works without an account.</p>
        <div className="pr-review" data-on={t > 0.6 || undefined}>
          <Face name="Ana" tone="red" size="sm" />
          <p><b>Ana approved</b><br />Much clearer. Ship it.</p>
        </div>
        <PullRequestChecks checks={[check("Unit tests", 0.34), check("Build", 0.44), check("Preview site", 0.54), check("Accessibility", 0.6)]} />
      </aside>
    </div>
  );
}

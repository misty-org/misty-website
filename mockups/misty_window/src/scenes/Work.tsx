import { useState } from "react";
import { ArrowUp, FolderGit2, GitBranch, Plus } from "lucide-react";
import { Button } from "@misty/ui/controls/Button";
import { IconButton } from "@misty/ui/controls/IconButton";
import { StateMark } from "@misty/ui/display/StateMark";
import { Text } from "@misty/ui/display/Text";
import { Mark } from "@misty/ui/icons/Mark";
import { ToolLines, ToolList, ToolRow } from "@misty/ui/patterns/ToolTimeline";
import type { SceneProps } from "../shared";

type Row = { name: string; target?: string; added?: number; removed?: number; at: number };
type Pane = { id: string; engine: string; title: string; branch: string; ask: string; rows: Row[]; say: string; sayAt: number; opens: number };

const PANES: Pane[] = [
  {
    id: "checkout", engine: "claude", title: "New checkout page", branch: "checkout", opens: 0, sayAt: 0.62,
    ask: "Build the new checkout from docs/checkout.md",
    rows: [
      { name: "Read", target: "docs/checkout.md", at: 0.05 },
      { name: "Edited", target: "Checkout.tsx", added: 84, removed: 31, at: 0.3 },
      { name: "Ran", target: "npm test", at: 0.55 },
    ],
    say: "The page is ready to look at. All 42 tests pass.",
  },
  {
    id: "safari", engine: "codex", title: "Safari menu bug", branch: "safari-menu", opens: 0.1, sayAt: 2,
    ask: "The mobile menu stays open in Safari. Find out why.",
    rows: [
      { name: "Searched", target: "useMenu", at: 0.24 },
      { name: "Read", target: "MobileMenu.tsx", at: 0.34 },
    ],
    say: "",
  },
  {
    id: "docs", engine: "gemini", title: "Update the guide", branch: "guide", opens: 0.17, sayAt: 0.8,
    ask: "Rewrite the setup guide for the new checkout",
    rows: [
      { name: "Read", target: "guide/setup.md", at: 0.32 },
      { name: "Edited", target: "guide/setup.md", added: 26, removed: 40, at: 0.5 },
    ],
    say: "Shorter by 14 lines. Two screenshots still need replacing.",
  },
  {
    id: "speed", engine: "grok", title: "Faster product search", branch: "search", opens: 0.24, sayAt: 0.9,
    ask: "Search feels slow. Measure it, then fix the worst part.",
    rows: [
      { name: "Ran", target: "npm run bench", at: 0.4 },
      { name: "Edited", target: "search_index.ts", added: 38, removed: 17, at: 0.58 },
      { name: "Ran", target: "npm run bench", at: 0.72 },
    ],
    say: "Down from 310 ms to 45 ms.",
  },
];

export function Work({ t }: SceneProps) {
  const [allowed, setAllowed] = useState(false);
  const yes = allowed || t > 0.86;
  const open = PANES.filter((pane) => t >= pane.opens);
  return (
    <div className="work">
      <aside className="side">
        <div className="side-head"><Text size="meta" tone="muted">Workspaces</Text><IconButton label="Add" size="sm"><Plus /></IconButton></div>
        <p className="side-project"><FolderGit2 size={16} /> harbor-shop</p>
        {PANES.map((pane) => {
          const shown = t >= pane.opens;
          const done = t >= pane.sayAt || (pane.id === "safari" && yes && t >= 0.97);
          return (
            <div key={pane.id} className="side-row" data-shown={shown || undefined}>
              <Mark of={`engine:${pane.engine}`} size={16} />
              <span className="name">{pane.title}</span>
              {shown && <StateMark kind={done ? "done" : pane.id === "safari" && t > 0.5 && !yes ? "waiting" : "working"} />}
            </div>
          );
        })}
      </aside>
      <div className="panes" data-count={open.length}>
        {PANES.map((pane) => (
          <section key={pane.id} className="pane" data-open={t >= pane.opens || undefined}>
            <header><Mark of={`engine:${pane.engine}`} size={17} /><b>{pane.title}</b><span className="branch"><GitBranch size={13} /> {pane.branch}</span></header>
            <div className="pane-body"><div>
              <p className="ask">{pane.ask}</p>
              <ToolList label={`What ${pane.title} did`}>
                {pane.rows.filter((row) => t >= row.at).map((row, i, all) => (
                  <li key={row.at}><ToolRow
                    name={row.name}
                    target={row.target}
                    state={i === all.length - 1 && t < row.at + 0.06 ? "running" : "done"}
                    meta={row.added ? <ToolLines added={row.added} removed={row.removed} /> : undefined}
                  /></li>
                ))}
                {pane.id === "safari" && yes && <li><ToolRow name="Ran" target="npm run test:safari" state={t >= 0.97 ? "done" : "running"} /></li>}
              </ToolList>
              {pane.id === "safari" && t > 0.5 && !yes && (
                <div className="permit">
                  <Text size="meta" tone="muted">Codex wants to run</Text>
                  <code>npm run test:safari</code>
                  <div><Button variant="quiet" size="sm">Deny</Button><Button variant="primary" size="sm" onClick={() => setAllowed(true)}>Allow once</Button></div>
                </div>
              )}
              {t >= pane.sayAt && <p className="say">{pane.say}</p>}
              {pane.id === "safari" && yes && t >= 0.97 && <p className="say">Fixed. The menu now closes when the page changes.</p>}
            </div></div>
            <p className="pane-box">Ask for anything else <ArrowUp size={16} /></p>
          </section>
        ))}
      </div>
    </div>
  );
}

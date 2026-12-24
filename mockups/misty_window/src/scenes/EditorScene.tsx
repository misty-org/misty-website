import { useState, type ReactNode } from "react";
import { Check, ChevronDown, ChevronRight, Circle, GitBranch, SquareTerminal } from "lucide-react";
import { Mark } from "@misty/ui/icons/Mark";
import { Text } from "@misty/ui/display/Text";
import { EditorKeepUndoBar } from "@misty/ui/patterns/editor/EditorKeepUndoBar";
import { ToolLines, ToolList, ToolRow } from "@misty/ui/patterns/ToolTimeline";
import type { SceneProps } from "../shared";

const words = /(\/\/.*$)|("[^"]*")|\b(export|import|from|const|return|function|if|type)\b|\b([A-Za-z_]\w*)(?=\()|\b(\d+)\b/g;
/** Colors one line by what each part is. */
function paint(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(words)) {
    out.push(line.slice(last, match.index));
    const kind = match[1] ? "note" : match[2] ? "text" : match[3] ? "word" : match[4] ? "call" : "num";
    out.push(<i key={match.index} className={`c-${kind}`}>{match[0]}</i>);
    last = match.index + match[0].length;
  }
  return [...out, line.slice(last)];
}

type Line = { code: string; is?: "new" | "old"; at?: number };
const CODE: Line[] = [
  { code: 'import { taxFor } from "./tax";' },
  { code: 'import { shippingFor } from "./shipping";', is: "new", at: 0.12 },
  { code: "" },
  { code: "export function orderTotal(order: Order) {" },
  { code: "  let sum = 0;", is: "old", at: 0.24 },
  { code: "  for (const item of order.items) sum += item.price;", is: "old", at: 0.24 },
  { code: "  return sum + taxFor(sum, order.country);", is: "old", at: 0.24 },
  { code: "  const items = order.items.reduce(addPrice, 0);", is: "new", at: 0.28 },
  { code: "  const shipping = shippingFor(items, order.country);", is: "new", at: 0.34 },
  { code: "  const tax = taxFor(items + shipping, order.country);", is: "new", at: 0.4 },
  { code: "  return { items, shipping, tax, total: items + shipping + tax };", is: "new", at: 0.46 },
  { code: "}" },
  { code: "" },
  { code: "function addPrice(sum: number, item: Item) {" },
  { code: "  return sum + item.price * item.count;" },
  { code: "}" },
];
const TREE = [
  ["src", 0, "dir"], ["checkout", 1, "dir"], ["Checkout.tsx", 2, "m"], ["shipping.ts", 2, "a"], ["tax.ts", 2, ""], ["total.ts", 2, "m", true],
  ["menu", 1, "shut"], ["search", 1, "shut"], ["docs", 0, "shut"], ["package.json", 0, ""],
] as const;

export function EditorScene({ t }: SceneProps) {
  const [kept, setKept] = useState(false);
  const done = kept || t > 0.74;
  let number = 0;
  return (
    <div className="editor">
      <aside className="side">
        <div className="side-head"><Text size="meta" tone="muted">harbor-shop</Text></div>
        {TREE.map(([name, depth, kind, on]) => (
          <div key={name} className="file-row" data-on={on || undefined} style={{ paddingInlineStart: 10 + depth * 16 }}>
            {kind === "dir" ? <ChevronDown size={14} /> : kind === "shut" ? <ChevronRight size={14} /> : <i />}
            <span>{name}</span>
            {(kind === "m" || kind === "a") && <b data-kind={kind}>{kind === "m" ? "M" : "A"}</b>}
          </div>
        ))}
      </aside>
      <div className="code-area">
        <div className="code-tabs"><span data-on>total.ts {!done && <Circle size={8} fill="currentColor" />}</span><span>Checkout.tsx</span><span>shipping.ts</span></div>
        <div className="code-review" data-done={done || undefined}>
          {done ? (
            <p><Check size={16} /> 2 edits kept in total.ts</p>
          ) : (
            <EditorKeepUndoBar label="total.ts" count={2} current={t < 0.24 ? 1 : 2} onPrevious={() => undefined} onNext={() => undefined} onUndoAll={() => undefined} onKeepAll={() => setKept(true)} />
          )}
        </div>
        <pre className="code" data-kept={done || undefined}>
          {CODE.map((line, i) => {
            const landed = t >= (line.at ?? 0);
            if (line.is === "new" && !landed) return null;
            const gone = line.is === "old" && done;
            if (!gone) number += 1;
            return (
              <span key={i} className="line" data-is={landed && !done ? line.is : undefined} data-gone={gone || undefined}>
                <em>{number}</em>
                <code>{paint(line.code)}</code>
              </span>
            );
          })}
        </pre>
        <div className="term">
          <p><SquareTerminal size={15} /> Terminal</p>
          <pre>
            <span>$ npm test -- checkout</span>
            {t > 0.55 && <span><b>✓</b> adds up items, shipping and tax</span>}
            {t > 0.62 && <span><b>✓</b> charges no shipping on large orders</span>}
            {t > 0.68 && <span>42 passed in 1.8 s</span>}
          </pre>
        </div>
      </div>
      <aside className="chat-side">
        <header><Mark of="engine:claude" size={17} /><b>New checkout page</b></header>
        <p className="ask">The total should include shipping. Show each part separately.</p>
        <ToolList label="What Claude Code did">
          <li><ToolRow name="Read" target="shipping.ts" state="done" /></li>
          {t > 0.12 && <li><ToolRow name="Edited" target="total.ts" state={t < 0.5 ? "running" : "done"} meta={<ToolLines added={5} removed={3} />} /></li>}
          {t > 0.55 && <li><ToolRow name="Ran" target="npm test" state={t < 0.68 ? "running" : "done"} /></li>}
        </ToolList>
        {t > 0.7 && <p className="say">The total now returns items, shipping and tax, so the page can list them.</p>}
        <footer><GitBranch size={14} /> checkout</footer>
      </aside>
    </div>
  );
}

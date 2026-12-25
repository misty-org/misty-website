import { Button, CodeDiff, EditorInlineEditBox, EditorKeepUndoBar, NavRow, NavRowLabel, StateMark, ToolLines, ToolPath, ToolRow, type CodeDiffLine } from "@misty/ui";
import { FileCode, FileText, Folder, FolderOpen } from "lucide-react";
import { Live } from "../Bento";
import { useTicks } from "../use_live";

const none = () => {};
const CODE: [CodeDiffLine["kind"], string][] = [
  ["context", "export function Checkout({ cart }: Props) {"],
  ["context", "  const total = sum(cart.items);"],
  ["add", "  const days = shippingDays(cart.address);"],
  ["context", ""],
  ["context", "  return ("],
  ["context", "    <form onSubmit={placeOrder}>"],
  ["context", "      <Address value={cart.address} />"],
  ["del", "      <p>Shipping takes a while.</p>"],
  ["add", "      <p>Arrives in {days} days.</p>"],
  ["add", "      {days > 5 && <FasterShipping />}"],
  ["context", "      <Total amount={total} />"],
  ["context", "      <button>Place order</button>"],
  ["context", "    </form>"],
  ["context", "  );"],
  ["context", "}"],
];
const FILES = [["shop", FolderOpen, 0], ["Cart.tsx", FileCode, 1], ["Checkout.tsx", FileCode, 1], ["shipping.ts", FileCode, 1], ["styles", Folder, 0], ["tests", Folder, 0], ["README.md", FileText, 0]] as const;

/** An agent writes a change line by line, and a person keeps it. */
export function EditorLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(650, 5);
  const step = tick % 14, kept = step > 9;
  let edits = 0, before = 0, after = 0;
  const lines: CodeDiffLine[] = [];
  for (const [kind, text] of CODE) {
    if (kind !== "context") edits += 1;
    const written = edits <= step;
    if (kind === "add" && !written) continue;
    if (kind === "del" && kept) { before += 1; continue; }
    if (kind !== "add") before += 1;
    if (kind !== "del") after += 1;
    lines.push({ kind: kept || !written ? "context" : kind, text, oldNumber: kind === "add" ? undefined : before, newNumber: kind === "del" && written ? undefined : after });
  }
  return (
    <Live says="An agent’s change in Editor, written line by line beside the project’s files. The bar above it has Undo all and Keep all.">
      <div ref={ref} className="live-code">
        <nav>
          {FILES.map(([name, Icon, depth]) => (
            <NavRow key={name} still current={name === "Checkout.tsx"} className="gap-2" style={{ paddingLeft: `${0.5 + depth}rem` }}>
              <Icon aria-hidden /><NavRowLabel bright={name === "Checkout.tsx"} className="flex-1">{name}</NavRowLabel>
            </NavRow>
          ))}
        </nav>
        <div className="live-editor" data-kept={kept}>
          <EditorKeepUndoBar label="Checkout.tsx" count={kept ? 0 : 2} summary={kept ? "All kept" : undefined} onUndoAll={none} onKeepAll={none} />
          <CodeDiff label="Checkout.tsx" lines={lines} />
        </div>
      </div>
    </Live>
  );
}

const WISHES = ["Offer faster shipping", "Say it in Spanish too", "Make the button bigger"];

/** A person types what they want changed on the lines they picked. */
export function InlineEditLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(90, 21);
  const at = tick % 50, wish = WISHES[Math.floor(tick / 50) % WISHES.length];
  return (
    <Live says="Asking for a change on two lines of code, right where they are.">
      <div ref={ref} className="live-pad">
        <EditorInlineEditBox value={wish.slice(0, at)} onChange={none} selectionLabel="Lines 8–9" sourceLabel="Claude Code" busy={at > 34} onCancel={none} onSubmit={none} />
      </div>
    </Live>
  );
}

const CHANGED = [["shop/Checkout.tsx", 3, 1], ["shop/shipping.ts", 18, 0], ["tests/checkout.test.ts", 12, 2]] as const;

/** The files an agent changed. Each is looked at in turn, then they're committed. */
export function ChangesLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1100, 3);
  const step = tick % 7, done = step > 4;
  return (
    <Live says="Three changed files with the lines added and removed in each. Every file is checked, then committed.">
      <div ref={ref} className="live-pad">
        {CHANGED.map(([path, added, removed], index) => (
          <div key={path} className="live-row">
            <StateMark kind={step > index ? "done" : "unread"} />
            <span className="min-w-0 flex-1"><ToolRow name="" target={<ToolPath path={path} />} /></span>
            <span className="text-meta"><ToolLines added={added} removed={removed} /></span>
          </div>
        ))}
        <Button variant={step > 2 ? "primary" : undefined} className="mt-1 w-full transition-colors duration-300">{done ? "Committed" : "Commit 3 files"}</Button>
      </div>
    </Live>
  );
}

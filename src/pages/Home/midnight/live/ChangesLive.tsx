import { Button, CodeDiff, Text, ToolLines, ToolPath, type CodeDiffLine } from "@misty-ui/desktop";
import { FileCode } from "lucide-react";
import { Live } from "../Bento";

const CHANGED = [["shop/Checkout.tsx", 3, 1], ["shop/shipping.ts", 18, 0], ["tests/checkout.test.ts", 12, 2]] as const;
const DIFF: CodeDiffLine[] = [
  { kind: "context", text: "export function Checkout({ cart }: Props) {", oldNumber: 1, newNumber: 1 },
  { kind: "context", text: "  const total = sum(cart.items);", oldNumber: 2, newNumber: 2 },
  { kind: "add", text: "  const days = shippingDays(cart.address);", newNumber: 3 },
  { kind: "context", text: "", oldNumber: 3, newNumber: 4 },
  { kind: "context", text: "  return (", oldNumber: 4, newNumber: 5 },
  { kind: "context", text: "    <form onSubmit={placeOrder}>", oldNumber: 5, newNumber: 6 },
  { kind: "context", text: "      <Address value={cart.address} />", oldNumber: 6, newNumber: 7 },
  { kind: "del", text: "      <p>Shipping takes a while.</p>", oldNumber: 7 },
  { kind: "add", text: "      <p>Arrives in {days} days.</p>", newNumber: 8 },
  { kind: "add", text: "      {days > 5 && <FasterShipping />}", newNumber: 9 },
  { kind: "context", text: "      <Total amount={total} />", oldNumber: 8, newNumber: 10 },
  { kind: "context", text: "      <button>Place order</button>", oldNumber: 9, newNumber: 11 },
  { kind: "context", text: "    </form>", oldNumber: 10, newNumber: 12 },
  { kind: "context", text: "  );", oldNumber: 11, newNumber: 13 },
  { kind: "context", text: "}", oldNumber: 12, newNumber: 14 },
];

/** What an agent changed in a project: the files, one file's diff, and a button to commit them. */
export function ChangesLive() {
  return (
    <Live says="Three files an agent changed, with the lines added and removed in each. The diff of the checkout page is open, and a button commits all three.">
      <div className="live-changes">
        <div>
          {CHANGED.map(([path, added, removed]) => (
            <span key={path} className="live-row">
              <FileCode aria-hidden /><Text size="control" className="min-w-0 flex-1"><ToolPath path={path} /></Text>
              <span className="text-meta"><ToolLines added={added} removed={removed} /></span>
            </span>
          ))}
          <Button variant="primary">Commit 3 files</Button>
        </div>
        <CodeDiff label="Checkout.tsx" lines={DIFF} />
      </div>
    </Live>
  );
}

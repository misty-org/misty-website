import type { CSSProperties } from "react";
import { LibraryTypeIcon, NavRow, NavRowLabel, Text, type LibraryVisualKind } from "@misty-ui/desktop";
import { Check } from "lucide-react";
import { Live } from "../Bento";
import { useGlide, useTicks } from "../useLive";
import { Face } from "./demo";

const FILES: [kind: LibraryVisualKind, name: string, type: string][] = [
  ["docs", "Launch plan", "Doc"], ["sheets", "Costs", "Sheet"], ["slides", "Shop tour", "Slides"], ["whiteboard", "Checkout flow", "Whiteboard"], ["page", "New packaging", "Canvas"],
];
/** Ana and Claude Code stay in the open doc. The others move between the rest. */
const OTHERS = ["Theo", "Codex", "Mara"];
const PLAN = [["Test the checkout", true], ["Take the new lamp photos", true], ["Tell everyone who asked", false]] as const;

/** Someone's text as they type it, with their name at the cursor. The rest keeps its room, so nothing jumps. */
function Writing({ who, color, text, shown }: { who: string; color: string; text: string; shown: number }) {
  return (
    <p className="live-writing" style={{ "--who": color } as CSSProperties}>
      {text.slice(0, Math.max(0, shown))}<i><b>{who}</b></i><span className="invisible">{text.slice(Math.max(0, shown))}</span>
    </p>
  );
}

const ANA = "Mugs ship first, lamps on Monday.";
const CLAUDE = "Friday’s orders arrive by Tuesday.";

/** A person and an agent writing in the same doc at once. */
function Doc() {
  const [ref, tick] = useTicks<HTMLDivElement>(70, 100);
  const at = tick % 190;
  return (
    <div ref={ref} className="live-doc">
      <h4>Launch plan</h4>
      <p>The new checkout goes live on Friday at 10:00.</p>
      <Writing who="Ana" color="#6b9bf5" text={ANA} shown={at - 8} />
      <ul>{PLAN.map(([what, done]) => <li key={what} data-done={done || at > 150}><i><Check aria-hidden /></i>{what}</li>)}</ul>
      <h5>Shipping</h5>
      <Writing who="Claude Code" color="#d97757" text={CLAUDE} shown={at - 30} />
    </div>
  );
}

/** The Library's files with people and agents moving between them, and one doc open. */
export function LibraryLive() {
  const [ref, tick] = useTicks<HTMLElement>(1600);
  useGlide(ref, tick);
  // One moves at a time, to the next file.
  const place = (person: number) => 1 + (person + Math.floor((tick + OTHERS.length - person) / OTHERS.length)) % (FILES.length - 1);
  return (
    <Live says="Harbor’s Library: a doc, a sheet, slides, a whiteboard and a canvas, with people and agents in them. In the open doc, Ana and Claude Code are both writing the launch plan.">
      <div className="live-split live-library">
        <nav ref={ref}>
          {FILES.map(([kind, name, type], file) => (
            <NavRow key={name} still current={file === 0} className="live-file">
              <LibraryTypeIcon kind={kind} />
              <span className="grid min-w-0 flex-1"><NavRowLabel bright>{name}</NavRowLabel><Text size="caption" tone="muted">{type}</Text></span>
              <span className="live-in">
                {file === 0 ? <><Face who="Ana" size="xs" /><Face who="Claude Code" size="xs" /></>
                  : OTHERS.map((who, person) => place(person) === file && <span key={who} data-glide={who}><Face who={who} size="xs" /></span>)}
              </span>
            </NavRow>
          ))}
        </nav>
        <Doc />
      </div>
    </Live>
  );
}

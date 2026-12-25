import { LibraryCreateShelf, type LibraryCreateKind } from "@misty/ui";
import { Live } from "../Bento";
import { useGlide, useTicks } from "../use_live";
import { Face } from "./demo";

const KINDS: [LibraryCreateKind, string][] = [["docs", "Docs"], ["sheets", "Sheets"], ["slides", "Slides"], ["whiteboard", "Whiteboard"], ["canvas", "Canvas"]];
const ITEMS = KINDS.map(([kind, label]) => ({ kind, label, onCreate: () => {} }));
const TEAM = ["Ana", "Claude Code", "Theo", "Mara", "Codex"];

/** The Library's five kinds of files, with people and agents moving between them. */
export function LibraryLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1100);
  useGlide(ref, tick);
  // One moves at a time, two files along.
  const place = (person: number) => (person + 2 * Math.floor((tick + 4 - person) / 5)) % 5;
  return (
    <Live className="live-library" says="The Library’s Docs, Sheets, Slides, Whiteboard and Canvas, with people and agents moving between them.">
      <div ref={ref}>
        <LibraryCreateShelf items={ITEMS} />
        <div className="live-team">
          {KINDS.map(([kind], file) => (
            <span key={kind}>
              {TEAM.map((who, person) => place(person) === file && <i key={who} data-glide={who}><Face who={who} /></i>)}
            </span>
          ))}
        </div>
      </div>
    </Live>
  );
}

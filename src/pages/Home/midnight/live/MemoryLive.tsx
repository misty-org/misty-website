import { Surface, Text, ToolList, ToolRow, TurnStatus } from "@misty-ui/desktop";
import { ArrowUp, FileText, Lock, Plus, Users } from "lucide-react";
import { Live } from "../Bento";
import { useTicks } from "../useLive";
import { Face } from "./demo";
import { Typed } from "./Typed";

/** Each note and who shared it. The ones without a name are private. */
const NOTES: [note: string, who?: string][] = [["Shipping", "Theo"], ["Returns", "Mara"], ["Brand voice", "Ana"], ["Lamp suppliers", "Ana"], ["My to-dos"], ["Ideas for spring"]];

/** A new teammate's agent finds the answer in a note someone else shared. Then they share one of their own. */
export function MemoryLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1500, 5);
  const step = tick % 9;
  return (
    <Live says="Harbor’s memory. Four notes are shared with the Space and two are private. A new teammate asks their agent about returns. It finds the note Mara shared and answers from it.">
      <div ref={ref} className="live-split live-memory">
        <div className="live-notes">
          <Text size="control" weight="medium" tone="muted">Memory</Text>
          {NOTES.map(([note, who], index) => {
            const found = step > 1 && step < 8 && note === "Returns", shared = who ?? (index === NOTES.length - 1 && step > 5 ? "you" : undefined);
            return (
              <Surface key={note} tone={found ? "active" : "card"} edge={found ? "bright" : "hairline"} radius="lg" className="live-note transition-colors duration-500">
                <FileText aria-hidden className="size-4 text-tone-blue" />
                <Text size="control" tone="bright" className="min-w-0 flex-1">{note}</Text>
                <Text key={shared ?? "private"} size="meta" tone="muted" className="live-shared">{shared ? <Users aria-hidden /> : <Lock aria-hidden />}{shared ? `Shared by ${shared}` : "Only you"}</Text>
              </Surface>
            );
          })}
        </div>
        <div className="live-talk">
          <div className="live-row"><Face who="Claude Code" size="xs" /><Text size="control" weight="semibold" tone="bright">Claude Code</Text></div>
          <Surface tone="active" radius="xl" className="live-ask"><Text size="control" tone="bright" wrap>How long do people have to return things?</Text></Surface>
          {step < 1 ? <TurnStatus phrase="Looking through Harbor’s notes" kind="search" /> : (
            <ToolList label="Steps">
              <li><ToolRow kind="search" name="Searched" target="Memory" /></li>
              {step > 1 && <li><ToolRow kind="read" name="Read" target="Returns" meta="Shared by Mara" /></li>}
            </ToolList>
          )}
          {step > 2 && <p className="live-answer"><Typed text="30 days, and Harbor pays for the label. Mara’s Returns note says so." /></p>}
          <Surface tone="card" edge="field" radius="xl" className="live-composer"><Plus aria-hidden className="size-4" /><span><Text tone="muted">Reply</Text></span><i><ArrowUp aria-hidden className="size-4" /></i></Surface>
        </div>
      </div>
    </Live>
  );
}

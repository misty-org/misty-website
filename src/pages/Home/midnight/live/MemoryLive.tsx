import { StateMark, Surface, Text } from "@misty/ui";
import { FileText } from "lucide-react";
import { Live } from "../Bento";
import { useTicks } from "../use_live";
import { Face } from "./demo";
import { Typed } from "./Typed";

const NOTES = [["Shipping", "Theo"], ["Returns", "Mara"], ["Brand voice", "Ana"]];

/** A new teammate's agent finds the answer in a note someone else shared. */
export function MemoryLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1500, 3);
  const step = tick % 7;
  return (
    <Live says="A new teammate asks their agent about returns. It finds the note Mara shared with Harbor and answers from it.">
      <div ref={ref} className="live-memory">
        <Surface tone="active" radius="xl" className="live-ask"><Text size="control" tone="bright" wrap>How long do people have to return things?</Text></Surface>
        <div className="live-notes">
          {NOTES.map(([note, who], index) => (
            <Surface key={note} tone={step > 1 && index === 1 ? "active" : "card"} edge={step > 1 && index === 1 ? "bright" : "hairline"} radius="lg"
              className="flex items-center gap-2.5 px-3 py-2 transition-colors duration-500" data-read={step === 1 || undefined}>
              <FileText aria-hidden className="size-4 text-tone-blue" />
              <Text size="control" tone="bright" className="min-w-0 flex-1">{note}</Text>
              <Text size="meta" tone="muted">{`Shared by ${who}`}</Text>
            </Surface>
          ))}
        </div>
        <div className="flex items-start gap-3">
          <Face who="Claude Code" />
          {step < 3 ? <span className="flex h-7 items-center gap-2"><StateMark kind="working" /><Text size="control" tone="muted">Looking through Harbor’s notes</Text></span>
            : <p className="live-answer"><Typed text="30 days, and Harbor pays for the label. Mara’s Returns note says so." /></p>}
        </div>
      </div>
    </Live>
  );
}

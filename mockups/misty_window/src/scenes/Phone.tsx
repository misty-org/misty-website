import { useState } from "react";
import { ChevronLeft, Laptop } from "lucide-react";
import { Button } from "@misty/ui/controls/Button";
import { ChoiceList } from "@misty/ui/controls/ChoiceList";
import { QuestionPanel } from "@misty/ui/patterns/QuestionPanel";
import { Mark } from "@misty/ui/icons/Mark";
import { ToolLines, ToolList, ToolRow } from "@misty/ui/patterns/ToolTimeline";

export function Phone({ t }: { t: number }) {
  const [sent, setSent] = useState(false);
  const [pick, setPick] = useState("friday");
  const done = sent || t > 0.8;
  return (
    <div className="phone">
      <div className="phone-screen" data-form-factor="touch">
        <div className="phone-status"><span>6:10</span><i /></div>
        <header><ChevronLeft size={22} /><div><b>New checkout page</b><small><Laptop size={13} /> MacBook Pro</small></div><Mark of="engine:claude" size={22} /></header>
        <div className="phone-body">
          <p className="ask">Get the new checkout ready to go live</p>
          <ToolList label="What Claude Code did">
            <li><ToolRow name="Edited" target="Checkout.tsx" meta={<ToolLines added={84} removed={31} />} state="done" /></li>
            <li><ToolRow name="Ran" target="npm test" state="done" /></li>
          </ToolList>
          {!done ? (
            <QuestionPanel label="Question from the agent" title="When should it go live?" actions={<Button variant="primary" onClick={() => setSent(true)}>Answer</Button>}>
              <ChoiceList label="When" selected={[pick]} onSelect={setPick} options={[{ value: "today", label: "Today" }, { value: "friday", label: "Friday morning" }]} />
            </QuestionPanel>
          ) : (
            <>
              <p className="ask ask-mine">{pick === "today" ? "Today" : "Friday morning"}</p>
              <p className="say">Got it. I'll put the date in the launch notes.</p>
              <ToolList label="Next steps"><li><ToolRow name="Editing" target="launch_notes.md" state="running" /></li></ToolList>
            </>
          )}
        </div>
        <i className="phone-bar" />
      </div>
    </div>
  );
}

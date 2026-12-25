import { Button, CalendarWeekGrid, Surface, Text, type CalendarMutedEvent, type CalendarWorkSession } from "@misty/ui";
import { Live } from "../Bento";
import { useTicks } from "../use_live";
import { Bot } from "./demo";

const EVENTS: CalendarMutedEvent[] = [
  { id: "1", title: "Team call", day: "2026-12-14", startMinute: 600, endMinute: 660 },
  { id: "2", title: "Lunch", day: "2026-12-16", startMinute: 720, endMinute: 780 },
  { id: "3", title: "Dentist", day: "2026-12-17", startMinute: 540, endMinute: 630 },
];
/** In the order they appear. */
const SESSIONS: CalendarWorkSession[] = [
  { id: "a", title: "Email", day: "2026-12-14", startMinute: 540, endMinute: 600, actor: "bot", botName: "Scout", botVariant: "teal-squircle" },
  { id: "b", title: "Write email", day: "2026-12-15", startMinute: 600, endMinute: 720, actor: "owner" },
  { id: "c", title: "Prices", day: "2026-12-15", startMinute: 780, endMinute: 870, actor: "bot", botName: "Penny", botVariant: "pink-gumdrop" },
  { id: "d", title: "Photos", day: "2026-12-16", startMinute: 840, endMinute: 960, actor: "owner" },
  { id: "e", title: "Testing", day: "2026-12-17", startMinute: 720, endMinute: 840, actor: "bot", botName: "Patch", botVariant: "blue-pillow" },
  { id: "f", title: "Go live", day: "2026-12-18", startMinute: 600, endMinute: 720, actor: "owner" },
];

/** A week filling up around what's already planned. */
export function WeekLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(900, SESSIONS.length + 1);
  const step = tick % (SESSIONS.length + 6);
  const sessions = SESSIONS.slice(0, step + 1).map((session, index) => ({ ...session, completed: index < step - SESSIONS.length }));
  return (
    <Live says="A week in Calendar. Work for Ana and her Bots fills in around a team call, lunch and the dentist, up to the launch on Friday.">
      <div ref={ref} className="live-week">
        <CalendarWeekGrid
          weekStart="2026-12-14" today="2026-12-15" events={EVENTS} sessions={sessions} startHour={9} endHour={17}
          usableHours={{ startHour: 9, endHour: 17 }} dueItems={[{ id: "due", title: "Launch", dueDay: "2026-12-18" }]}
        />
      </div>
    </Live>
  );
}

const PLANS = [["Penny", "Move the price check to Thursday?"], ["Scout", "Answer email an hour earlier?"], ["Patch", "Test the checkout before launch?"]] as const;

/** A Bot suggests a change to the week, and a person accepts it. */
export function SuggestLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1300, 1);
  const step = tick % 4, [name, plan] = PLANS[Math.floor(tick / 4) % PLANS.length];
  return (
    <Live says="The Bot Penny suggests moving the price check to Thursday, with Decline and Accept under it.">
      <div ref={ref} className="live-pad">
        <Surface key={name} tone="card" edge="hairline" radius="xl" className="live-arrive grid gap-3 p-3.5">
          <span className="live-row"><Bot name={name} state={step < 3 ? "needs_you" : "working"} size={30} /><Text size="control" weight="medium" tone="bright">{name}</Text></span>
          <Text size="control" tone="bright" wrap>{plan}</Text>
          <span className="flex justify-end gap-2"><Button size="sm" variant="quiet">Decline</Button><Button size="sm" variant="primary">{step < 3 ? "Accept" : "Added"}</Button></span>
        </Surface>
      </div>
    </Live>
  );
}

const MOVED = [["Scout", "Moved email"], ["Patch", "Added a test"]] as const;

/** The latest changes Bots made, one of which is undone. */
export function UndoLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1500);
  const step = tick % 5;
  return (
    <Live says="Two changes Bots made to the calendar, each with an Undo button.">
      <div ref={ref} className="live-pad live-undo">
        {MOVED.map(([name, change], index) => {
          const undone = !index && step > 2;
          return (
            <div key={name} className="live-row">
              <Bot name={name} size={22} />
              <Text size="control" tone={undone ? "muted" : "bright"} className={undone ? "flex-1 line-through" : "flex-1"}>{change}</Text>
              <Button size="sm">{undone ? "Undone" : "Undo"}</Button>
            </div>
          );
        })}
      </div>
    </Live>
  );
}

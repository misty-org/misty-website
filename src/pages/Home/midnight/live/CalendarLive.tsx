import { CalendarWeekGrid, type CalendarMutedEvent, type CalendarWorkSession } from "@misty-ui/desktop";
import { Live } from "../Bento";
import { useTicks } from "../useLive";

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

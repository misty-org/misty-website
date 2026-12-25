import type { CSSProperties } from "react";
import { Button, StateMark, Surface, Text } from "@misty/ui";
import { Live } from "../Bento";
import { useTicks } from "../use_live";
import { Bot } from "./demo";
import { Typed } from "./Typed";

/** The day shown, in minutes from midnight. */
const FROM = 360, TO = 1080, STEP = 15;
const at = (minute: number) => `${((minute - FROM) / (TO - FROM)) * 100}%`;
const JOBS = [
  { name: "Penny", job: "Checks prices", when: "Mornings at 7:00", runs: [420], result: () => "2 prices went up" },
  { name: "Scout", job: "Answers email", when: "Weekdays at 9:00", runs: [540], result: () => "6 emails answered" },
  { name: "Patch", job: "Tests the checkout", when: "Every 30 minutes", runs: Array.from({ length: 24 }, (_, index) => FROM + index * 30), result: (done: number) => `Passed ${done} times` },
] as const;

/** A day of three Bots. Each walks along its own line and does its job when the time comes. */
export function BotsDayLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(500, 26);
  const steps = (TO - FROM) / STEP, day = Math.floor(tick / (steps + 4)), now = Math.min(TO, FROM + (tick % (steps + 4)) * STEP);
  return (
    <Live says="A day of three Bots, from 6 in the morning to 6 in the evening. Penny checks prices at 7:00, Scout answers email at 9:00 and Patch tests the checkout every 30 minutes.">
      <div ref={ref} className="live-day" key={day}>
        {JOBS.map(({ name, job, when, runs, result }) => {
          const done = runs.filter(run => run <= now).length, busy = runs.some(run => now >= run && now < run + (runs.length > 1 ? STEP : 60));
          return (
            <div key={name} className="live-job">
              <span className="grid"><Text size="body" weight="semibold" tone="bright">{name}</Text><Text size="control" tone="bright">{job}</Text><Text size="meta" tone="muted">{when}</Text></span>
              <div className="live-line" style={{ "--now": at(now) } as CSSProperties}>
                {runs.map(run => <i key={run} data-done={run <= now} style={{ left: at(run) }} />)}
                <span><Bot name={name} state={busy ? "working" : "idle"} size={38} /></span>
              </div>
              <span className="live-result" data-on={done > 0}><StateMark kind={busy ? "working" : "done"} /><Text size="control" tone="bright">{busy ? "Working" : result(done)}</Text></span>
            </div>
          );
        })}
        <div className="live-hours"><span /><div>{[6, 9, 12, 15, 18].map(hour => <Text key={hour} size="caption" tone="muted" className="tabular-nums">{`${hour}:00`}</Text>)}</div><span /></div>
      </div>
    </Live>
  );
}

const DRAFTS = [["Scout", "Your lamp ships on Friday. Sorry for the wait!"], ["Penny", "The blue mug costs $2 more this week."]] as const;

/** A Bot's words wait for its owner before anyone else sees them. */
export function ApproveLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1200, 3);
  const step = tick % 6, [name, draft] = DRAFTS[Math.floor(tick / 6) % DRAFTS.length], sent = step > 3;
  return (
    <Live says="The Bot Scout has written a reply. It waits for its owner to choose Discard or Post.">
      <div ref={ref} className="live-pad">
        <Surface key={name} tone="card" edge="hairline" radius="xl" className="live-arrive grid gap-2.5 p-3.5">
          <span className="live-row"><Bot name={name} state={sent ? "idle" : "needs_you"} size={24} /><Text size="control" weight="medium" tone="bright" className="flex-1">{name}</Text><StateMark kind={sent ? "done" : "waiting"} /></span>
          <Text size="control" tone="bright" wrap><Typed text={draft} /></Text>
          <span className="flex justify-end gap-2"><Button size="sm" variant="quiet">Discard</Button><Button size="sm" variant="primary">{sent ? "Posted" : "Post"}</Button></span>
        </Surface>
      </div>
    </Live>
  );
}

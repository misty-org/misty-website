import type { CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUp, ChevronLeft, Ellipsis, Plus, Search } from "lucide-react";
import {
  Button, ChannelMessage, ChannelMessageText, NavRow, NavRowLabel, StateMark, Surface, Text, ToolLines, ToolList, ToolPath, ToolRow,
  TooltipProvider, TurnStatus, Walkers, type StateMarkKind,
} from "@misty/ui";
import "@/site.css";
import "@/pages/Home/midnight/midnight.css";
import "@/pages/Home/midnight/bento.css";
import "@/pages/Home/midnight/live.css";
import "@/pages/Home/midnight/work.css";
import { Bot, Face } from "@/pages/Home/midnight/live/demo";
import { Typed } from "@/pages/Home/midnight/live/Typed";
import { useGlide, useTicks } from "@/pages/Home/midnight/use_live";
import { Valley } from "@/pages/Home/midnight/Valley";
import "./mockup.css";

/** One story on one clock: Codex asks at ASK, Ana answers on her phone at TAP, and it finishes at END. */
const ASK = 3, TAP = 7, END = 11, LOOP = 19;
type Place = "Needs you" | "Working" | "Done";
const JOBS: { who: string; what: string; at: (step: number) => Place }[] = [
  { who: "Claude Code", what: "Free shipping bug", at: step => (step < 14 ? "Working" : "Done") },
  { who: "Codex", what: "Speed up search", at: step => (step < ASK ? "Working" : step < TAP + 1 ? "Needs you" : step < END ? "Working" : "Done") },
  { who: "Antigravity", what: "Shrink 40 photos", at: step => (step < 9 ? "Working" : "Done") },
  { who: "Grok", what: "Find broken links", at: () => "Working" },
  { who: "Claude Code", what: "Add gift cards", at: () => "Working" },
  { who: "Codex", what: "Shorter signup form", at: step => (step < 5 ? "Working" : "Done") },
];
const PLACES: [Place, StateMarkKind][] = [["Needs you", "waiting"], ["Working", "working"], ["Done", "done"]];
const STEPS = [
  { kind: "read", name: "Read", target: <ToolPath path="src/checkout/checkout.ts" />, doing: "Reading checkout.ts" },
  { kind: "search", name: "Searched", target: "FREE_SHIPPING_FROM", doing: "Searching the shop" },
  { kind: "edit", name: "Edited", target: <ToolPath path="src/checkout/checkout.ts" />, meta: <ToolLines added={1} removed={1} />, doing: "Editing checkout.ts" },
  { kind: "edit", name: "Edited", target: <ToolPath path="tests/shipping.test.ts" />, meta: <ToolLines added={6} />, doing: "Writing a test" },
  { kind: "command", name: "Ran", target: "npm test", meta: "24 passed", doing: "Running npm test" },
] as const;

function Mac({ step }: { step: number }) {
  const [ref] = useTicks<HTMLDivElement>(1e6);
  const shown = Math.min(STEPS.length, Math.max(1, Math.floor(step / 2.6)));
  useGlide(ref, step);
  const time = { dateTime: "2026-12-24T14:31:00Z" };
  return (
    <div ref={ref} inert className="mock-mac">
      <div className="mock-bar"><i /><i /><i /><Walkers ids={["engine:claude", "engine:codex", "bot:teal-squircle", "engine:agy", "engine:grok", "bot:pink-gumdrop"]} className="mock-walkers" /></div>
      <nav>
        <Text size="meta" tone="muted" className="mock-project">storefront</Text>
        {PLACES.map(([place, mark]) => {
          const jobs = JOBS.filter(job => job.at(step) === place);
          return jobs.length > 0 && (
            <div key={place} className="mock-group">
              <div data-glide={place} className="mock-heading" data-place={place}>{place} <span>{jobs.length}</span></div>
              {jobs.map(({ who, what }) => (
                <div key={what} data-glide={what}>
                  <NavRow still current={what === "Free shipping bug"} className="gap-2.5" data-asks={place === "Needs you"}>
                    <Face who={who} size="xs" /><NavRowLabel bright className="flex-1">{what}</NavRowLabel><StateMark kind={mark} />
                  </NavRow>
                </div>
              ))}
            </div>
          );
        })}
      </nav>
      <div className="mock-chat">
        <ChannelMessage name="Ana" avatar={<Face who="Ana" size="lg" />} time="2:31 PM" {...time}><ChannelMessageText>3 people paid for shipping on orders over $50. Can you fix it?</ChannelMessageText></ChannelMessage>
        <ChannelMessage name="Claude Code" avatar={<Face who="Claude Code" size="lg" />} time="2:31 PM" {...time}>
          <ChannelMessageText>Found it. Checkout and the cart count discounts differently.</ChannelMessageText>
          <div className="mock-steps">
            <ToolList label="Steps">{STEPS.slice(0, shown).map(({ doing, ...row }) => <li key={doing} className="mock-in"><ToolRow {...row} /></li>)}</ToolList>
          </div>
          {step < 14 ? <TurnStatus phrase={STEPS[Math.min(shown, 4)].doing} kind={STEPS[Math.min(shown, 4)].kind} />
            : <ChannelMessageText><Typed text="Fixed, and all 24 tests pass." /></ChannelMessageText>}
        </ChannelMessage>
        <Surface tone="card" edge="field" radius="xl" className="live-composer"><span><Text tone="muted">Queue a follow-up for Claude Code…</Text></span><i><ArrowUp aria-hidden className="size-4" /></i></Surface>
      </div>
    </div>
  );
}

function Phone({ step }: { step: number }) {
  return (
    <div inert className="mock-phone">
      <div className="mock-screen">
        <div className="mock-status"><b>5:18</b><i /></div>
        <div className="mock-top"><ChevronLeft className="size-4" /><span><Text size="control" weight="semibold" tone="bright">Speed up search</Text><Text size="caption" tone="muted">storefront · Ana’s MacBook</Text></span><Ellipsis className="size-4" /></div>
        <div className="mock-thread">
          <Surface tone="active" radius="xl" className="live-ask"><Text size="control" tone="bright" wrap>Search feels slow. Can you make it faster?</Text></Surface>
          <Text size="control" tone="bright" wrap>I found the slow part and rewrote it.</Text>
          {step < ASK && <TurnStatus phrase="Editing search.ts" kind="edit" />}
          {step >= ASK && step <= TAP && (
            <Surface key="ask" tone="card" edge="field" radius="xl" className="mock-approve mock-in">
              <Text size="control" weight="semibold" tone="bright" wrap>Can I time it on all 4,000 products?</Text>
              <Text size="meta" tone="muted">npm run bench</Text>
              <div><span data-tap={step >= TAP - 1}><Button variant="primary">Allow once</Button></span><Button variant="quiet">Deny</Button></div>
            </Surface>
          )}
          {step >= END && <div className="mock-in"><ToolList label="Steps"><li><ToolRow kind="command" name="Ran" target="npm run bench" /></li></ToolList></div>}
          {step > TAP && step < END && <TurnStatus phrase="Timing the search" kind="command" />}
          {step >= END && <div className="mock-in"><Text size="control" tone="bright" wrap><Typed text="Done. Search is 9 times faster now." /></Text></div>}
        </div>
        <Surface tone="card" edge="field" radius="xl" className="live-composer"><Plus className="size-4" /><span><Text tone="muted">Reply</Text></span><i><ArrowUp aria-hidden className="size-4" /></i></Surface>
        <div className="mock-home" />
      </div>
    </div>
  );
}

const FROM = 360, TO = 1080, EVERY = 15;
const at = (minute: number) => `${((minute - FROM) / (TO - FROM)) * 100}%`;
const BOTS = [
  { name: "Penny", job: "Checks prices", when: "Every day at 7:00", runs: [420], result: () => "2 prices went up" },
  { name: "Scout", job: "Drafts support replies", when: "Weekdays at 9:00", runs: [540], result: () => "6 replies to check", review: true },
  { name: "Patch", job: "Tests the checkout", when: "Every 30 minutes", runs: Array.from({ length: 24 }, (_, i) => FROM + i * 30), result: (n: number) => `Passed ${n} times` },
] as const;

function BotsDay() {
  const [ref, tick] = useTicks<HTMLDivElement>(420, 26);
  const steps = (TO - FROM) / EVERY, now = Math.min(TO, FROM + (tick % (steps + 8)) * EVERY);
  return (
    <div ref={ref} inert className="mock-day" key={Math.floor(tick / (steps + 8))}>
      {BOTS.map(bot => {
        const done = bot.runs.filter(run => run <= now).length, busy = bot.runs.some(run => now >= run && now < run + (bot.runs.length > 1 ? EVERY : 60));
        return (
          <div key={bot.name} className="mock-job">
            <span className="grid"><Text size="control" weight="semibold" tone="bright">{bot.name}</Text><Text size="control" tone="bright">{bot.job}</Text><Text size="meta" tone="muted">{bot.when}</Text></span>
            <div className="mock-line" style={{ "--now": at(now) } as CSSProperties}>
              {bot.runs.map(run => <i key={run} data-done={run <= now} style={{ left: at(run) }} />)}
              <span><Bot name={bot.name} state={busy ? "working" : "idle"} size={34} /></span>
            </div>
            <span className="mock-result" data-on={done > 0}>
              <StateMark kind={busy ? "working" : "review" in bot ? "waiting" : "done"} /><Text size="control" tone="bright" className="flex-1">{busy ? "Working" : bot.result(done)}</Text>
              {"review" in bot && !busy && <Button variant="primary">Review</Button>}
            </span>
          </div>
        );
      })}
      <div className="mock-hours"><span /><div>{[6, 9, 12, 15, 18].map(hour => <Text key={hour} size="caption" tone="muted" className="tabular-nums">{`${hour}:00`}</Text>)}</div><span /></div>
    </div>
  );
}

const Caption = ({ name, line }: { name: string; line: string }) => <figcaption className="work-caption"><h3>{name}</h3><p>{line}</p></figcaption>;

function Mockup() {
  const [ref, tick] = useTicks<HTMLDivElement>(950, 5);
  const step = tick % LOOP;
  return (
    <div className="mist-home mock-page">
      <Valley>
        <section className="mist-section work-showcase">
          <div className="mist-container work-stack">
            <header className="tpl-head"><h2 className="bento-title">Put all your agents to work at once</h2></header>
            <div ref={ref} className="mock-row">
              <figure className="work-shot"><Mac step={step} /><Caption name="Workspaces" line="Run an agent on every task at the same time." /></figure>
              <figure className="work-shot"><Phone step={step} /><Caption name="On your phone" line="Answer your agents from anywhere." /></figure>
            </div>
            <figure className="work-shot"><BotsDay /><Caption name="Bots" line="Give a Bot a job and a time. It asks before it posts." /></figure>
          </div>
        </section>
      </Valley>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<TooltipProvider><Mockup /></TooltipProvider>);

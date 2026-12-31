import { useEffect, useRef, useState } from "react";
import { ArrowUp, BatteryFull, Laptop, Plus, Wifi } from "lucide-react";
import { Button, NavRow, NavRowLabel, StateMark, Surface, Text, ToolLines, ToolList, ToolPath, ToolRow, TurnStatus, Walkers, type StateMarkKind } from "@misty-ui/desktop";
import { Face } from "../live/demo";
import { useGlide } from "../useLive";
import { Recording } from "../Recording";
import { DEVICE_SHOTS, type Device } from "./recordings";

const DEVICES: readonly Device[] = ["computer", "phone", "tablet"];
const LINES = ["Run several agents at once on your computer.", "Approve commands and reply from your phone.", "Check every agent’s progress on your tablet."];
/** Where in the scroll (0 to 1) the frame changes shape. It holds still in between. */
const TO_PHONE = [0.12, 0.4], TO_PAD = [0.62, 0.9];
/** Where the job moves on: it asks, gets its answer, and finishes. */
const STORY = [0.3, 0.5, 0.56, 0.76];
enum Job { Working, Asking, Answered, Running, Done }

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => value * value * (3 - 2 * value);
const between = (at: number, [from, to]: number[]) => ease(clamp((at - from) / (to - from)));

type Place = "Needs you" | "Working" | "Idle";
const PLACES: [Place, StateMarkKind][] = [["Needs you", "waiting"], ["Working", "working"], ["Idle", "done"]];
const OPEN = "Read the reviews";
const place = (what: string, job: Job): Place => {
  if (what === OPEN) return job === Job.Asking || job === Job.Answered ? "Needs you" : job === Job.Done ? "Idle" : "Working";
  if (what === "Shorter signup form") return job >= Job.Asking ? "Idle" : "Working";
  if (what === "Shrink 40 photos") return job >= Job.Running ? "Idle" : "Working";
  return "Working";
};
const AGENTS = [["Grok", OPEN], ["Codex", "Add a SNOW20 code"], ["Claude Code", "Compare the prices"], ["Codex", "Shrink 40 photos"], ["Claude Code", "Shorter signup form"]];

function Sidebar({ job }: { job: Job }) {
  const ref = useRef<HTMLElement>(null);
  useGlide(ref, job);
  return (
    <nav ref={ref}>
      {PLACES.map(([name, mark]) => {
        const rows = AGENTS.filter(([, what]) => place(what, job) === name);
        return rows.length > 0 && (
          <div key={name} className="dev-group">
            <div data-glide={name} className="dev-heading" data-place={name}>{name} <span>{rows.length}</span></div>
            {rows.map(([who, what]) => (
              <div key={what} data-glide={what}>
                <NavRow still current={what === OPEN} className="gap-2.5"><Face who={who} size="xs" /><NavRowLabel bright className="flex-1">{what}</NavRowLabel><StateMark kind={mark} /></NavRow>
              </div>
            ))}
          </div>
        );
      })}
    </nav>
  );
}

function Chat({ job }: { job: Job }) {
  return (
    <div className="dev-chat">
      <div className="dev-title"><Face who="Grok" size="xs" /><Text size="control" weight="semibold" tone="bright" className="flex-1">{OPEN}</Text><span className="dev-where"><Laptop aria-hidden />Laptop</span></div>
      <div className="dev-thread">
        <Surface tone="active" radius="xl" className="live-ask"><Text size="control" tone="bright" wrap>What do customers ask for most?</Text></Surface>
        <Text size="control" tone="bright" wrap>The same requests keep coming up. I’ll count them.</Text>
        <ToolList label="Steps">
          <li><ToolRow kind="read" name="Read" target={<ToolPath path="reviews.json" />} /></li>
          <li><ToolRow kind="read" name="Read" target={<ToolPath path="questions.json" />} /></li>
          {job === Job.Done && <li className="dev-in"><ToolRow kind="edit" name="Wrote" target={<ToolPath path="customers.md" />} meta={<ToolLines added={27} removed={0} />} /></li>}
        </ToolList>
        {job === Job.Working && <TurnStatus phrase="Reading 30 reviews" kind="read" />}
        {(job === Job.Asking || job === Job.Answered) && (
          <Surface tone="card" edge="field" radius="xl" className="dev-approve dev-in">
            <Text size="control" weight="semibold" tone="bright" wrap>Can I run a script that counts them?</Text>
            <Text size="meta" tone="muted">python3 count.py</Text>
            <div><span data-tap={job === Job.Answered}><Button variant="primary">Allow once</Button></span><Button variant="quiet">Deny</Button></div>
          </Surface>
        )}
        {job === Job.Running && <div className="dev-in"><TurnStatus phrase="Counting the requests" kind="command" /></div>}
        {job === Job.Done && <div className="dev-in"><Text size="control" tone="bright" wrap>Done. Customers want safer packing, faster shipping and a bigger handle.</Text></div>}
      </div>
      <Surface tone="card" edge="field" radius="xl" className="live-composer"><Plus aria-hidden className="size-4" /><span><Text tone="muted">Reply</Text></span><i><ArrowUp aria-hidden className="size-4" /></i></Surface>
    </div>
  );
}

/** One window that turns from a computer into a phone and then a tablet as the page scrolls, with the same job open in it. */
export function DeviceScroll() {
  const track = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), frame = useRef<HTMLDivElement>(null);
  const [job, setJob] = useState(Job.Working);
  const [device, setDevice] = useState(0);

  useEffect(() => {
    const root = track.current!, box = stage.current!, shape = frame.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)"), narrow = matchMedia("(max-width: 880px)");
    let queued = 0;
    const paint = () => {
      queued = 0;
      const rect = root.getBoundingClientRect();
      const at = clamp(-rect.top / Math.max(1, rect.height - innerHeight));
      let phone = between(at, TO_PHONE), pad = between(at, TO_PAD);
      if (still.matches) [phone, pad] = [Math.round(phone), Math.round(pad)];
      // A computer's window can't be read on a phone, so there the frame stays a phone and only the job moves on.
      if (narrow.matches) [phone, pad] = [1, 0];
      // In a short window the whole device shrinks, so nothing in it gets cut off.
      const zoom = Math.min(1, box.clientHeight / 570);
      const width = box.clientWidth / zoom, height = Math.min(box.clientHeight / zoom, 640);
      shape.style.zoom = String(zoom);
      const mix = (computer: number, small: number, tablet: number) => { const a = computer + (small - computer) * phone; return a + (tablet - a) * pad; };
      const set = (name: string, value: number, unit = "px") => shape.style.setProperty(name, value.toFixed(3) + unit);
      set("--w", mix(width, Math.min(width, Math.max(272, height * 0.485)), Math.min(width, height * 1.36)));
      set("--h", mix(Math.min(height, 600), height, height));
      set("--bezel", mix(0, 9, 13));
      set("--corner", mix(14, 38, 20));
      set("--side", mix(272, 0, 248));
      set("--computer", 1 - phone, ""); set("--phone", phone * (1 - pad), ""); set("--tablet", pad, "");
      setDevice(pad > 0.5 ? 2 : phone > 0.5 ? 1 : 0);
      setJob(STORY.filter(mark => at >= mark).length);
    };
    const schedule = () => { if (!queued) queued = requestAnimationFrame(paint); };
    const resize = new ResizeObserver(schedule);
    resize.observe(box);
    addEventListener("scroll", schedule, { passive: true });
    paint();
    return () => { cancelAnimationFrame(queued); resize.disconnect(); removeEventListener("scroll", schedule); };
  }, []);

  return (
    <section ref={track} id="work" className="dev-track" aria-labelledby="work-title" data-mist-scene>
      <div className="dev-view">
        <div className="mist-container dev-layout">
          <header>
            <h2 id="work-title" className="bento-title">Control multiple agents on all your devices</h2>
            <div className="dev-lines">{LINES.map((line, index) => <p key={line} data-on={index === device} data-past={index < device}>{line}</p>)}</div>
          </header>
          <div ref={stage} className="dev-stage" role="img" aria-label="Misty on a computer, then on a phone, then on a tablet, with the same agents working on all three.">
            <div ref={frame} inert aria-hidden="true" className="dev-frame">
              <div className="dev-screen">
                <div className="dev-bar">
                  <div className="dev-computer"><i /><i /><i /><Walkers ids={["engine:claude", "engine:codex", "bot:teal-squircle", "engine:grok"]} className="dev-walkers" /></div>
                  <div className="dev-phone"><b>5:18</b><i /><BatteryFull aria-hidden /></div>
                  <div className="dev-tablet"><b>5:20</b><span /><Wifi aria-hidden /><BatteryFull aria-hidden /></div>
                </div>
                <div className="dev-body"><div className="dev-side"><Sidebar job={job} /></div><Chat job={job} /></div>
                {/* A device's recording, once there is one, covers what is drawn above. */}
                {DEVICES.map(name => {
                  const shot = DEVICE_SHOTS[name];
                  return shot && <div key={name} className="dev-shot" style={{ opacity: `var(--${name})` }}><Recording {...shot} alt="" /></div>;
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

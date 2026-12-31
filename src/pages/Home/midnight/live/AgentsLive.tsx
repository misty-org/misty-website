import { ArrowUp, HardDrive, Laptop, Server } from "lucide-react";
import { NavRow, NavRowLabel, StateMark, Surface, Text, ToolLines, ToolList, ToolPath, ToolRow, TurnStatus, type StateMarkKind } from "@misty-ui/desktop";
import { Live } from "../Bento";
import { useGlide, useTicks } from "../useLive";
import { Face } from "./demo";
import { Typed } from "./Typed";

/** Each workspace, who works in it, and the step it finishes at. */
const WORKSPACES: [name: string, who: string, done: number][] = [
  ["Shipping times", "Claude Code", 8], ["Phone menu", "Codex", 4], ["Smaller photos", "Antigravity", 10], ["Broken links", "Grok", 6], ["Gift cards", "Codex", 12], ["Returns page", "Claude Code", 2],
];
const STEPS = [
  { kind: "read", name: "Read", target: <ToolPath path="shop/Checkout.tsx" />, doing: "Reading Checkout.tsx" },
  { kind: "search", name: "Searched for", target: "delivery days", doing: "Searching for delivery days" },
  { kind: "edit", name: "Edited", target: <ToolPath path="shop/Checkout.tsx" />, meta: <ToolLines added={3} removed={1} />, doing: "Editing Checkout.tsx" },
  { kind: "command", name: "Ran", target: "npm test", meta: "24 passed", doing: "Running npm test" },
] as const;

/** Six workspaces with an agent in each. One of them is open, and its agent works through a change. */
export function WorkspacesLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1100, 9);
  const step = tick % 14, shown = Math.max(0, Math.min(STEPS.length, step - 2));
  useGlide(ref, `${shown}-${step > 6}`);
  return (
    <Live says="Six workspaces, each with its own agent. In the open one, Claude Code reads the checkout page, changes it, runs the tests and says that shipping times now show.">
      <div ref={ref} className="live-work">
        <nav>
          {WORKSPACES.map(([name, who, done], index) => {
            const mark: StateMarkKind = step >= done ? "done" : index === 3 && step > 3 ? "waiting" : "working";
            return (
              <NavRow key={name} still current={!index} className="gap-2.5">
                <Face who={who} size="xs" /><NavRowLabel bright={!index} className="flex-1">{name}</NavRowLabel><StateMark kind={mark} />
              </NavRow>
            );
          })}
        </nav>
        <div className="live-turn">
          <Surface data-glide="first" tone="active" radius="xl" className="live-ask"><Text size="control" tone="bright" wrap>Why do people leave at checkout?</Text></Surface>
          <div data-glide="reason"><Text size="control" tone="bright" wrap>Most leave at delivery. The page only says “Shipping takes a while”, so nobody knows when their order will come.</Text></div>
          <Surface data-glide="ask" tone="active" radius="xl" className="live-ask"><Text size="control" tone="bright" wrap>Show people when their order will arrive</Text></Surface>
          <div data-glide="plan"><Text size="control" tone="bright" wrap>I’ll work out the days from the address, then show them at checkout.</Text></div>
          {shown > 0 && (
            <div data-glide="steps">
              <ToolList label="Steps">
                {STEPS.slice(0, shown).map(({ doing, ...row }) => <li key={doing} className="live-arrive"><ToolRow {...row} /></li>)}
              </ToolList>
            </div>
          )}
          {step > 1 && step < 7 && <div data-glide="status"><TurnStatus phrase={STEPS[Math.min(step - 2, 3)].doing} kind={STEPS[Math.min(step - 2, 3)].kind} /></div>}
          {step > 6 && <div data-glide="answer"><Text size="control" tone="bright" wrap><Typed text="Checkout now says “Arrives in 2 days”, and all 24 tests pass." /></Text></div>}
          <Surface data-glide="composer" tone="card" edge="field" radius="xl" className="live-composer"><span><Text tone="muted">Ask for anything</Text></span><i><ArrowUp aria-hidden className="size-4" /></i></Surface>
        </div>
      </div>
    </Live>
  );
}

const RUNNING: [who: string, what: string, minutes: number][] = [["Claude Code", "Add gift cards", 134], ["Codex", "Speed up search", 47], ["Antigravity", "Shrink 40 photos", 12]];
const two = (value: number) => String(value).padStart(2, "0");

/** Agents that are still going with the window closed. Their clocks keep counting. */
export function BackgroundLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1000);
  return (
    <Live says="Three agents still working with Misty’s window closed. Claude Code has worked for over two hours.">
      <div ref={ref} className="live-pad">
        {RUNNING.map(([who, what, minutes], index) => {
          const time = minutes * 60 + index * 17 + tick;
          return (
            <div key={who} className="live-row live-running">
              <Face who={who} size="xs" /><Text size="control" weight="medium" tone="bright" className="flex-1">{what}</Text>
              <Text size="meta" tone="muted" className="tabular-nums">{`${Math.floor(time / 3600)}:${two(Math.floor(time / 60) % 60)}:${two(time % 60)}`}</Text>
              <StateMark kind="working" />
            </div>
          );
        })}
      </div>
    </Live>
  );
}

const COMPUTERS = [["Laptop", Laptop, ["Claude Code", "Codex"]], ["Home computer", HardDrive, ["Claude Code", "Antigravity", "Grok"]], ["Server", Server, ["Codex"]]] as const;

/** Which computer each agent runs on. */
export function ComputersLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1600);
  return (
    <Live says="A laptop, a home computer and a server, each with its own agents running on it.">
      <div ref={ref} className="live-pad">
        {COMPUTERS.map(([name, Icon, agents], index) => (
          <Surface key={name} tone={tick % 3 === index ? "active" : "card"} edge="hairline" radius="lg" className="live-row live-computer transition-colors duration-500">
            <Icon aria-hidden className="size-4 shrink-0" /><Text size="control" weight="medium" tone="bright" className="flex-1">{name}</Text>
            {agents.map(who => <Face key={who} who={who} size="xs" />)}
          </Surface>
        ))}
      </div>
    </Live>
  );
}

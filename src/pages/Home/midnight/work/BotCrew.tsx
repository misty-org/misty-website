import { useRef } from "react";
import { BotIcon, NavRow, NavRowLabel, StateMark, Walkers } from "@misty-ui/desktop";
import { useGlide, useTicks } from "../useLive";
import { Recording } from "../Recording";
import { BotPane, REPORT, TURN } from "./BotPane";
import { BOTS } from "./bots";
import { BOT_SHOTS } from "./recordings";

/** The two chats change in turn, half a turn apart. With an odd number of Bots, each one shows up on both sides. */
const HALF = (TURN + 1) / 2, CYCLE = BOTS.length * HALF;
const mod = (value: number, by: number) => ((value % by) + by) % by;

/** Steps since this Bot's chat last opened. */
const since = (index: number, tick: number) => mod(tick - index * HALF, CYCLE);
type Group = "Needs you" | "Working" | "Idle";
/** A Bot works while its chat is open, waits a while for its answer, and runs once more on its own before it comes back. */
const groupOf = (index: number, tick: number): Group => {
  const steps = since(index, tick);
  return steps < REPORT ? "Working" : steps < 2.6 * TURN ? "Needs you" : steps > 3.1 * TURN && steps < 4 * TURN ? "Working" : "Idle";
};

function Sidebar({ tick, open }: { tick: number; open: readonly number[] }) {
  const ref = useRef<HTMLElement>(null);
  useGlide(ref, tick);
  return (
    <nav ref={ref}>
      {(["Needs you", "Working", "Idle"] as const).map(group => {
        const rows = BOTS.map((bot, index) => ({ bot, index })).filter(({ index }) => groupOf(index, tick) === group);
        return rows.length > 0 && (
          <div key={group} className="dev-group">
            <div data-glide={group} className="dev-heading" data-place={group}>{group} <span>{rows.length}</span></div>
            {rows.map(({ bot, index }) => (
              <div key={bot.name} data-glide={bot.name}>
                <NavRow still current={open.includes(index)} className="gap-2.5">
                  <BotIcon variant={bot.look} seed={bot.name} size={20} state={group === "Working" ? "working" : "idle"} />
                  <NavRowLabel bright={group !== "Idle"} className="flex-1">{bot.name}</NavRowLabel>
                  {group !== "Idle" && <StateMark kind={group === "Working" ? "working" : "waiting"} />}
                </NavRow>
              </div>
            ))}
          </div>
        );
      })}
    </nav>
  );
}

/** Misty's window with two Bot chats open. Each chat gives way to another Bot in turn, and the sidebar follows. */
export function BotCrew() {
  const [ref, tick] = useTicks<HTMLDivElement>(900, 10);
  // The Bot whose turn began last, and the one before it, which is halfway through.
  const latest = Math.floor(tick / HALF);
  const slots = [0, 1].map(side => {
    const turn = latest % 2 === side ? latest : latest - 1;
    return { side, turn, step: tick - turn * HALF };
  });
  return (
    <section id="bots" className="mist-section bot-section" aria-labelledby="bots-title" data-mist-scene>
      <div className="mist-container">
        <header className="tpl-head" data-reveal>
          <h2 id="bots-title" className="bento-title">Bots help you orchestrate your agents automatically</h2>
          <p className="tpl-lead">Give each Bot a role and a schedule. It hands tasks to your agents and reports back to you.</p>
        </header>
        <div ref={ref} role="img" aria-label="Misty with two Bot chats open. Each Bot gives tasks to several agents and reports back, and the sidebar lists every Bot by what it’s doing.">
          <div inert aria-hidden="true" className="bot-window">
            <div className="dev-computer bot-bar"><i /><i /><i /><Walkers ids={BOTS.slice(0, 6).map(bot => `bot:${bot.look}`)} className="dev-walkers" /></div>
            <Sidebar tick={tick} open={slots.map(({ turn }) => mod(turn, BOTS.length))} />
            {slots.map(({ side, turn, step }) => (
              <div key={side} className="bot-slot">
                {/* The chat before stays underneath while the new one slides over it. */}
                {[turn - 2, turn].map(shown => {
                  const bot = BOTS[mod(shown, BOTS.length)], shot = BOT_SHOTS[bot.name];
                  return (
                    <div key={shown} className="bot-slide" data-old={shown !== turn}>
                      {shot ? <Recording {...shot} alt="" /> : <BotPane bot={bot} step={shown === turn ? step : TURN} />}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

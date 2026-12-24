import { Check, FileText, Hash } from "lucide-react";
import type { ReactNode } from "react";
import { Avatar, AvatarFallback, Mark, type AvatarTone } from "@misty/ui";
import { MistyWindow } from "./MistyWindow";
import "./hero_space.css";

const TONES: Record<string, AvatarTone> = { Ana: "red", Lee: "blue", Sam: "green" };

function Face({ name }: { name: string }) {
  return (
    <Avatar size="sm" tone={TONES[name]}>
      <AvatarFallback>{name[0]}</AvatarFallback>
    </Avatar>
  );
}

const MESSAGES = [
  { name: "Ana", time: "9:40", text: "People leave when shipping shows up at the end. Can we show it sooner?" },
  { name: "Lee", time: "9:43", text: "Yes please. Support hears about it every week." },
  { name: "Sam", time: "9:52", text: "I started the launch notes. Add what you have and I'll review it." },
];

const TASKS = [
  { id: "HAR-12", title: "One-page checkout", state: "done", note: "Done" },
  { id: "HAR-14", title: "Show shipping sooner", state: "review", note: "Review" },
  { id: "HAR-15", title: "Write the launch post", state: "todo", note: "Todo" },
];

function Step({ order, children }: { order: number; children: ReactNode }) {
  return <li data-order={order}><Check size={15} />{children}</li>;
}

/**
 * The hero's picture: one Space, where your agent reads the channel, edits the shared notes and moves the task.
 * Each of its steps lands beside the change it made, once, and then the picture rests.
 */
export function HeroSpace() {
  return (
    <div className="mist-container mist-hero-demo">
      <MistyWindow
        title="Harbor" place="spaces" className="hero-space"
        label="A Space in Misty. Three teammates talk in the launch channel. Beside them, your own Claude Code has read the channel, added to the shared launch notes and moved a task to review."
      >
        <section className="hero-space-chat">
          <header><Hash size={16} /><b>launch</b></header>
          {MESSAGES.map(({ name, time, text }) => (
            <article key={name}>
              <Face name={name} />
              <p><span><b>{name}</b><small>{time}</small></span>{text}</p>
            </article>
          ))}
          <div className="misty-window-message">Message #launch</div>
        </section>

        <section className="hero-space-page">
          <header><FileText size={16} /><b>Launch notes</b><span><Face name="Ana" /><Face name="Sam" /></span></header>
          <div className="hero-space-doc">
            <strong>A simpler checkout</strong>
            <p>Pay without an account, on one page instead of four.<em>Ana</em></p>
            <p data-order={2}>See shipping and tax before you pay.</p>
            <p data-order={2}>Change your address and the total follows.</p>
          </div>
          <ul className="hero-space-tasks">
            {TASKS.map(({ id, title, state, note }) => (
              <li key={id}>
                <small>{id}</small><b>{title}</b>
                <small data-order={state === "review" ? 3 : undefined}><i data-state={state} />{note}</small>
              </li>
            ))}
          </ul>
        </section>

        <section className="hero-space-agent">
          <header><Mark of="engine:claude" size={16} /><b>Your agent</b><small>Only you see this</small></header>
          <p className="hero-space-ask">Catch up on #launch and take care of what Ana asked for.</p>
          <ul>
            <Step order={1}>Read #launch</Step>
            <Step order={2}>Edited Launch notes</Step>
            <Step order={3}>Moved HAR-14 to Review</Step>
          </ul>
          <p data-order={4}>Shipping is in the launch notes now, and the task is ready for Sam to review.</p>
          <div className="misty-window-message">Message Claude Code</div>
        </section>
      </MistyWindow>
    </div>
  );
}

import {
  Cloud, Code, CreditCard, Cpu, FileText, KeyRound, MessagesSquare, PenLine, Percent, Presentation, Server, Shapes,
  SquareKanban, Table, Unlock,
} from "lucide-react";
import type { ReactNode } from "react";
import { Bar, Person } from "./ShotSketches";
import "./shots.css";
import "./goals.css";

function Message({ from, children }: { from: string; children: ReactNode }) {
  return (
    <div className="mist-mock-message">
      <Person name={from} />
      <p><b>{from}</b>{children}</p>
    </div>
  );
}

function LearnPanel() {
  return (
    <div className="mist-mock">
      <Bar icon={<Person name="Learning AI" />} title="Learning AI" note="14 members" />
      <div className="mist-mock-thread">
        <Message from="Maya">How do I get an agent to sum up a long PDF?</Message>
        <Message from="Jordan">Attach it in your agent's chat and ask. Here's what I type.</Message>
        <Message from="Jordan">Mine summed up all 38 pages. The five key points are in our artifacts.</Message>
        <Message from="Maya">Oh, that's easy. Trying it on my notes now.</Message>
      </div>
    </div>
  );
}

const MADE: readonly { icon: ReactNode; name: string; about: string; kind: string }[] = [
  { icon: <FileText size={16} />, name: "Trip guide", about: "Where to eat and what to see, written together.", kind: "Docs" },
  { icon: <Table size={16} />, name: "Garden planner", about: "What to plant, and when to water it.", kind: "Sheets" },
  { icon: <Presentation size={16} />, name: "Class talk", about: "Twelve slides on how volcanoes work.", kind: "Slides" },
  { icon: <PenLine size={16} />, name: "Game map", about: "Every room, door and secret.", kind: "Whiteboard" },
];

function MakePanel() {
  return (
    <div className="mist-mock">
      <Bar icon={<Shapes size={16} />} title="Library" note="Made this week" />
      <div className="mist-mock-cards" data-columns="2">
        {MADE.map(file => (
          <article key={file.name} className="mist-mock-card">
            <div className="mist-mock-line">{file.icon}<b>{file.name}</b></div>
            <p>{file.about}</p>
            <small>{file.kind}</small>
          </article>
        ))}
      </div>
    </div>
  );
}

function TeamPanel() {
  return (
    <div className="mist-mock">
      <Bar icon={<Person name="Product" />} title="Product" note="6 people" />
      <div className="mist-mock-groups">
        <div className="mist-mock-row"><MessagesSquare size={16} /><b>Chat</b><small>3 new messages</small></div>
        <div className="mist-mock-row"><SquareKanban size={16} /><b>Projects</b><small>2 projects, 14 tasks</small></div>
        <div className="mist-mock-row"><Shapes size={16} /><b>Artifacts</b><small>Signup chart updated</small></div>
        <div className="mist-mock-row"><Presentation size={16} /><b>Launch deck</b><small>Sam is editing</small></div>
      </div>
    </div>
  );
}

function ModelsPanel() {
  return (
    <div className="mist-mock">
      <Bar icon={<Cpu size={16} />} title="Models" note="3 engines" />
      <div className="mist-mock-groups">
        <div className="mist-mock-row"><CreditCard size={16} /><b>Your plan</b><small>Signed in</small></div>
        <div className="mist-mock-row"><KeyRound size={16} /><b>API key</b><small>Connected</small></div>
        <div className="mist-mock-row"><Percent size={16} /><b>Markup</b><small>None</small></div>
      </div>
    </div>
  );
}

function RunPanel() {
  return (
    <div className="mist-mock">
      <Bar icon={<Code size={16} />} title="Misty" note="Open source" />
      <div className="mist-mock-groups">
        <div className="mist-mock-row"><Cloud size={16} /><b>Our cloud</b><small>Hosted for you</small></div>
        <div className="mist-mock-row"><Server size={16} /><b>Your server</b><small>Self-hosted</small></div>
        <div className="mist-mock-row"><Unlock size={16} /><b>Every feature</b><small>Free</small></div>
      </div>
    </div>
  );
}

type Goal = { title: string; body: string; panel: ReactNode };
const GOALS: readonly Goal[] = [
  {
    title: "Anyone can use AI",
    body: "Misty takes care of the technical parts, from installing an engine to signing in to it, with no terminal to type into. And you don't learn alone: in a space, people new to AI can ask questions, share what works and learn from each other.",
    panel: <LearnPanel />,
  },
  {
    title: "Make things together",
    body: "Write a document, plan a budget or draw an idea with your agents, then share it with your space. Everyone there can open it, edit it live and go back to an older version.",
    panel: <MakePanel />,
  },
  {
    title: "Teamwork without the setup",
    body: "Every space comes with channels, calls, projects and shared documents. Your team starts working together in minutes instead of wiring tools together, and everyone brings their own agents.",
    panel: <TeamPanel />,
  },
  {
    title: "Your engine, on your own models",
    body: "Use Claude Code, Codex, Grok and Antigravity side by side, with nothing tying you to one. They run on the plans or API keys you already have, and we never resell AI or add a markup.",
    panel: <ModelsPanel />,
  },
  {
    title: "Yours to run",
    body: "Misty is open source, with every feature free. Use our cloud or host your own server. Either way, your agents run on your own computer.",
    panel: <RunPanel />,
  },
];

export function HomeGoals() {
  return (
    <section id="goals" className="mist-goals mist-section" aria-labelledby="goals-title" data-mist-scene>
      <div className="mist-container">
        <header className="mist-goals-head">
          <h2 id="goals-title" data-reveal>Why we're building Misty</h2>
          <p data-reveal>
            AI is changing how people learn, make things and work, but most AI tools still leave one person alone in a
            chat. We're building a place where people and their agents do all three together.
          </p>
        </header>
        <div className="mist-goals-rows">
          {GOALS.map(({ title, body, panel }, index) => (
            <article key={title} className="mist-goal" data-flip={index % 2 === 1 || undefined} data-reveal>
              <div className="mist-goal-text">
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
              <div className="mist-goal-panel" aria-hidden="true">{panel}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

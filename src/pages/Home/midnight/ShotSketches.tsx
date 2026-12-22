import {
  FileText, Globe, Hand, History, KeyRound, Layers, PenLine, Phone, Presentation, SendHorizontal, Shapes, SquareKanban, Table,
} from "lucide-react";
import type { ReactNode } from "react";
import { Mark } from "@misty/ui";
import "./shots.css";

type State = "working" | "waiting" | "done";
const STATE_NOTE: Record<State, string> = { working: "Working", waiting: "Needs you", done: "Done" };
const Dot = ({ state }: { state: State }) => <i className="mist-tile-dot" data-state={state} />;
export const Person = ({ name }: { name: string }) => <span className="mist-mock-person">{name[0]}</span>;

export function Bar({ icon, title, note }: { icon: ReactNode; title: string; note?: ReactNode }) {
  return <header className="mist-mock-bar">{icon}<b>{title}</b>{note && <small>{note}</small>}</header>;
}

const RUNNING: readonly { engine: string; title: string; state: State; last: string }[] = [
  { engine: "claude", title: "Launch catch-up", state: "working", last: "Reading 42 messages in #launch to sum up what changed since Friday." },
  { engine: "codex", title: "Fix the signup form", state: "waiting", last: "Found the bug. Want me to push the fix to staging?" },
  { engine: "claude", title: "Weekly metrics", state: "working", last: "Pulling signups and retention from the dashboard." },
  { engine: "agy", title: "Plan the offsite", state: "done", last: "Three venues shortlisted and the agenda in your outputs." },
];

export function ChatsRunning() {
  return (
    <div className="mist-mock">
      <Bar icon={<Layers size={16} />} title="Running now" note="4 chats" />
      <div className="mist-mock-cards" data-columns="2">
        {RUNNING.map(chat => (
          <article key={chat.title} className="mist-mock-card">
            <div className="mist-mock-line"><Mark of={`engine:${chat.engine}`} size={16} /><b>{chat.title}</b>
              <small><Dot state={chat.state} />{STATE_NOTE[chat.state]}</small></div>
            <p>{chat.last}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ChatsNeedsYou() {
  return (
    <div className="mist-mock">
      <Bar icon={<Mark of="engine:codex" size={16} />} title="Fix the signup form" note={<><Dot state="waiting" />Needs you</>} />
      <div className="mist-mock-thread">
        <div className="mist-mock-message" data-from="you">The signup form rejects emails with a plus sign. Can you fix it?</div>
        <div className="mist-mock-message">
          <Mark of="engine:codex" size={16} />
          <p>Found it: the email check drops “+”. I patched the pattern and added three tests, and all of them pass.</p>
        </div>
        <div className="mist-mock-ask">
          <div className="mist-mock-line"><Hand size={16} /><b>Push the fix to staging?</b></div>
          <div className="mist-mock-actions"><span>Not yet</span><span data-primary>Push it</span></div>
        </div>
      </div>
    </div>
  );
}

const HISTORY: readonly { when: string; chats: readonly { engine: string; title: string; at: string }[] }[] = [
  { when: "Today", chats: [{ engine: "claude", title: "Launch catch-up", at: "9:40" }, { engine: "claude", title: "Weekly metrics", at: "8:15" }] },
  { when: "Yesterday", chats: [{ engine: "codex", title: "Fix the signup form", at: "17:02" }, { engine: "codex", title: "Draft the changelog", at: "11:30" }] },
  { when: "Last week", chats: [{ engine: "agy", title: "Plan the offsite", at: "Thu" }, { engine: "claude", title: "Research venues", at: "Tue" }] },
];

export function ChatsHistory() {
  return (
    <div className="mist-mock">
      <Bar icon={<History size={16} />} title="Past chats" note="Pick up anytime" />
      <div className="mist-mock-groups">
        {HISTORY.map(group => (
          <section key={group.when}>
            <h4>{group.when}</h4>
            {group.chats.map(chat => (
              <div key={chat.title} className="mist-mock-row"><Mark of={`engine:${chat.engine}`} size={16} /><b>{chat.title}</b><small>{chat.at}</small></div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export function SpaceChat() {
  return (
    <div className="mist-mock">
      <Bar icon={<Person name="Launch" />} title="Launch" note="Priya, Sam and Alex" />
      <div className="mist-mock-thread">
        <div className="mist-mock-message"><Person name="Priya" /><p><b>Priya</b>Can someone pull last week's signups for the review?</p></div>
        <div className="mist-mock-message"><Person name="Alex" /><p><b>Alex</b>My agent did: 1,284 signups, up 12% on the week before. The sheet is in our artifacts.</p></div>
        <div className="mist-mock-message"><Person name="Sam" /><p><b>Sam</b>Nice, I'll add it to the launch deck.</p></div>
      </div>
      <div className="mist-mock-composer">Message Launch<SendHorizontal size={16} /></div>
    </div>
  );
}

export function SpaceCall() {
  return (
    <div className="mist-mock">
      <Bar icon={<Phone size={16} />} title="Standup" note="3 people" />
      <div className="mist-mock-cards" data-columns="2">
        {[{ name: "Priya", note: "Sharing a screen" }, { name: "Sam", note: "Camera on" }, { name: "Alex", note: "Muted" }].map(person => (
          <article key={person.name} className="mist-mock-card">
            <div className="mist-mock-line"><Person name={person.name} /><b>{person.name}</b><small>{person.note}</small></div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function SpaceTasks() {
  return (
    <div className="mist-mock">
      <Bar icon={<SquareKanban size={16} />} title="Website" note="4 open tasks" />
      <div className="mist-mock-groups">
        <div className="mist-mock-row"><Dot state="working" /><b>WEB-31</b><span>Fix the signup form</span><small>Sam</small></div>
        <div className="mist-mock-row"><Dot state="waiting" /><b>WEB-32</b><span>Review the landing copy</span><small>Priya</small></div>
        <div className="mist-mock-row"><Dot state="working" /><b>WEB-33</b><span>Record the demo</span><small>Alex</small></div>
        <div className="mist-mock-row"><Dot state="waiting" /><b>WEB-34</b><span>Draft the support FAQ</span><small>Sam</small></div>
      </div>
    </div>
  );
}

export function BrowserWatch() {
  return (
    <div className="mist-mock">
      <Bar icon={<Globe size={16} />} title="Venue prices" note={<><Dot state="working" />Your agent is on this page</>} />
      <div className="mist-mock-thread">
        <div className="mist-mock-message" data-from="you">Compare the three venues on price and size.</div>
        <div className="mist-mock-message">
          <Mark of="engine:claude" size={16} />
          <p>I have two of them. The third asks for a sign-in before it shows prices.</p>
        </div>
        <div className="mist-mock-ask">
          <div className="mist-mock-line"><Hand size={16} /><b>Your turn on this page</b></div>
          <div className="mist-mock-actions"><span data-primary>Take over</span></div>
        </div>
      </div>
    </div>
  );
}

const SITES: readonly { name: string; allowed: boolean }[] = [
  { name: "github.com", allowed: true }, { name: "docs.example.com", allowed: true },
  { name: "mail.example.com", allowed: false }, { name: "bank.example.com", allowed: false },
];

export function BrowserSignIns() {
  return (
    <div className="mist-mock">
      <Bar icon={<KeyRound size={16} />} title="Sign-ins" note="2 of 4 allowed" />
      <div className="mist-mock-groups">
        {SITES.map(site => (
          <div key={site.name} className="mist-mock-row"><Globe size={16} /><b>{site.name}</b>
            <small>{site.allowed ? <><Dot state="done" />Agents may use it</> : "Only you"}</small></div>
        ))}
      </div>
    </div>
  );
}

export function ArtifactDoc() {
  return (
    <div className="mist-mock">
      <Bar icon={<FileText size={16} />} title="Launch plan" note="Sam and Priya are here" />
      <div className="mist-mock-split">
        <div className="mist-mock-doc">
          <h4>Why now</h4>
          <p>Signups are up 12% on last week, and most new teams bring an agent on day one.</p>
          <p>Sam's agent is adding the numbers while Priya writes the intro.</p>
        </div>
        <svg className="mist-mock-drawing" viewBox="0 0 260 180" role="presentation">
          <rect x="10" y="20" width="90" height="44" rx="10" /><text x="55" y="47">Problem</text>
          <rect x="160" y="20" width="90" height="44" rx="10" /><text x="205" y="47">Why now</text>
          <rect x="85" y="116" width="90" height="44" rx="10" /><text x="130" y="143">Launch</text>
          <path d="M100 42 H160 M205 64 Q205 138 175 138" />
        </svg>
      </div>
    </div>
  );
}

const LIBRARY: readonly { icon: ReactNode; name: string; note: string }[] = [
  { icon: <FileText size={16} />, name: "Launch plan", note: "Version 8" },
  { icon: <Table size={16} />, name: "Signups by week", note: "Version 3" },
  { icon: <Presentation size={16} />, name: "Launch deck", note: "Version 12" },
  { icon: <PenLine size={16} />, name: "Signup flow", note: "Version 2" },
];

export function ArtifactLibrary() {
  return (
    <div className="mist-mock">
      <Bar icon={<Shapes size={16} />} title="Library" note="Launch" />
      <div className="mist-mock-groups">
        {LIBRARY.map(file => (
          <div key={file.name} className="mist-mock-row">{file.icon}<b>{file.name}</b><small>{file.note}</small></div>
        ))}
      </div>
    </div>
  );
}

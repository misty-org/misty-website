import { FileText, Globe, Hand, History, KeyRound, Layers, MessagesSquare, PenLine, Phone, Presentation, Shapes, SquareKanban, Table } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Mark } from "@misty/ui";
import { Chapter } from "./Chapter";
import {
  ArtifactDoc, ArtifactLibrary, BrowserSignIns, BrowserWatch, ChatsHistory, ChatsNeedsYou, ChatsRunning,
  SpaceCall, SpaceChat, SpaceTasks,
} from "./ShotSketches";
import { BentoTiles, type Feature } from "./Tiles";

function Row({ icon, name, note, index }: { icon: ReactNode; name: string; note: ReactNode; index: number }) {
  return <div style={{ "--row": index } as CSSProperties}>{icon}<b>{name}</b><small>{note}</small></div>;
}

type ChatState = "working" | "waiting" | "done";
const CHATS: readonly { title: string; engine: string; state: ChatState }[] = [
  { title: "Launch catch-up", engine: "claude", state: "working" },
  { title: "Fix the signup form", engine: "codex", state: "waiting" },
  { title: "Weekly metrics", engine: "claude", state: "working" },
  { title: "Plan the offsite", engine: "agy", state: "done" },
];
const STATE_NOTE: Record<ChatState, string> = { working: "Working", waiting: "Needs you", done: "Done" };

function Chats() {
  return (
    <div className="mist-tile-sheet" aria-hidden="true">
      {CHATS.map((chat, index) => (
        <Row key={chat.title} index={index} icon={<Mark of={`engine:${chat.engine}`} size={16} />} name={chat.title}
          note={<><i className="mist-tile-dot" data-state={chat.state} />{STATE_NOTE[chat.state]}</>} />
      ))}
    </div>
  );
}

function Space() {
  return (
    <div className="mist-tile-sheet" aria-hidden="true">
      <Row index={0} icon={<MessagesSquare size={16} />} name="Chat" note="Channels, groups and DMs" />
      <Row index={1} icon={<Phone size={16} />} name="Calls" note="Voice, video and screen" />
      <Row index={2} icon={<SquareKanban size={16} />} name="Projects" note="Tasks and pull requests" />
      <Row index={3} icon={<Shapes size={16} />} name="Artifacts" note="Every version kept" />
    </div>
  );
}

function Web() {
  return (
    <div className="mist-tile-sheet" aria-hidden="true">
      <Row index={0} icon={<Globe size={16} />} name="Your tabs" note="Profiles and extensions" />
      <Row index={1} icon={<KeyRound size={16} />} name="Sign-ins" note="You choose the sites" />
      <Row index={2} icon={<Hand size={16} />} name="Take over" note="Anytime" />
    </div>
  );
}

function Files() {
  return (
    <div className="mist-tile-sheet" aria-hidden="true">
      <Row index={0} icon={<FileText size={16} />} name="Docs" note="Launch plan" />
      <Row index={1} icon={<Table size={16} />} name="Sheets" note="Signups by week" />
      <Row index={2} icon={<Presentation size={16} />} name="Slides" note="Launch deck" />
      <Row index={3} icon={<PenLine size={16} />} name="Whiteboard" note="Signup flow" />
    </div>
  );
}

const shot = (file: string, alt: string, name: string, icon: ReactNode, sketch: ReactNode) =>
  ({ src: `/screenshots/home/${file}`, alt, name, icon, sketch });

const FEATURES: readonly Feature[] = [
  {
    span: 7, sketch: <Chats />,
    title: "Agents. Run several at once on Claude Code, Codex, Antigravity or another engine, see which need you, and pick up past chats anytime.",
    shots: [
      shot("chats-running.webp", "Several agent chats working at once", "Several at once", <Layers size={14} />, <ChatsRunning />),
      shot("chats-needs-you.webp", "An agent chat waiting on your answer", "Needs you", <Hand size={14} />, <ChatsNeedsYou />),
      shot("chats-history.webp", "Past chats, ready to pick up", "Past chats", <History size={14} />, <ChatsHistory />),
    ],
  },
  {
    span: 5, sketch: <Space />,
    title: "Spaces. Channels, direct messages, calls and projects for the people you work with, all in one place.",
    shots: [
      shot("space-chat.webp", "A channel in a Space", "Chat", <MessagesSquare size={14} />, <SpaceChat />),
      shot("space-call.webp", "A call in a voice channel", "Calls", <Phone size={14} />, <SpaceCall />),
      shot("space-tasks.webp", "A project's tasks", "Tasks", <SquareKanban size={14} />, <SpaceTasks />),
    ],
  },
  {
    span: 5, sketch: <Web />,
    title: "Browser. Browse the web in Misty, and let your agents use the sites you allow while you watch.",
    shots: [
      shot("browser-watch.webp", "An agent working on a web page", "Watch", <Globe size={14} />, <BrowserWatch />),
      shot("browser-sign-ins.webp", "The sites agents may use with your sign-ins", "Sign-ins", <KeyRound size={14} />, <BrowserSignIns />),
    ],
  },
  {
    span: 7, sketch: <Files />,
    title: "Artifacts. Docs, Sheets, Slides, Canvas and Whiteboard, where you, your team and your agents edit the same file live.",
    shots: [
      shot("artifact-doc.webp", "A document two people have open", "Edit together", <FileText size={14} />, <ArtifactDoc />),
      shot("artifact-library.webp", "A Space's artifacts in the Library", "Library", <Shapes size={14} />, <ArtifactLibrary />),
    ],
  },
];

export function FeaturesChapter() {
  return (
    <Chapter id="highlights" title={<>One app for your agents{" "}<span>and the people you work with.</span></>}>
      <BentoTiles features={FEATURES} />
    </Chapter>
  );
}

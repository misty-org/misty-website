import { BookOpen, Brain, CheckSquare, MessageSquare, Smartphone } from "lucide-react";
import { TabbedShowcase, type ShowcaseTab } from "./Bento";
import { BoardLive } from "./live/BoardLive";
import { Devices } from "./live/Devices";
import { LibraryLive } from "./live/LibraryLive";
import { MemoryLive } from "./live/MemoryLive";
import { SpaceLive } from "./live/SpaceLive";
import "./space.css";

const SPACE_TABS: readonly ShowcaseTab[] = [
  {
    id: "chat",
    name: "Chat & Calls",
    feature: "Chat & Calls",
    title: "Bring your Bot into the chat, or hop on a call and share your screen.",
    View: SpaceLive,
  },
  {
    id: "tasks",
    name: "Tasks",
    feature: "Tasks",
    title: "Send any task straight to your agent.",
    View: BoardLive,
    bodyClassName: "tpl-pad",
  },
  {
    id: "memory",
    name: "Memory",
    feature: "Memory",
    title: "Join a Space and your agents catch up.",
    View: MemoryLive,
    bodyClassName: "tpl-center",
  },
  {
    id: "library",
    name: "Library",
    feature: "Library",
    title: "Write, plan, and draw together in Docs, Sheets, Slides, and Canvas.",
    View: LibraryLive,
    bodyClassName: "tpl-center",
  },
  {
    id: "mobile",
    name: "Mobile",
    feature: "Mobile",
    title: "Follow progress and approve runs from your phone or iPad.",
    View: Devices,
    bodyClassName: "tpl-center",
  },
];

const SPACE_STRIP = [
  {
    tabId: "chat",
    icon: MessageSquare,
    feature: "Chat & Calls",
    title: "Collaborate in real time.",
    body: "Channels, voice calls, screen sharing, and Bots that draft replies for your approval.",
  },
  {
    tabId: "tasks",
    icon: CheckSquare,
    feature: "Tasks",
    title: "Shared task boards.",
    body: "Track team work and hand any card off to your own local agent in one click.",
  },
  {
    tabId: "memory",
    icon: Brain,
    feature: "Memory",
    title: "Private until shared.",
    body: "Keep personal notes private by default and share context with your Space when ready.",
  },
  {
    tabId: "library",
    icon: BookOpen,
    feature: "Library",
    title: "Live Space artifacts.",
    body: "Docs, Sheets, Slides, Whiteboard, and Canvas that humans and agents edit together.",
  },
  {
    tabId: "mobile",
    icon: Smartphone,
    feature: "Mobile",
    title: "Take it all with you.",
    body: "Check in on running agents and approve drafts from iPhone and iPad.",
  },
] as const;

/** Shared Spaces: uses the same clean TabbedShowcase template as Tools, with clickable feature cards underneath. */
export function SpacesChapter() {
  return (
    <TabbedShowcase
      id="spaces"
      title="Work doesn’t have to be solo"
      subtitle="Bring people, live artifacts, and your own agents together in one shared Space."
      tabs={SPACE_TABS}
      strip={SPACE_STRIP}
      stageClassName="tpl-stage-tall"
    />
  );
}

import {
  Calendar, CheckCircle2, FileCode2, FolderOpen, GitCommitHorizontal, Globe,
  HardDrive, History, KeyRound, Lock, Puzzle, Sparkles,
} from "lucide-react";
import { TabbedShowcase, type ShowcaseTab } from "./Bento";
import { BrowserLive } from "./live/BrowserLive";
import { WeekLive } from "./live/CalendarLive";
import { EditorLive } from "./live/EditorLive";
import { FilesLive } from "./live/FilesLive";
import "./tools.css";

const TOOL_TABS: readonly ShowcaseTab[] = [
  {
    id: "editor",
    name: "Editor",
    feature: "Editor",
    title: "Keep or undo every edit.",
    View: EditorLive,
    points: [
      {
        icon: FileCode2,
        feature: "In-place review",
        title: "Keep or undo every edit.",
        body: "Agent changes land directly on disk so tests run immediately, with line-by-line review.",
      },
      {
        icon: Sparkles,
        feature: "Inline edit",
        title: "Ask for a change on any line.",
        body: "Select code anywhere in a file and describe the change without leaving your editor.",
      },
      {
        icon: GitCommitHorizontal,
        feature: "Git with undo",
        title: "Look it over before you commit.",
        body: "Inspect diffs, preview history changes, and roll back safely from a saved recovery point.",
      },
    ],
  },
  {
    id: "browser",
    name: "Browser",
    feature: "Browser",
    title: "Browse the web with your agents.",
    View: BrowserLive,
    points: [
      {
        icon: Globe,
        feature: "Built-in Chromium",
        title: "Browse alongside your agents.",
        body: "Watch an agent test a checkout or research a page, then take over the pointer anytime.",
      },
      {
        icon: KeyRound,
        feature: "Isolated sign-ins",
        title: "Each Bot has its own profile.",
        body: "Per-Bot sign-ins stay sealed on your computer—never synced across accounts or devices.",
      },
      {
        icon: Puzzle,
        feature: "Chrome extensions",
        title: "Bring the extensions you use.",
        body: "Password managers, blockers, and everyday Chrome extensions work in your own tabs.",
      },
    ],
  },
  {
    id: "files",
    name: "Files",
    feature: "Files",
    title: "Find all your files in one place.",
    View: FilesLive,
    points: [
      {
        icon: FolderOpen,
        feature: "Every computer",
        title: "Browse local and remote folders.",
        body: "Open files on this computer and your other paired Misty computers from one view.",
      },
      {
        icon: HardDrive,
        feature: "Storage providers",
        title: "Connect the drives you already use.",
        body: "Sign in directly to Google Drive, OneDrive, Dropbox, S3, WebDAV, or SFTP with no broker.",
      },
      {
        icon: Lock,
        feature: "Explicit access",
        title: "Agents ask before they look.",
        body: "Every folder permission is yours to approve or revoke on the computer that holds it.",
      },
    ],
  },
  {
    id: "calendar",
    name: "Calendar",
    feature: "Calendar",
    title: "Plan the week with your Bots.",
    View: WeekLive,
    points: [
      {
        icon: Calendar,
        feature: "Private week view",
        title: "See your work and Bots together.",
        body: "Scheduled Bot runs appear alongside your own week so nothing overlaps silently.",
      },
      {
        icon: CheckCircle2,
        feature: "Suggestions",
        title: "Your Bot asks first.",
        body: "Bots propose schedule adjustments and wait for you to accept or decline.",
      },
      {
        icon: History,
        feature: "History",
        title: "Undo what a Bot changed.",
        body: "Every calendar update made by a Bot is tracked with one-click undo.",
      },
    ],
  },
];

/** Everything people and agents both work in: click-tabbed showcase with one steady layout per tool. */
export function ToolsChapter() {
  return (
    <TabbedShowcase
      id="tools"
      title="You and your agents use the same tools"
      subtitle="Switch between Editor, Browser, Files, and Calendar without juggling separate apps."
      tabs={TOOL_TABS}
    />
  );
}

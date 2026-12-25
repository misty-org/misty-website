import { Clock, Blocks, ShieldCheck } from "lucide-react";
import { Bento, FeatureStrip, Tile, type FeaturePoint } from "./Bento";
import { BackgroundLive, ComputersLive, WorkspacesLive } from "./live/AgentsLive";
import { BotsDayLive } from "./live/BotsLive";
import { StillLive } from "./use_live";
import "./work.css";

const BOT_POINTS: readonly FeaturePoint[] = [
  {
    icon: Clock,
    feature: "Automations",
    title: "Set a job once and it runs all day.",
    body: "Schedule recurring checks, summaries, and triage runs on a device you pick.",
  },
  {
    icon: ShieldCheck,
    feature: "Approval",
    title: "Nothing is posted until you say so.",
    body: "Bots draft replies and wait for your approval before anyone else sees them.",
  },
  {
    icon: Blocks,
    feature: "Hub",
    title: "Add new skills from GitHub.",
    body: "Install skills and MCP servers once, then toggle them on per agent or Bot.",
  },
];

/** The Work chapter: the live Workspace agents split first, followed by a calm, templated Bots block. */
export function WorkChapter() {
  return (
    <Bento
      id="work"
      title="Put all your agents to work at once"
      subtitle="Run parallel workspace agents across your machines, and give recurring jobs to scheduled Bots."
    >
      <div className="work-kind">
        <h3>Workspace agents</h3>
        <p>Each one takes a project and works on it until it’s done.</p>
      </div>
      <Tile at="agents" feature="Workspaces" title="Give every project its own agent."><WorkspacesLive /></Tile>
      <Tile at="background" feature="Background" title="They keep going with Misty closed."><BackgroundLive /></Tile>
      <Tile at="computers" feature="Computers" title="Run them on any computer you own."><ComputersLive /></Tile>

      <div className="work-bots">
        <div className="work-kind">
          <h3>Bots</h3>
          <p>Each one has a name and a job it does on a schedule.</p>
        </div>
        <StillLive>
          <Tile at="bots" feature="Automations" title="Set a job once and it runs all day."><BotsDayLive /></Tile>
        </StillLive>
        <FeatureStrip items={BOT_POINTS} />
      </div>
    </Bento>
  );
}

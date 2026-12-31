import { AgentFace, Avatar, AvatarFallback, BotIcon, type AvatarSize, type AvatarTone, type BotIconState } from "@misty-ui/desktop";
import { BOTS } from "./cast";

/** The people, agents and Bots of Harbor, the made-up shop team in every tile. */
const PEOPLE: Record<string, AvatarTone> = { Ana: "blue", Theo: "green", Mara: "pink" };
const AGENTS: Record<string, string> = { "Claude Code": "engine:claude", Codex: "engine:codex", Antigravity: "engine:agy", Grok: "engine:grok" };

export function Bot({ name, state = "idle", size = 24 }: { name: keyof typeof BOTS; state?: BotIconState; size?: number }) {
  return <BotIcon variant={BOTS[name]} seed={name} state={state} size={size} />;
}

export function Face({ who, size = "sm" }: { who: string; size?: AvatarSize }) {
  if (who in AGENTS) return <AgentFace size={size} mark={AGENTS[who]} />;
  return <Avatar size={size} tone={PEOPLE[who]}><AvatarFallback>{who[0]}</AvatarFallback></Avatar>;
}

import { CountMark, MemberGroupHeading, MemberRow, NavGroupHeading, NavRow, NavRowLabel, Text, VoiceFaces, spaceIcons } from "@misty/ui";
import { ChevronDown, Hash } from "lucide-react";
import { Live } from "../Bento";
import { useTicks } from "../use_live";
import { CallLive } from "./CallLive";
import { CALLERS } from "./cast";
import { ChatLive } from "./ChatLive";
import { Bot, Face } from "./demo";

const CHANNELS: [name: string, unread: number][] = [["general", 0], ["launch", 0], ["support", 3], ["photos", 0], ["ideas", 1]];
const PEOPLE = [["Ana", "Sharing a screen"], ["Theo", "In Lounge"], ["Mara", "In Lounge"]];
const BOTS = [["Scout", "Answers email"], ["Penny", "Checks prices"], ["Patch", "Tests the checkout"]] as const;
const VoiceIcon = spaceIcons.voice;

/** Harbor's whole Space in one window: its channels, a call over the chat, and who is there. */
export function SpaceLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(2000);
  return (
    <Live says="Harbor’s Space. Its channels are on the left. Ana, Theo and Mara are in a call, with the new checkout page shared, over the launch channel. Theo asks when it goes live, Ana asks the Bot Scout, and Scout writes a draft in Ana’s message box to send. On the right are the people and Bots in the Space.">
      <div ref={ref} className="live-space">
        <div className="space-channels">
          <div className="space-bar"><Text size="control" weight="semibold" tone="bright" className="flex-1">Harbor</Text><ChevronDown aria-hidden className="size-4" /></div>
          <NavGroupHeading name="Text channels" />
          {CHANNELS.map(([name, unread]) => (
            <NavRow key={name} still current={name === "launch"} className="gap-2.5">
              <Hash aria-hidden /><NavRowLabel bright={unread > 0 || name === "launch"} className="flex-1">{name}</NavRowLabel>
              <CountMark count={unread} label={`${unread} unread`} />
            </NavRow>
          ))}
          <NavGroupHeading name="Voice channels" />
          <NavRow still className="gap-2.5">
            <VoiceIcon aria-hidden /><NavRowLabel bright className="flex-1">Lounge</NavRowLabel>
            <VoiceFaces people={CALLERS.map((name, index) => ({ name, speaking: tick % 3 === index, avatar: <Face who={name} size="xs" /> }))} />
          </NavRow>
          <NavRow still className="gap-2.5"><VoiceIcon aria-hidden /><NavRowLabel className="flex-1">Standup</NavRowLabel></NavRow>
        </div>
        <div className="space-main">
          <div className="space-bar"><Hash aria-hidden className="size-4" /><Text size="control" weight="semibold" tone="bright">launch</Text></div>
          <CallLive tick={tick} />
          <ChatLive />
        </div>
        <div className="space-people">
          <MemberGroupHeading title="Online" count={PEOPLE.length} />
          {PEOPLE.map(([name, line]) => <MemberRow key={name} name={name} line={line} presence="online" avatar={<Face who={name} />} />)}
          <MemberGroupHeading title="Bots" count={BOTS.length} />
          {BOTS.map(([name, line]) => <MemberRow key={name} name={name} line={line} avatar={<Bot name={name} size={28} />} />)}
        </div>
      </div>
    </Live>
  );
}

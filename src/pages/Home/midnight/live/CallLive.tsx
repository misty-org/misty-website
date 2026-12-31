import { CallBar, CallControl, CallLeave, CallStage, CallTile } from "@misty-ui/desktop";
import { Headphones, Mic, ScreenShare, VideoOff } from "lucide-react";
import { CALLERS } from "./cast";
import { Face } from "./demo";
import { Shop } from "./Shop";

const none = () => {};

/** Three people in a call, talking in turn over a shared screen. */
export function CallLive({ tick }: { tick: number }) {
  return (
    <div className="live-call">
      <CallStage focus={<CallTile name="Ana’s screen"><Shop step={tick % 5} /></CallTile>}>
        {CALLERS.map((name, index) => (
          <CallTile key={name} name={name} speaking={tick % 3 === index} muted={(tick + 1) % 3 === index} face={<Face who={name} size="lg" />}
            reaction={tick % 4 === 3 && index === tick % 3 ? { key: tick, emoji: "🎉" } : undefined} />
        ))}
      </CallStage>
      <CallBar>
        <CallControl label="Mute"><Mic /></CallControl>
        <CallControl label="Deafen"><Headphones /></CallControl>
        <CallControl label="Turn camera on" off><VideoOff /></CallControl>
        <CallControl label="Share screen"><ScreenShare /></CallControl>
        <CallLeave onClick={none} />
      </CallBar>
    </div>
  );
}

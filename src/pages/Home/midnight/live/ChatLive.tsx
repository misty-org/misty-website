import { ChannelMessage, ChannelMessageText, ChannelReactions, ReactionChip, Surface, Text } from "@misty-ui/desktop";
import { ArrowUp } from "lucide-react";
import { useGlide, useTicks } from "../useLive";
import { Bot, Face } from "./demo";
import { Typed } from "./Typed";

const REPLY = "Friday morning. Two people wrote in to ask, so I’ll tell them too.";
const none = () => {};

/** Ana asks Scout, Scout writes a draft in her message box, and she sends it. */
export function ChatLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1500, 8);
  const step = tick % 12;
  useGlide(ref, step);
  const time = { time: "9:41 AM", dateTime: "2026-12-18T09:41:00Z" };
  return (
    <div ref={ref} className="live-chat">
      <div className="live-messages">
        <div data-glide="mara"><ChannelMessage name="Mara" avatar={<Face who="Mara" size="lg" />} time="9:38 AM" dateTime="2026-12-18T09:38:00Z"><ChannelMessageText>We’re in the lounge trying the new checkout, come look</ChannelMessageText></ChannelMessage></div>
        <div data-glide="theo"><ChannelMessage name="Theo" avatar={<Face who="Theo" size="lg" />} {...time}><ChannelMessageText>Looks great. When does it go live?</ChannelMessageText></ChannelMessage></div>
        {step > 0 && <div data-glide="ana"><ChannelMessage name="Ana" avatar={<Face who="Ana" size="lg" />} {...time}><ChannelMessageText>@Scout can you check?</ChannelMessageText></ChannelMessage></div>}
        {step > 5 && (
          <div data-glide="sent">
            <ChannelMessage grouped name="Ana" {...time}
              after={step > 6 && <ChannelReactions><ReactionChip emoji="🎉" count={step > 7 ? 2 : 1} onToggle={none} /></ChannelReactions>}>
              <ChannelMessageText>{REPLY}</ChannelMessageText>
            </ChannelMessage>
          </div>
        )}
      </div>
      <div className="live-status" data-on={step > 1 && step < 6}>
        <Bot name="Scout" state={step < 4 ? "working" : "needs_you"} size={22} />
        <Text size="meta" tone="muted">{step < 4 ? "Scout is working…" : "Scout wrote a draft for you"}</Text>
      </div>
      <Surface tone="card" edge="field" radius="xl" className="live-composer">
        <span>{step > 3 && step < 6 ? <Typed text={REPLY} speed={14} /> : <Text tone="muted">Message #launch</Text>}</span>
        <i data-ready={step === 5}><ArrowUp aria-hidden className="size-4" /></i>
      </Surface>
    </div>
  );
}

import { AgentPulse, Button, Mark, StateMark, Surface, Switch, Text } from "@misty/ui";
import { ArrowLeft, ArrowRight, KeyRound, Languages, Moon, RotateCw, ShieldCheck, Tag } from "lucide-react";
import { Live } from "../Bento";
import { useStillLive, useTicks } from "../use_live";
import { Bot, Face } from "./demo";
import { Shop } from "./Shop";
import { Typed } from "./Typed";

/** An agent filling in the shop's checkout, with the glow the app draws around a page an agent works in. */
export function BrowserLive() {
  const frozen = useStillLive();
  const [ref, tick] = useTicks<HTMLDivElement>(1000, 3);
  return (
    <Live says="An agent tries the shop’s checkout in Misty’s browser. The page glows while it works, and a person can take over.">
      <div ref={ref} className="live-browser">
        <div>
          <ArrowLeft aria-hidden /><ArrowRight aria-hidden /><RotateCw aria-hidden />
          <Surface tone="card" edge="field" radius="lg"><Text size="control"><Typed text="harbor.shop/checkout" speed={40} /></Text></Surface>
          <Face who="Claude Code" /><Button size="sm">Take over</Button>
        </div>
        <div><Shop step={(tick % 7) - 1} />{!frozen && <AgentPulse kind="glow" tones={["orange"]} />}</div>
      </div>
    </Live>
  );
}

const SIGN_INS = [
  ["Scout", [["Gmail", "gmail"], ["Discord", "discord"]]], ["Penny", [["Google", "google-logo"], ["Sheets", "google-sheets"]]], ["Patch", [["GitHub", "github"], ["Linear", "linear"]]],
] as const;

/** Which websites each Bot is signed in to. */
export function SignInsLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1600);
  return (
    <Live says="Three Bots, each signed in to its own websites. Scout has Gmail and Discord, Penny has Google and Sheets, and Patch has GitHub and Linear.">
      <div ref={ref} className="live-cards live-signins">
        {SIGN_INS.map(([name, sites], index) => (
          <Surface key={name} tone="card" edge="hairline" radius="xl">
            <span className="live-row"><Bot name={name} state={tick % 3 === index ? "working" : "idle"} size={32} /><Text size="control" weight="medium" tone="bright">{name}</Text></span>
            <span className="live-sites">
              {sites.map(([site, mark]) => <span key={site} className="live-row"><Mark of={mark} size={18} aria-hidden /><Text size="control" className="flex-1">{site}</Text><StateMark kind="online" /></span>)}
            </span>
          </Surface>
        ))}
      </div>
    </Live>
  );
}

const EXTENSIONS = [["Passwords", KeyRound], ["Ad blocker", ShieldCheck], ["Translate", Languages], ["Price alerts", Tag], ["Dark pages", Moon]] as const;

/** Extensions turning on one after another. */
export function ExtensionsLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(900, 5);
  const step = tick % 10;
  return (
    <Live says="Five Chrome extensions turned on in Misty’s browser, one after another.">
      <div ref={ref} className="live-lines">
        {EXTENSIONS.map(([name, Icon], index) => (
          <div key={name} className="live-row"><Icon aria-hidden className="size-4" /><Text size="control" tone={step > index ? "bright" : "muted"} className="flex-1">{name}</Text><Switch checked={step > index} aria-label={name} /></div>
        ))}
      </div>
    </Live>
  );
}

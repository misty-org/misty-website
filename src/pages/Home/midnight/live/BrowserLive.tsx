import { AgentPulse, Button, Surface, Text } from "@misty-ui/desktop";
import { ArrowLeft, ArrowRight, Package, RotateCw, Store } from "lucide-react";
import { Live } from "../Bento";
import { useStillLive, useTicks } from "../useLive";
import { Face } from "./demo";
import { Shop } from "./Shop";
import { Typed } from "./Typed";

/** Two tabs a person opened, then the one their agent works in. */
const TABS = [
  ["Orders", <Package key="orders" aria-hidden />], ["Mug ideas", <Store key="mugs" aria-hidden />],
  ["Checkout", <Face key="checkout" who="Claude Code" size="xs" />],
] as const;

/** The browser, where an agent fills in the shop's checkout, with the glow the app draws around a page an agent works in. */
export function BrowserLive() {
  const frozen = useStillLive();
  const [ref, tick] = useTicks<HTMLDivElement>(1000, 3);
  return (
    <Live says="Misty’s browser. Ana’s own tabs sit next to the one Claude Code opened, where it tries the shop’s checkout. She can take over.">
      <div ref={ref} className="live-browser">
        <div className="live-tabs">
          {TABS.map(([name, icon]) => {
            const open = name === "Checkout";
            return <Surface key={name} tone={open ? "active" : "none"} radius="lg">{icon}<Text size="control" tone={open ? "bright" : "muted"}>{name}</Text></Surface>;
          })}
        </div>
        <div className="live-address">
          <ArrowLeft aria-hidden /><ArrowRight aria-hidden /><RotateCw aria-hidden />
          <Surface tone="card" edge="field" radius="lg"><Text size="control"><Typed text="harbor.shop/checkout" speed={40} /></Text></Surface>
          <Button size="sm">Take over</Button>
        </div>
        <div className="live-page"><Shop step={(tick % 7) - 1} />{!frozen && <AgentPulse kind="glow" tones={["orange"]} />}</div>
      </div>
    </Live>
  );
}

import { useState } from "react";
import { ArrowLeft, ArrowRight, Hand, Lock, MousePointer2, RotateCw } from "lucide-react";
import { AgentPulse } from "@misty/ui/display/AgentPulse";
import { Button } from "@misty/ui/controls/Button";
import { IconButton } from "@misty/ui/controls/IconButton";
import { Mark } from "@misty/ui/icons/Mark";
import type { SceneProps } from "../shared";

// Where the agent's pointer goes, as a share of the page.
const PATH = [
  { at: 0, x: 74, y: 80 },
  { at: 0.12, x: 30, y: 47 },
  { at: 0.28, x: 30, y: 63 },
  { at: 0.42, x: 80, y: 42 },
  { at: 0.56, x: 77, y: 77 },
];

export function BrowserScene({ t, live }: SceneProps) {
  const [choice, setChoice] = useState<null | "me" | "agent">(null);
  const [paid, setPaid] = useState(false);
  const mine = choice ? choice === "me" : t > 0.68;
  const spot = PATH.findLast((one) => t >= one.at)!;
  return (
    <div className="web">
      <div className="web-tabs">
        <span data-on><i className="web-dot" /> Harbor Coffee</span><span><Mark of="github" size={14} /> New checkout page</span><span><Mark of="figma" size={14} /> Checkout design</span>
      </div>
      <div className="web-bar">
        <IconButton label="Back"><ArrowLeft /></IconButton><IconButton label="Forward" disabled><ArrowRight /></IconButton><IconButton label="Reload"><RotateCw /></IconButton>
        <p><Lock size={14} /> preview.harbor.example/checkout</p>
      </div>
      <div className="web-page">
        <div className="shop">
          <div className="shop-form">
            <h3>Checkout</h3>
            <label>Email<input readOnly={!mine} tabIndex={live ? 0 : -1} defaultValue="" placeholder={t > 0.2 ? "sam@harbor.example" : ""} data-filled={t > 0.2 || undefined} /></label>
            <label>Address<input readOnly={!mine} tabIndex={live ? 0 : -1} defaultValue="" placeholder={t > 0.36 ? "12 Quay Street, Bristol" : ""} data-filled={t > 0.36 || undefined} /></label>
            <div className="shop-ship"><span data-on={t < 0.48 || undefined}>Standard, free</span><span data-on={t >= 0.48 || undefined}>Next day, $6</span></div>
          </div>
          <div className="shop-order">
            <div className="shop-item"><i /><p><b>Morning blend</b><br />2 bags</p><span>$28</span></div>
            <dl><dt>Items</dt><dd>$28</dd><dt>Shipping</dt><dd>{t >= 0.48 ? "$6" : "Free"}</dd><dt>Tax</dt><dd>$3</dd><dt>Total</dt><dd><b>{t >= 0.48 ? "$37" : "$31"}</b></dd></dl>
            <button type="button" tabIndex={live ? 0 : -1} onClick={() => mine && setPaid(true)}>{paid ? "Test order placed" : "Place test order"}</button>
          </div>
        </div>
        {!mine && <AgentPulse kind="glow" tones={["amber"] as never} />}
        <div className="pointer" data-mine={mine || undefined} style={{ left: `${mine ? 86 : spot.x}%`, top: `${mine ? 62 : spot.y}%` }}>
          <MousePointer2 size={22} /><span>{mine ? "You" : "Claude Code"}</span>
        </div>
        <div className="web-hand">
          {mine ? <><Hand size={17} /> You're in control. The agent is waiting.</> : <><Mark of="engine:claude" size={17} /> Claude Code is testing the checkout</>}
          <Button size="sm" variant={mine ? undefined : "primary"} onClick={() => setChoice(mine ? "agent" : "me")}>{mine ? "Hand it back" : "Take over"}</Button>
        </div>
      </div>
    </div>
  );
}

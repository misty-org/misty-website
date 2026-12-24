import { useState } from "react";
import { FileText, Hash, MicOff, MonitorUp, PenTool, Presentation, Sheet, Video } from "lucide-react";
import type { ReactNode } from "react";
import { CallBar, CallControl, CallLeave, CallStage, CallTile } from "@misty/ui/patterns/call/CallStage";
import { ChannelMessage, ChannelMessageText, ChannelReactions, ReactionChip } from "@misty/ui/patterns/channel/ChannelMessage";
import { IconButton } from "@misty/ui/controls/IconButton";
import { Face } from "../shared";

type Tone = "red" | "green" | "blue";
const Flag = ({ name, tone }: { name: string; tone: Tone }) => <span className="flag" data-tone={tone}>{name}</span>;
export const Says = ({ name, tone, time, after, children }: { name: string; tone: Tone; time: string; after?: ReactNode; children: ReactNode }) => (
  <ChannelMessage name={name} avatar={<Face size="lg" name={name} tone={tone} />} time={`${time} AM`} dateTime={`2026-12-23T0${time}:00Z`} after={after}><ChannelMessageText>{children}</ChannelMessageText></ChannelMessage>
);

/** The conversation the whole story starts from. */
export const Channel = ({ t, end }: { t: number; end?: ReactNode }) => (
  <div className="channel">
    <header><Hash size={15} /> <b>launch</b></header>
    <Says name="Ana" tone="red" time="9:40">People leave when shipping shows up at the end. Can we show it sooner?</Says>
    {t > 0.2 && <Says name="Lee" tone="blue" time="9:43">Yes please. Support hears about it every week.</Says>}
    {t > 0.45 && <Says name="Sam" tone="green" time="9:52" after={t > 0.6 ? <ChannelReactions><ReactionChip emoji="🎉" count={2} mine onToggle={() => undefined} /></ChannelReactions> : undefined}>On it. I've started a page, come and add to it.</Says>}
    {end}
    <div className="team-box">Message #launch</div>
  </div>
);

const LINE = "Pay without an account, and see shipping and tax before you order.";
export const Page = ({ t }: { t: number }) => (
  <article className="doc">
    <h3>A simpler checkout<Flag name="Ana" tone="red" /></h3>
    <p>{LINE.slice(0, Math.round(Math.min(1, Math.max(0, t - 0.4) / 0.5) * LINE.length))}<Flag name="Sam" tone="green" /></p>
    <ul><li>Shipping shown before you pay</li><li>One page instead of four</li><li>Works on every phone</li></ul>
  </article>
);

const KINDS = [
  { id: "board", name: "Launch plan", icon: PenTool },
  { id: "doc", name: "Launch notes", icon: FileText },
  { id: "sheet", name: "Budget", icon: Sheet },
  { id: "slides", name: "Launch talk", icon: Presentation },
] as const;
const CELLS = [["", "A", "B", "C"], ["1", "Item", "Planned", "Spent"], ["2", "Photos", "$400", "$380"], ["3", "Ads", "$900", "$610"], ["4", "Printing", "$250", "$245"], ["5", "Total", "$1,550", "$1,235"], ["6", "", "", ""], ["7", "", "", ""], ["8", "", "", ""]];

export function Pages() {
  const [kind, setKind] = useState<(typeof KINDS)[number]["id"]>("board");
  return (
    <div className="team-page">
      <div className="team-tabs">{KINDS.map((one) => <button key={one.id} data-on={kind === one.id || undefined} onClick={() => setKind(one.id)}><one.icon size={15} /> {one.name}</button>)}</div>
      <div className="sheet-area">
        {kind === "doc" && <Page t={1} />}
        {kind === "sheet" && (
          <table className="cells"><tbody>{CELLS.map((row, y) => (
            <tr key={y}>{row.map((cell, x) => <td key={x} data-on={(y === 3 && x === 3) || undefined}>{cell}{y === 3 && x === 3 && <Flag name="Lee" tone="blue" />}</td>)}</tr>
          ))}</tbody></table>
        )}
        {kind === "slides" && <div className="slide"><small>Harbor, January launch</small><h3>Checkout in one page, not four</h3><div><i /><i /><i /><i data-big /></div><Flag name="Ana" tone="red" /></div>}
        {kind === "board" && (
          <div className="board">
            <span style={{ left: "7%", top: "13%" }} data-tone="amber">Preview site</span><span style={{ left: "41%", top: "36%" }} data-tone="green">Launch day</span><span style={{ left: "68%", top: "66%" }} data-tone="violet">Say thanks</span>
            <svg viewBox="0 0 400 300" preserveAspectRatio="none"><path d="M108 66c60 0 70 20 88 50M270 142c40 8 60 26 70 58" /></svg>
            <b style={{ left: "52%", top: "57%" }}><Flag name="Lee" tone="blue" /></b><b style={{ left: "20%", top: "44%" }}><Flag name="Sam" tone="green" /></b>
          </div>
        )}
      </div>
    </div>
  );
}

export const Call = ({ people = 4, share }: { people?: number; share?: ReactNode }) => (
  <div className="team-call">
    <CallStage>
      <CallTile name="Ana" speaking face={<Face size="lg" name="Ana" tone="red" />} />
      <CallTile name="Sam" face={<Face size="lg" name="Sam" tone="green" />} />
      {people > 2 && <CallTile name="Lee" muted face={<Face size="lg" name="Lee" tone="blue" />} />}
      {people > 2 && <CallTile name="Mia" face={<Face size="lg" name="Mia" tone="violet" />} />}
    </CallStage>
    <CallBar>
      <CallControl label="Unmute" off><MicOff /></CallControl><CallControl label="Turn camera off"><Video /></CallControl>
      <span className="share"><IconButton label="Share screen"><MonitorUp /></IconButton>{share}</span><CallLeave onClick={() => undefined} />
    </CallBar>
  </div>
);

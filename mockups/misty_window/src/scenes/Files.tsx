import { useState, type ReactNode } from "react";
import { FileText, Folder, MapPin, Presentation, Sheet } from "lucide-react";
import { ColumnBrowser, type ColumnBrowserColumn, type ColumnBrowserRow } from "@misty/ui/patterns/ColumnBrowser";
import { TagDots } from "@misty/ui/display/TagDot";

const row = (id: string, icon: ReactNode, folder = false, color?: number): ColumnBrowserRow =>
  ({ id, label: id, icon, folder, marks: color ? <TagDots tags={[{ name: "Launch", color }] as never} /> : undefined }) as ColumnBrowserRow;
const TREE: Record<string, ColumnBrowserRow[]> = {
  home: [row("Documents", <Folder />, true), row("Launch", <Folder />, true, 7), row("Movies", <Folder />, true), row("Pictures", <Folder />, true), row("Projects", <Folder />, true)],
  Launch: [row("Photos", <Folder />, true), row("Budget.xlsx", <Sheet />, false, 2), row("Launch talk.pptx", <Presentation />), row("Notes.md", <FileText />, false, 7), row("Press list.csv", <Sheet />)],
  Photos: [row("Harbor at dawn.jpg", <MapPin />), row("Roastery.jpg", <MapPin />), row("Team.jpg", <MapPin />)],
};
const SHOTS = [
  ["#f3a26b", "#7a4a63", "#33253c"], ["#8fc6c9", "#3e7f86", "#1f4650"], ["#f5cf8b", "#c98a4b", "#6b4630"], ["#b6a7e6", "#6a5ba8", "#2f2a55"],
  ["#f1b7a4", "#bb6a63", "#5d2f3a"], ["#a9d39b", "#5c9560", "#2b5138"], ["#9dbfe8", "#5480b8", "#263f68"], ["#f7dcb0", "#dc9a78", "#80505a"],
];
export const Shot = ({ of: [sky, far, near] }: { of: string[] }) => (
  <svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="120" height="80" fill={sky} /><circle cx="86" cy="24" r="9" fill="#fff" opacity=".75" />
    <path d="M0 50C30 30 50 44 70 48S104 36 120 44V80H0Z" fill={far} /><path d="M0 66C28 54 60 66 80 62S108 58 120 62V80H0Z" fill={near} />
  </svg>
);

export const Photos = () => (
  <div className="files-photos">
    <div className="shots">{SHOTS.map((shot, i) => <figure key={i}><Shot of={shot} /></figure>)}</div>
    <div className="map">
      <svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path className="map-land" d="M-10 -10H250C262 40 226 66 236 104S300 150 286 204 210 250 222 306 292 372 280 440H-10Z" />
        <path className="map-road" d="M-10 90C80 104 150 60 236 104M60 440C70 320 150 250 286 204M120 -10C110 120 180 210 222 306" />
      </svg>
      {[[52, 23, 4], [63, 48, 2], [36, 60, 6]].map(([x, y, n], i) => <span key={i} style={{ left: `${x}%`, top: `${y}%` }}><Shot of={SHOTS[i * 2]!} /><b>{n}</b></span>)}
    </div>
  </div>
);

export function Columns() {
  const [path, setPath] = useState(["Launch", "Photos"]);
  const columns: ColumnBrowserColumn[] = [{ id: "home", rows: TREE.home!, selected: path.slice(0, 1) }];
  path.forEach((id, i) => TREE[id] && columns.push({ id, rows: TREE[id], selected: path.slice(i + 1, i + 2) }));
  return <div className="files-columns"><ColumnBrowser label="Files" columns={columns} onSelect={(column, id) => setPath([...path.slice(0, column), id])} onOpen={() => undefined} /></div>;
}

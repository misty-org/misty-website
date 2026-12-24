import { Blocks, CodeXml, Folder, Globe, LibraryBig, List, MessagesSquare, PanelsTopLeft } from "lucide-react";
import type { ReactNode } from "react";
import "./misty_window.css";

/** The app's rail, top to bottom, by the place each icon opens. */
const RAIL = {
  work: PanelsTopLeft, editor: CodeXml, tasks: List, hub: Blocks, spaces: MessagesSquare, library: LibraryBig, browser: Globe,
  files: Folder,
};

/** A drawing of the Misty app, open at one place in its rail. The home page's pictures put their own panes inside it. */
export function MistyWindow({ title, place, label, className, children }: {
  title: string; place: keyof typeof RAIL; label: string; className: string; children: ReactNode;
}) {
  return (
    <div className={`mist-hero-screenshot misty-window ${className}`} role="img" aria-label={label}>
      <div className="misty-window-top"><i /><i /><i /><span>{title}</span></div>
      <div className="misty-window-panes">
        <div className="misty-window-rail">
          {Object.entries(RAIL).map(([id, Icon]) => <span key={id} data-on={id === place || undefined}><Icon size={18} /></span>)}
        </div>
        {children}
      </div>
    </div>
  );
}

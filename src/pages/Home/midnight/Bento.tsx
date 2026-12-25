import type { ReactNode } from "react";
import "./bento.css";
import "./live.css";

/** Something from the app that runs by itself. Nobody can click into it, and `says` describes it to screen readers. */
export function Live({ says, className, children }: { says: string; className?: string; children: ReactNode }) {
  return <div role="img" aria-label={says} className={className}><div inert className="live-inner">{children}</div></div>;
}

import { useEffect, useState } from "react";
import { useStillLive } from "../use_live";

/** Text that types itself once, a few letters at a time. When still, shows the complete text immediately. */
export function Typed({ text, speed = 22 }: { text: string; speed?: number }) {
  const frozen = useStillLive();
  const still = frozen || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [shown, setShown] = useState(still ? text.length : 0);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setShown(now => {
      if (now >= text.length) clearInterval(timer);
      return now + 1;
    }), speed);
    return () => clearInterval(timer);
  }, [text, speed, still]);
  if (still) return <>{text}</>;
  // The rest keeps its room, so nothing jumps while it types.
  return <>{text.slice(0, shown)}<span className="invisible">{text.slice(shown)}</span></>;
}

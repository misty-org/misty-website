import { BotCrew } from "./work/BotCrew";
import { DeviceScroll } from "./work/DeviceScroll";
import "./work.css";

/** The Work chapter: the same agents on every device, then Bots handing work to them. `work/recordings.ts` lists what to record for it. */
export function WorkChapter() {
  return <><DeviceScroll /><BotCrew /></>;
}

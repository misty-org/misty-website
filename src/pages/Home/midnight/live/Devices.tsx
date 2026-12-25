import { Recording } from "../Recording";

/** Misty on an iPad and an iPhone, side by side. */
export function Devices() {
  return (
    <div className="devices">
      <div data-device="tablet"><span><Recording
        name="devices-ipad" width={1584} height={1092}
        alt="Misty on an iPad. The team talks about the new checkout in the launch channel as their messages arrive."
      /></span></div>
      <div data-device="phone"><span><Recording
        name="devices-iphone" width={756} height={1644}
        alt="Misty on an iPhone. Ana tells Claude Code to keep the menu open. It edits two files on their computer and the tests pass."
      /></span></div>
    </div>
  );
}

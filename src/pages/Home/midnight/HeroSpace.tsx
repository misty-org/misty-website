import "./hero_space.css";
import { Recording } from "./Recording";

/** The hero's picture: one recording of the app, as wide as the page's column. */
export function HeroSpace() {
  return (
    <div className="mist-container hero-video">
      <Recording
        name="hero-mac" width={1920} height={1022}
        alt="Misty on a computer. Ana asks Claude Code to show shipping before people pay. It edits three files, runs the tests, and the changes open beside the chat."
      />
    </div>
  );
}

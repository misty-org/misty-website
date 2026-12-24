import { useState } from "react";
import type { ReactNode } from "react";
import "./work_chapter.css";

const SHOTS = "/screenshots/home";

/** Captures of the real app. The Toolkit panel is shown one tool at a time, the way the app shows it. */
const TOOLS = [
  { name: "Changes", file: "toolkit-changes.webp", alt: "The Changes panel with three edited files and the lines the agent added and removed." },
  { name: "Files", file: "toolkit-files.webp", alt: "A project file with the agent’s edits marked, and Keep and Undo buttons beside each one." },
  { name: "Terminal", file: "toolkit-terminal.webp", alt: "A terminal in the project folder where all seven tests passed." },
];

function Tile({ name, title, text, children }: { name: string; title: string; text: string; children: ReactNode }) {
  return (
    <article className={`work-tile work-tile-${name}`}>
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </article>
  );
}

function Toolkit() {
  const [open, setOpen] = useState(TOOLS[0].name);
  return (
    <div className="work-toolkit">
      <div className="work-tools" role="group" aria-label="Agent toolkit">
        {TOOLS.map(({ name }) => (
          <button key={name} type="button" aria-pressed={name === open} onClick={() => setOpen(name)}>{name}</button>
        ))}
      </div>
      {TOOLS.map(({ name, file, alt }) => (
        <img key={name} src={`${SHOTS}/${file}`} alt={alt} width={1143} height={890} loading="lazy" decoding="async" hidden={name !== open} />
      ))}
    </div>
  );
}

/** How Misty sorts agents: the ones that work in a project with their toolkit beside them, and Bots with a lasting job. */
export function WorkChapter() {
  return (
    <section id="work" className="mist-section" aria-labelledby="work-title" data-mist-scene>
      <div className="mist-container">
        <div className="work-words" data-reveal>
          <h2 id="work-title">Workspace agents and Bots</h2>
        </div>

        <div className="work-bento" data-reveal-stagger>
          <Tile name="agents" title="Workspace agents" text="Each project is a workspace. Split it into threads, and run as many agents as you want in each one.">
            <div className="work-window">
              <img
                src={`${SHOTS}/work-window.webp`} width={2640} height={1407} loading="lazy" decoding="async"
                alt="The storefront project in Misty. Four threads are listed on the left with two agents waiting for an answer and one working. Claude Code explains a finished change in the middle, and the edited code is open on the right."
              />
            </div>
          </Tile>

          <Tile name="toolkit" title="Agent toolkit" text="Changes, browser, files and terminal open right beside the chat.">
            <Toolkit />
          </Tile>

          <Tile name="bots" title="Bots" text="Tell a Bot its job once. It works on a schedule or when you ask, and keeps everything in one chat.">
            <img
              className="work-new-bot" src={`${SHOTS}/new-bot.webp`} width={1024} height={1150} loading="lazy" decoding="async"
              alt="Setting up a Bot named Scout. Its job is to read the support channel and open GitHub issues, and draft replies."
            />
          </Tile>
        </div>
      </div>
    </section>
  );
}

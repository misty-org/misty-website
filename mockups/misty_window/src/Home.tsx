import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, ChevronDown, FileText, GitBranch, Mic, ShieldCheck } from "lucide-react";
import { AppRail } from "@misty/ui/navigation/AppRail";
import { Blocks, CodeXml, Folder, Globe, LibraryBig, List, MessagesSquare, PanelsTopLeft } from "lucide-react";
import { Button } from "@misty/ui/controls/Button";
import { BotIcon } from "@misty/ui/icons/BotIcon";
import { Mark } from "@misty/ui/icons/Mark";
import { ToolLines, ToolList, ToolRow } from "@misty/ui/patterns/ToolTimeline";
import { Landscape } from "./Sky";
import { onScrollFrame, useSeen } from "./scroll";
import { Picture, usePlay, Window } from "./shared";
import { APPLE, WINDOWS } from "./links";
import { Icon, toPart } from "./Nav";
import { Call, Channel, Page, Pages, Says } from "./scenes/Together";
import { Work } from "./scenes/Work";
import { EditorScene } from "./scenes/EditorScene";
import { BrowserScene } from "./scenes/BrowserScene";
import { Ship } from "./scenes/Ship";
import { Phone } from "./scenes/Phone";
import { Columns, Photos } from "./scenes/Files";

const Downloads = () => (
  <div className="downloads">
    <button className="cta"><Icon path={APPLE} /> Download for macOS</button>
    <button className="cta cta-quiet"><Icon path={WINDOWS} size={14} /> Windows</button>
  </div>
);

const RAIL = [["Work", <PanelsTopLeft />], ["Editor", <CodeXml />], ["Tasks", <List />], ["Hub", <Blocks />], ["Chats", <MessagesSquare />], ["Library", <LibraryBig />], ["Browser", <Globe />], ["Files", <Folder />]] as const;
const rail = RAIL.map(([label, icon]) => ({ id: label, label, icon, active: label === "Work", onSelect: () => undefined }));

/** The promise in one picture: people on the left, an agent on the right, one window. */
function Hero() {
  const shot = useRef<HTMLDivElement>(null);
  const t = usePlay(shot, 7);
  return (
    <section className="hero">
      <Landscape hour="dusk" />
      <div className="wrap hero-row">
        <div className="hero-words">
          <h1>The workspace for you, your agents and your team</h1>
          <p>Run Claude Code, Codex and other coding agents on your own computer, in the same window as your code, your browser and the people you work with.</p>
          <Downloads />
          <small>Your phone keeps you in the loop when you step away.</small>
        </div>
        <div className="hero-shot" ref={shot}>
          <Window title="Harbor" w={980} h={570}>
            <AppRail side="left" items={rail} pinned={RAIL.map(([label]) => label)} onPinnedChange={() => undefined} />
            <Channel t={0.2 + t} end={t > 0.7 ? <Says name="Ana" tone="red" time="9:58">Added the part about shipping. This is so much simpler.</Says> : undefined} />
            <section className="pane solo">
              <header><Mark of="engine:claude" size={17} /><b>New checkout page</b><span className="branch"><GitBranch size={13} /> checkout</span></header>
              <div className="pane-body"><div>
                <p className="ask">Build the page we planned in #launch</p>
                <ToolList label="What the agent did">
                  <li><ToolRow name="Read" target="A simpler checkout" state="done" /></li>
                  {t > 0.3 && <li><ToolRow name="Edited" target="Checkout.tsx" state={t < 0.5 ? "running" : "done"} meta={<ToolLines added={84} removed={31} />} /></li>}
                  {t > 0.55 && <li><ToolRow name="Ran" target="npm test" state={t < 0.75 ? "running" : "done"} /></li>}
                </ToolList>
                {t > 0.8 && <p className="say">The new page is ready to try. Shipping and tax now show from the start.</p>}
              </div></div>
              <p className="pane-box">Ask for anything else <ArrowUp size={16} /></p>
            </section>
          </Window>
        </div>
      </div>
    </section>
  );
}

const ENGINES = [["claude", "Claude Code"], ["codex", "Codex"], ["agy", "Antigravity"], ["grok", "Grok CLI"], ["gemini", "Gemini CLI"]];
const Promise = () => (
  <section className="promise">
    <div className="wrap">
      <div className="engines"><p>Bring the agents you already use</p><ul>{ENGINES.map(([id, name]) => <li key={id}><Mark of={`engine:${id}`} size={18} />{name}</li>)}</ul></div>
      <div className="promise-row">
        <h2>Agents can do the work. Everything around it is still scattered.</h2>
        <div>
          <p>You start the agent in a terminal, read its changes in an editor, try them in a browser, then tell everyone in a chat app. Your team sees the result and none of the thinking.</p>
          <p>Misty puts all of that in one window, and gives your team a place in it.</p>
        </div>
      </div>
    </div>
  </section>
);

type Step = { id: string; time: string; short: string; title: string; line: string; picture: ReactNode; more: [string, string][] };
const STEPS: Step[] = [
  {
    id: "talk", time: "9:40", short: "Talk it over", title: "It starts as a conversation",
    line: "Ana notices that shoppers leave when shipping shows up late. The team settles on something better, and writes it down on a page they can all edit at once.",
    picture: (
      <Picture hour="dawn" shift={60} seconds={7}>{(t) => <>
        <Window title="Chats" w={470} h={450} className="at-talk"><Channel t={t} /></Window>
        <Window title="A simpler checkout" w={440} h={320} className="at-page"><Page t={t} /></Window>
      </>}</Picture>
    ),
    more: [["Channels", "Threads, reactions, direct messages and groups."], ["Calls", "Voice, video and screen sharing for up to eight."], ["Pages", "Docs, sheets, slides and whiteboards."]],
  },
  {
    id: "agents", time: "10:15", short: "Hand it over", title: "Your agents take it from there",
    line: "Sam gives that page to Claude Code, and hands three smaller jobs to other agents. Each one works in its own copy of the project, so they stay out of each other's way.",
    picture: <Picture hour="morning" shift={420} seconds={9}>{(t) => <Window title="Work" w={900} h={490} className="at-work"><Work t={t} live /></Window>}</Picture>,
    more: [["Your sign-ins", "Agents run on your computer, under your own accounts."], ["Your say", "When one needs a yes, it stops and waits for you."], ["A queue", "Line up what's next while an agent is busy."]],
  },
  {
    id: "changes", time: "11:30", short: "Read the changes", title: "Keep the edits you like",
    line: "Changes land in the real file, marked line by line. Keep the good ones, undo the rest, and ask for something different without leaving the code.",
    picture: <Picture hour="noon" shift={180} seconds={8}>{(t) => <Window title="Editor" w={860} h={600} className="at-editor"><EditorScene t={t} live /></Window>}</Picture>,
    more: [["A full editor", "Language help for TypeScript, Python, Rust and Go."], ["Terminals", "They keep running after you close the window."], ["Git", "Rebase or reset, with a saved point to return to."]],
  },
  {
    id: "browser", time: "1:20", short: "Try it", title: "Try it in the same browser",
    line: "Claude Code opens the preview and goes through the checkout like a customer would. Sam takes the pointer when something looks off, then hands it back.",
    picture: <Picture hour="gold" shift={340} seconds={9}>{(t) => <Window title="Browser" w={920} h={512} className="at-browser"><BrowserScene t={t} live /></Window>}</Picture>,
    more: [["Take over", "One click makes the agent wait."], ["Chrome extensions", "Bring the ones you rely on."], ["On Mac today", "Misty's own browser is on Mac only for now."]],
  },
  {
    id: "ship", time: "3:45", short: "Ship it", title: "One yes, and it's merged",
    line: "The task, the pull request and its checks sit together, so anyone can see what's ready. Ana reads it, approves it, and the work goes in.",
    picture: <Picture hour="dusk" shift={250} seconds={8}>{(t) => <Window title="Tasks" w={1040} h={520} className="at-ship"><Ship t={t} live /></Window>}</Picture>,
    more: [["Tasks", "One board for the people and the agents."], ["Reviews", "Comments and checks beside the code."], ["Repositories", "Link projects from GitHub or GitLab."]],
  },
  {
    id: "phone", time: "6:10", short: "Step away", title: "Answer from the train",
    line: "One question is left: when should it go live? Sam answers from a phone, and the agent carries on at the desk.",
    picture: (
      <Picture hour="night" shift={120} seconds={8}>{(t) => <>
        <Window title="Work" w={900} h={570} className="at-desk"><Work t={1} live={false} /></Window>
        <Phone t={t} />
      </>}</Picture>
    ),
    more: [["Questions and plans", "Read them and answer from anywhere."], ["Trusted devices", "A new device needs a yes from one you trust."], ["No surprises", "If a computer is offline, its work waits for it."]],
  },
];

/** The heart of the page. The list on the left keeps your place while the day goes by on the right. */
function Story() {
  const list = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);
  useEffect(
    () =>
      onScrollFrame(() => {
        const line = innerHeight * 0.45;
        [...(list.current?.children ?? [])].forEach((node, i) => {
          const box = node.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (line - box.top) / box.height));
          document.getElementById(`stop-${i}`)?.style.setProperty("--p", p.toFixed(3));
          if (box.top <= line && box.bottom > line) setNow(i);
        });
      }),
    [],
  );
  return (
    <section className="story" id="story">
      <div className="wrap">
        <div className="story-head">
          <h2>Follow one piece of work</h2>
          <p>Harbor is a small coffee shop with a checkout that needs fixing. This is their Wednesday in Misty.</p>
        </div>
        <div className="story-row">
          <nav className="stops" aria-label="The day, step by step">
            {STEPS.map((step, i) => <button key={step.id} id={`stop-${i}`} aria-current={i === now ? "step" : undefined} onClick={() => toPart(step.id)}><time>{step.time}</time>{step.short}</button>)}
          </nav>
          <div ref={list}>
            {STEPS.map((step) => (
              <article key={step.id} id={step.id} className="step">
                <time>{step.time}</time>
                <h3>{step.title}</h3>
                <p>{step.line}</p>
                {step.picture}
                <dl>{step.more.map(([name, line]) => <div key={name}><dt>{name}</dt><dd>{line}</dd></div>)}</dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Buddy() {
  const shot = useRef<HTMLDivElement>(null);
  const seen = useSeen(shot, "-30%");
  return (
    <section className="buddy" id="buddy">
      <div className="wrap buddy-row">
        <div>
          <h2>Stuck? Ask out loud.</h2>
          <p>Hold a key and talk to Buddy. It looks at your screen, answers, and draws around the thing you're looking for.</p>
        </div>
        <div className="buddy-shot" ref={shot} data-seen={seen || undefined}>
          <Window title="Lounge" w={600} h={370}><Call people={2} share={<svg className="scribble" viewBox="0 0 80 60" aria-hidden="true"><path pathLength={1} d="M44 5C18 2 5 14 6 31s18 25 38 23 32-14 30-28S56 4 34 8" /></svg>} /></Window>
          <div className="buddy-says"><Mic size={16} /><p><span>How do I share my screen?</span>It's this button, next to your camera.</p></div>
        </div>
      </div>
    </section>
  );
}

const PLACES = ["MacBook Pro", "Studio PC", "Google Drive", "OneDrive", "Dropbox", "Amazon S3", "WebDAV", "SFTP"];
function Rest() {
  const [posted, setPosted] = useState(false);
  const [map, setMap] = useState(true);
  return (
    <section className="rest">
      <div className="wrap">
        <h2 className="big">And everything else the day needs</h2>
        <article id="pages">
          <h3>Write it together</h3>
          <p>Docs, sheets, slides and whiteboards open beside the conversation. Word, Excel and PowerPoint files open there too.</p>
          <Picture hour="morning" shift={40} className="wide">{() => <>
            <Window title="Library" w={860} h={470} className="at-pages"><Pages /></Window>
            <Window title="Lounge" w={400} h={330} className="at-call"><Call /></Window>
          </>}</Picture>
        </article>
        <article id="files">
          <h3>Find any file, wherever it is</h3>
          <p>Your computers and your cloud drives, side by side. Browse them, tag them, or look for a photo by where you took it.</p>
          <div className="split">
            <Picture hour="gold" shift={90}>{() => (
              <Window title="Files" w={760} h={500} className="at-files">
                <div className="files-main">
                  <div className="files-bar"><b>{map ? "Photos" : "MacBook Pro"}</b><span><button data-on={!map || undefined} onClick={() => setMap(false)}>Columns</button><button data-on={map || undefined} onClick={() => setMap(true)}>Photos and map</button></span></div>
                  {map ? <Photos /> : <Columns />}
                </div>
              </Window>
            )}</Picture>
            <ul className="places">{PLACES.map((place) => <li key={place}>{place}</li>)}</ul>
          </div>
        </article>
        <article id="bots">
          <h3>Give the repeat jobs to a Bot</h3>
          <p>A Bot is an agent with a name and one job. Teammates can ask yours for help, and its answer goes out only after you've read it.</p>
          <div className="split split-turned">
            <div className="portrait"><BotIcon seed="scout" variant="teal-squircle" size={168} /><p><b>Scout</b>Answers questions about releases</p></div>
            <Picture hour="night" shift={420}>{() => (
              <Window title="# launch" w={600} h={360} className="at-bot">
                <div className="bot-chat">
                  <p className="ask">@Scout when does the new checkout go live?</p>
                  <div className="bot-draft"><BotIcon seed="scout" variant="teal-squircle" size={30} /><p>Friday morning. The launch notes have the full list of changes.</p></div>
                  <p className="bot-file"><FileText size={15} /> Launch notes</p>
                  <footer>{posted ? <><ShieldCheck size={16} /> Posted to #launch</> : <><span>Only you can see this draft</span><Button variant="primary" onClick={() => setPosted(true)}>Post reply</Button></>}</footer>
                </div>
              </Window>
            )}</Picture>
          </div>
        </article>
      </div>
    </section>
  );
}

const YOURS = [
  ["Your agents answer only to you", "Nobody else can start, steer or approve them, even in a Space you share."],
  ["They run on your computers", "Under your own sign-ins. Misty's server never runs an agent."],
  ["Work stays where you put it", "You choose the computer. Misty never moves a job by itself."],
  ["The code is open", "Read it, change it, or run the whole server yourself."],
];
const ALL = [
  ["Agents", "Agents side by side, split panes, a prompt queue, plans before code, skills, MCP servers, usage for each engine, Bots, Buddy"],
  ["Code", "An editor, language help, terminals that stay open, worktrees, Git you can undo, pull requests, projects over SSH, phone simulators"],
  ["Team", "Channels, threads, direct messages, voice and video, screen sharing, docs, sheets, slides, whiteboards, a task board"],
  ["Yours", "Files, a photo map, tags, albums, a duplicate finder, a browser, Chrome extensions, dictation, themes"],
];
const Yours = () => (
  <section className="yours" id="yours">
    <div className="wrap">
      <div className="side-by-side">
        <h2>You stay in charge</h2>
        <dl>{YOURS.map(([name, line]) => <div key={name}><dt>{name}</dt><dd>{line}</dd></div>)}</dl>
      </div>
      <div className="side-by-side" id="everything">
        <h2>Everything in Misty</h2>
        <dl className="index">{ALL.map(([name, line]) => <div key={name}><dt>{name}</dt><dd>{line}.</dd></div>)}</dl>
      </div>
      <div className="side-by-side" id="questions">
        <div><h2>Questions</h2><p>Something else? Ask on <a href="https://discord.gg/B5WgSw6uX" target="_blank" rel="noreferrer">Discord</a>.</p></div>
        <div>{QUESTIONS.map(([q, a]) => <details key={q}><summary>{q}<ChevronDown size={16} /></summary><p>{a}</p></details>)}</div>
      </div>
    </div>
  </section>
);
const QUESTIONS = [
  ["Which AI models can I use?", "Sign in to your engine with the plan you already have, or give Claude Code or Codex an API key through a provider such as OpenRouter. You pick a model for each job."],
  ["Can other people use my agents?", "No. Your agents belong to you, and nobody else can start, steer or stop them. You work together through your Space: its channels, tasks and shared documents, which your agents can edit for you."],
  ["Can an agent act without asking me?", "Only as far as its mode allows. Misty has four modes: Supervised, Accept edits, Plan and Full access. When an agent asks for approval, it waits until you answer, and you can stop it at any point."],
  ["Can Misty read my data?", "Agents run on your computer, and their conversations stay there. A Misty server stores your account details, your Spaces with their messages, tasks and documents, a list of your agents and chats, and saved memory. Nothing is end-to-end encrypted, so whoever runs the server can read what it stores. That's us on Misty Cloud, or you on your own server."],
  ["Do my files go through your servers?", "A file is stored on the server only when you or your agent share it in a Space. Opening files on another of your computers passes them through the server, which doesn't keep them."],
  ["Which computers does Misty run on?", "Mac and Windows. Misty's own browser is on Mac only for now."],
];

const Closing = () => (
  <section className="closing" id="download">
    <Landscape hour="dawn" />
    <div className="wrap"><h2>Bring one piece of work.<br />See where the day goes.</h2><Downloads /></div>
  </section>
);

export const Home = () => <main className="home"><Hero /><Promise /><Story /><Buddy /><Rest /><Yours /><Closing /></main>;

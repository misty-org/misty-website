import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { SiteLink } from "@/components/SiteLink";
import { DISCORD_URL } from "@/lib/site";
import "./faq.css";

type Faq = { q: string; a: ReactNode };
const START: Faq[] = [
  {
    q: "Is Misty free?",
    a: <>Yes. Misty is free and open source under the GNU AGPL-3.0, with every feature included, on Misty Cloud or your own server. Plus and Pro add storage, every Core model and unlimited calls, from $8 a month. Your agents run on your own engines, so Misty never charges for them. See <Link to="/pricing">pricing</Link>.</>,
  },
  {
    q: "Do I need an account?",
    a: <>Yes. You sign in to a Misty server, either Misty Cloud or your own, which keeps your Spaces. Your agents still run on your computer. See the <SiteLink to="/docs">docs</SiteLink>.</>,
  },
  {
    q: "Which AI models can I use?",
    a: "Sign in to your engine, Claude Code, Codex, Grok or Antigravity, with the plan you already have, or give Claude Code or Codex an API key through a provider such as OpenRouter. You pick a model for each job.",
  },
  {
    q: "Can my agent edit photos and videos?",
    a: "Yes. Open a photo or video app, open the picture or clip from your project's artifacts, and ask your agent: it works in the app beside you, and each change shows as it lands. Your own agent does the work, so there's no separate AI editing plan to pay for.",
  },
  {
    q: "Which computers does Misty run on?",
    a: "Mac and Windows. Misty uses the web engine your computer already has, so the app stays small and gets security fixes from Apple and Microsoft.",
  },
];
const TRUST: Faq[] = [
  {
    q: "Can Misty read my data?",
    a: "Agents and their model calls run on your computer. A Misty server stores your spaces, with their messages, tasks, artifacts and agent channels, and your account details. It checks who may see each thing, but nothing is end-to-end encrypted, calls included, so whoever runs it can read what it stores and could access a call while it's happening. On Misty Cloud, that's us, or run your own. There are no ads, analytics or data sales.",
  },
  {
    q: "Can an agent act without asking me?",
    a: "Only as far as its mode allows. Misty has four modes, Supervised, Accept edits, Plan and Full access, each set with the engine's own controls and offered only where the engine can hold the agent to it. A new thread starts in Accept edits: the agent changes files in the thread's working folder and the folders you gave it, and asks before running a command or anything else. When it asks, a card waits in its turn until you answer; it never answers itself. Type /permissions to change the mode. Sending, posting, deleting and paying through a connected app always ask first, in every mode. You can stop your turn at any point.",
  },
  {
    q: "Do my files go through your servers?",
    a: "Only the ones you share. Your own folders stay on your computer. A file goes to your server when you attach it to a message in a channel, when you or an agent add it to a project's artifacts, or when an agent makes it in a thread's working folder, which follows the thread between computers. On Misty Cloud that server is ours.",
  },
];

export function HomeFaq() {
  return (
    <section id="faq" className="mist-faq mist-section" aria-labelledby="faq-title" data-mist-scene>
      <div className="mist-container mist-faq-layout">
        <div className="mist-faq-head">
          <h2 id="faq-title" data-reveal>Questions</h2>
          <p data-reveal>Something else? Ask on <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">Discord</a>.</p>
        </div>
        <div className="mist-faq-list" data-reveal-stagger>
          {[...START, ...TRUST].map(({ q, a }) => (
            <details key={q} className="mist-faq-item">
              <summary>{q}<ChevronDown size={16} strokeWidth={1.75} aria-hidden /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

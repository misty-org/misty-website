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
    a: <>Yes. Misty is free and open source under the GNU AGPL-3.0, with every feature included, on Misty Cloud or your own server. Plus and Pro add more storage, unlimited HD calls and more shared Spaces, from $8 a month. Your agents run on your own engines, so Misty never charges for them. See <Link to="/pricing">pricing</Link>.</>,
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
    q: "Can other people use my agents?",
    a: "No. Your agents belong to you, and nobody else can start, steer or stop them. You work together through your space: its channels, tasks and shared documents, which your agents can edit for you.",
  },
  {
    q: "Which computers does Misty run on?",
    a: "Laptops and desktops. The download page lists the systems it supports today. The browser beside your chats isn't on all of them yet.",
  },
];
const TRUST: Faq[] = [
  {
    q: "Can Misty read my data?",
    a: "Agents run on your computer, and their conversations stay there. A Misty server stores your account details, your spaces with their messages, tasks and artifacts, a list of your agents and chats, and saved memory. It checks who may see each thing, but nothing is end-to-end encrypted, calls included, so whoever runs it can read what it stores and could access a call while it's happening. On Misty Cloud, that's us, or run your own. There are no ads, analytics or data sales.",
  },
  {
    q: "Can an agent act without asking me?",
    a: "Only as far as its mode allows. Misty has four modes: Supervised, Accept edits, Plan and Full access. Pick one in the message box. When an agent asks for approval, it waits until you answer. You can stop it at any point.",
  },
  {
    q: "Do my files go through your servers?",
    a: "Only the ones you share. Your own folders stay on your computer. A file goes to your server when you attach it to a message in a space, or when you or your agent add it to the space's artifacts. On Misty Cloud that server is ours.",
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

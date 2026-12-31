import type { ReactNode } from "react";
import { Link } from "react-router";
import { Disclosure, InlineLink, RowGroup } from "@misty-ui/desktop";

import { SiteLink } from "@/components/SiteLink";
import { DISCORD_URL } from "@/lib/site";
import "./faq.css";

type Faq = { q: string; a: ReactNode };
const START: Faq[] = [
  {
    q: "Is Misty free?",
    a: (
      <>
        Yes. Misty is free and open source under the GNU AGPL-3.0, with every feature included, on Misty Cloud or your own server. Plus and Pro add more storage, unlimited HD calls and more shared Spaces, from $8 a month. Your agents run on your own engines, so Misty never charges for them. See{" "}
        <InlineLink asChild>
          <Link to="/pricing">pricing</Link>
        </InlineLink>
        .
      </>
    ),
  },
  {
    q: "Do I need an account?",
    a: (
      <>
        Yes. You sign in to a Misty server, either Misty Cloud or your own, which keeps your Spaces. Your agents still run on your computer. See the{" "}
        <InlineLink asChild>
          <SiteLink to="/docs">docs</SiteLink>
        </InlineLink>
        .
      </>
    ),
  },
  {
    q: "Which AI models can I use?",
    a: "Sign in to your engine, Claude Code, Codex, Grok or Antigravity, with the plan you already have, or give Claude Code or Codex an API key through a provider such as OpenRouter. You pick a model for each job.",
  },
  {
    q: "Can other people use my agents?",
    a: "No. Your agents run on your computer with your own sign-ins, and nobody else can start, approve or steer them, with one exception you turn on yourself: in a Build chat that runs in its own VM, people you choose from one space can send messages, steer, stop and approve commands inside that VM. Pushes, merges, secrets and anything outside it still ask only you. You work together through a space's channels, tasks, documents and shared workspaces. In a shared workspace, everyone in it reads the chats and queues messages on their own computer; anyone there can cancel a run, and teammates can answer your agent's plain questions only if you turn that on for that workspace (permission requests, secrets and plans always stay with you). Outside shared workspaces, personal chats stay private unless you share a Build chat view-only with chosen people in one space, which you can end at any time; Bot, helper and page chats can't be shared.",
  },
  {
    q: "Which computers does Misty run on?",
    a: "Laptops and desktops. The download page lists the systems it supports today. The browser beside your chats isn't on all of them yet.",
  },
];
const TRUST: Faq[] = [
  {
    q: "Can Misty read my data?",
    a: "Agents run on your computer. A Misty server stores your account details, your spaces with their messages, tasks, shared workspaces and artifacts, your agents and your chats with them, and saved memory. Personal agent chats are private by default unless you share a Build chat view-only with chosen people in one space. The server checks who may see each thing, but nothing is end-to-end encrypted, calls included, so whoever runs it can read what it stores and could access a call while it's happening. On Misty Cloud, that's us, or run your own. There are no ads, analytics or data sales.",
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
          <p data-reveal>
            Something else? Ask on{" "}
            <InlineLink asChild>
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            </InlineLink>
            .
          </p>
        </div>
        <RowGroup className="mist-faq-list" data-reveal-stagger>
          {[...START, ...TRUST].map(({ q, a }) => (
            <Disclosure key={q} title={q}>
              {a}
            </Disclosure>
          ))}
        </RowGroup>
      </div>
    </section>
  );
}

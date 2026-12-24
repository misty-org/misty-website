import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { MistyMark } from "@misty/ui/icons/MistyMark";
import { Button } from "@misty/ui/controls/Button";
import { Landscape } from "./Sky";
import { go } from "./route";
import { FEATURES, RESOURCES, SOCIALS } from "./links";
import type { Mode } from "./main";

export const Icon = ({ path, size = 16 }: { path: string; size?: number }) => <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={path} /></svg>;

export function toPart(id: string) {
  const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if (document.getElementById(id)) return jump();
  go("/");
  setTimeout(jump, 120);
}

type Open = null | "features" | "resources" | "all";
export function Nav({ mode, onMode, docs }: { mode: Mode; onMode: () => void; docs: boolean }) {
  const [open, setOpen] = useState<Open>(null);
  const root = useRef<HTMLElement>(null);
  const timer = useRef(0);
  useEffect(() => {
    if (!open) return;
    const away = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !root.current?.contains(event.target as Node)) setOpen(null);
    };
    addEventListener("keydown", away);
    addEventListener("pointerdown", away);
    return () => {
      removeEventListener("keydown", away);
      removeEventListener("pointerdown", away);
    };
  }, [open]);
  const over = (next: Open) => ({
    onPointerEnter: (event: { pointerType: string }) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(timer.current);
      setOpen(next);
    },
    onPointerLeave: (event: { pointerType: string }) => {
      if (event.pointerType === "mouse") timer.current = window.setTimeout(() => setOpen(null), 140);
    },
  });
  const pick = (id: string) => {
    setOpen(null);
    toPart(id);
  };
  const resources = RESOURCES.map(([name, href]) => (href ? <a key={name} href={href} onClick={() => setOpen(null)}>{name}</a> : <button key={name}>{name}</button>));
  const features = FEATURES.map((group) => (
    <div key={group.title}>
      <h2>{group.title}</h2>
      {group.links.map(([id, name]) => <button key={name} onClick={() => pick(id)}>{name}</button>)}
    </div>
  ));
  return (
    <header ref={root} className="nav">
      <nav className="nav-bar" aria-label="Primary navigation">
        <a className="nav-logo" href="#home" aria-label="Misty home" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}><MistyMark size={20} /><span>Misty</span></a>
        {docs && <><i className="nav-slash">/</i><a className="nav-link" href="#docs">Docs</a></>}
        <i className="nav-rule nav-wide" />
        <span className="nav-socials nav-wide">
          {SOCIALS.map(({ name, path, href }) => href
            ? <a key={name} className="nav-icon" href={href} target="_blank" rel="noreferrer" aria-label={`Misty on ${name}`}><Icon path={path} /></a>
            : <button key={name} className="nav-icon" aria-label={`Misty on ${name}`}><Icon path={path} /></button>)}
        </span>
        <i className="nav-rule nav-wide" />
        <button className="nav-icon" onClick={onMode} aria-label={mode === "dark" ? "Use light mode" : "Use dark mode"}>{mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}</button>
        <span className="nav-gap" />
        <button className="nav-link nav-wide" aria-expanded={open === "features"} aria-controls="nav-features" onClick={() => setOpen("features")} {...over("features")}>Features <ChevronDown size={14} /></button>
        <button className="nav-link nav-wide" onClick={() => pick("download")}>Download</button>
        <span className="nav-hold nav-wide" {...over("resources")}>
          <button className="nav-link" aria-expanded={open === "resources"} aria-controls="nav-resources" onClick={() => setOpen("resources")}>Resources <ChevronDown size={14} /></button>
          <span className="nav-list" id="nav-resources" data-open={open === "resources" || undefined} inert={open !== "resources"}>{resources}</span>
        </span>
        <i className="nav-rule nav-wide" />
        <Button variant="primary" className="nav-wide">Sign in</Button>
        <button className="nav-icon nav-narrow" aria-label={open === "all" ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open === "all"} aria-controls="nav-all" onClick={() => setOpen(open === "all" ? null : "all")}>{open === "all" ? <X size={18} /> : <Menu size={18} />}</button>
      </nav>
      <div className="nav-panel" id="nav-features" data-open={open === "features" || undefined} inert={open !== "features"} {...over("features")}>
        {features}
        <button className="nav-picture" onClick={() => pick("story")}>
          <Landscape hour="gold" shift={300} span={420} />
          <span>Follow one piece of work, from first message to live</span>
        </button>
      </div>
      <div className="nav-panel nav-all" id="nav-all" data-open={open === "all" || undefined} inert={open !== "all"}>
        {features}
        <div><h2>Resources</h2>{resources}</div>
        <div className="nav-all-end"><Button variant="secondary" onClick={() => pick("download")}>Download</Button><Button variant="primary">Sign in</Button></div>
      </div>
    </header>
  );
}

const LEGAL = ["Privacy", "Terms", "Cookies", "License"];
export const Footer = () => (
  <footer className="foot">
    <div className="foot-top">
      <div className="foot-brand">
        <a className="nav-logo" href="#home"><MistyMark size={24} /><span>Misty</span></a>
        <div className="foot-socials">
          {SOCIALS.map(({ name, path, href }) => href
            ? <a key={name} href={href} target="_blank" rel="noreferrer"><Icon path={path} />{name}</a>
            : <button key={name}><Icon path={path} />{name}</button>)}
        </div>
      </div>
      <nav aria-label="Features"><h2>Features</h2>{[["agents", "Agents"], ["changes", "Editor"], ["browser", "Browser"], ["talk", "Channels and calls"], ["pages", "Docs and whiteboards"], ["files", "Files"], ["bots", "Bots"]].map(([id, name]) => <button key={name} onClick={() => toPart(id!)}>{name}</button>)}</nav>
      <nav aria-label="Explore"><h2>Explore</h2><button onClick={() => toPart("download")}>Download</button><a href="#docs">Docs</a><a href="#docs-self-hosting">Self-hosting</a><button onClick={() => toPart("yours")}>Privacy and control</button><button onClick={() => toPart("questions")}>Questions</button></nav>
      <nav aria-label="Resources"><h2>Resources</h2><button>Blog</button><button>Roadmap</button><button>Changelog</button><a href="https://github.com/misty-org/misty/releases" target="_blank" rel="noreferrer">Releases</a><button>Support</button></nav>
    </div>
    <div className="foot-end"><span>© 2026 Misty. All rights reserved.</span><nav aria-label="Legal">{LEGAL.map((name) => <button key={name}>{name}</button>)}</nav></div>
  </footer>
);

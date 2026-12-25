import { useState, type ComponentType, type ReactNode } from "react";
import { Badge } from "@misty/ui";
import { StillLive } from "./use_live";
import "./bento.css";
import "./live.css";

/** The line under a piece of the app: a badge with the feature's name, then what it does. */
export function FeatureLine({ feature, title, on }: { feature: string; title: string; on?: boolean }) {
  return <h3 className="feature-line" data-on={on}><Badge>{feature}</Badge> <span>{title}</span></h3>;
}

/** One bordered preview card with a feature caption underneath. */
export function Tile({ at, feature, title, children }: {
  at: string; feature: string; title: string; from?: "below" | "left" | "right"; children: ReactNode;
}) {
  return (
    <article className="tile" data-at={at}>
      <div className="tile-body">{children}</div>
      <FeatureLine feature={feature} title={title} />
    </article>
  );
}

/** A headline and its tiles, in one grid. */
export function Bento({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={id} className="mist-section bento" aria-labelledby={`${id}-title`} data-mist-scene>
      <div className="mist-container bento-grid">
        <header className="tpl-head">
          <h2 id={`${id}-title`} className="bento-title">{title}</h2>
          {subtitle && <p className="tpl-lead">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

/** A compact horizontal strip of uniform feature items with subtle hairline dividers. */
export interface FeaturePoint {
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  feature: string;
  title: string;
  body: string;
  active?: boolean;
  onSelect?: () => void;
}

export function FeatureStrip({ items }: { items: readonly FeaturePoint[] }) {
  return (
    <div className="tpl-strip" style={{ "--cols": items.length } as React.CSSProperties}>
      {items.map(({ icon: Icon, feature, title, body, active, onSelect }) => {
        const content = (
          <>
            <span className="tpl-strip-top">
              {Icon && <Icon className="tpl-strip-icon" aria-hidden />}
              <span className="tpl-strip-feature">{feature}</span>
            </span>
            <span className="tpl-strip-title">{title}</span>
            <span className="tpl-strip-body">{body}</span>
          </>
        );
        if (onSelect) {
          return (
            <button key={feature} type="button" className="tpl-strip-item tpl-strip-button" aria-pressed={active || undefined} data-active={active || undefined} onClick={onSelect}>
              {content}
            </button>
          );
        }
        return (
          <article key={feature} className="tpl-strip-item">
            {content}
          </article>
        );
      })}
    </div>
  );
}

/** Reusable click-tabbed product showcase: header + bare tab bar + one steady preview frame + uniform feature strip. */
export interface ShowcaseTab {
  id: string;
  name: string;
  feature: string;
  title: string;
  View: ComponentType;
  points?: readonly FeaturePoint[];
  bodyClassName?: string;
}

export function TabbedShowcase({
  id,
  title,
  subtitle,
  tabs,
  strip,
  stageClassName,
}: {
  id: string;
  title: string;
  subtitle?: string;
  tabs: readonly ShowcaseTab[];
  /** Optional shared strip across all tabs (clicking an item switches to that tab when `points` aren't per-tab). */
  strip?: readonly (FeaturePoint & { tabId?: string })[];
  stageClassName?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = tabs[activeIndex] ?? tabs[0];
  const ActiveView = current.View;

  const stripItems: FeaturePoint[] | undefined = current.points
    ? [...current.points]
    : strip?.map(item => ({
        ...item,
        active: item.tabId ? item.tabId === current.id : undefined,
        onSelect: item.tabId
          ? () => {
              const next = tabs.findIndex(tab => tab.id === item.tabId);
              if (next >= 0) setActiveIndex(next);
            }
          : undefined,
      }));

  return (
    <section id={id} className="mist-section tpl-section" aria-labelledby={`${id}-title`} data-mist-scene>
      <div className="mist-container">
        <div className="tpl-bar">
          <header className="tpl-head">
            <h2 id={`${id}-title`} className="bento-title">{title}</h2>
            {subtitle && <p className="tpl-lead">{subtitle}</p>}
          </header>
          <div className="tpl-tabs" role="tablist" aria-label={title}>
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <StillLive>
          <article className={`tile tpl-stage ${stageClassName ?? ""}`}>
            <div className={`tile-body tpl-stage-body ${current.bodyClassName ?? ""}`}>
              <ActiveView key={current.id} />
            </div>
            <FeatureLine feature={current.feature} title={current.title} />
          </article>
        </StillLive>

        {stripItems && stripItems.length > 0 && <FeatureStrip items={stripItems} />}
      </div>
    </section>
  );
}

/** Something from the app that runs by itself. Nobody can click into it, and `says` describes it to screen readers. */
export function Live({ says, className, children }: { says: string; className?: string; children: ReactNode }) {
  return <div role="img" aria-label={says} className={className}><div inert className="live-inner">{children}</div></div>;
}

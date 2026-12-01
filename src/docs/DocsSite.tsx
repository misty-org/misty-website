import React from "react";
import { Moon, Sun } from "lucide-react";

import {
  Button,
  DocsCard,
  DocsCards,
  DocsFeedback,
  DocsHeader,
  DocsHeading,
  DocsHero,
  DocsLayout,
  DocsNavGroup,
  DocsPageMeta,
  DocsPager,
  DocsSearch,
  DocsSwitcher,
  DocsTitle,
  DocsToc,
  EmptyState,
  ErrorState,
  IconButton,
  Mark,
  NavRow,
  NavRowLabel,
  PaneLoading,
  docsMdxComponents,
} from "@misty/ui";

import { loadOnce } from "./load_once";
import { allDocs, allExamples, componentGroups, sections, type Doc, type Example } from "./sources";

const repository = "https://github.com/misty-org";
const website = "https://mistysys.com";

const GoContext = React.createContext<(route: string) => void>(() => {});
const useGo = () => React.useContext(GoContext);

interface Item {
  id: string;
  title: string;
}
interface Group {
  id: string;
  title: string;
  items: Item[];
}
interface Product {
  id: string;
  label: string;
  groups: Group[];
}

const guideIds = ["get-started", "using-misty", "self-hosting", "reference"];
const contributingIds = ["contributing", "registry"];
const toGroup = (section: (typeof sections)[number]): Group => ({
  id: section.id,
  title: section.title,
  items: section.docs.map((doc) => ({ id: doc.id, title: doc.title })),
});

const products: Product[] = [
  { id: "guides", label: "Guides", groups: sections.filter((s) => guideIds.includes(s.id)).map(toGroup) },
  { id: "sdk", label: "SDK", groups: sections.filter((s) => s.id === "sdk").map(toGroup) },
  {
    id: "design",
    label: "Design",
    groups: [
      ...sections.filter((s) => s.id === "design").map(toGroup),
      ...componentGroups.map((group) => ({
        id: group.id,
        title: group.title,
        items: group.examples.map((example) => ({ id: `components/${example.id}`, title: example.title })),
      })),
    ],
  },
  {
    id: "contributing",
    label: "Contributing",
    groups: contributingIds.flatMap((id) => sections.filter((s) => s.id === id)).map(toGroup),
  },
].filter((product) => product.groups.some((group) => group.items.length > 0));

const productOf = (route: string): Product | undefined =>
  products.find((product) => product.groups.some((group) => group.items.some((item) => item.id === route)));

const firstPage = (product: Product) => product.groups.find((group) => group.items.length)!.items[0].id;

const searchItems = () =>
  products.flatMap((item) =>
    item.groups.flatMap((group) => group.items.map((page) => ({ id: page.id, label: page.title, group: group.title, detail: item.label }))),
  );

function Sidebar({ product, route, search }: { product: Product; route: string; search: boolean }) {
  const go = useGo();
  const row = (id: string, title: string) => (
    <NavRow key={id} tone="page" current={route === id} onClick={() => go(id)}>
      <NavRowLabel bright={route === id}>{title}</NavRowLabel>
    </NavRow>
  );
  return (
    <>
      {search ? <DocsSearch items={searchItems()} onSelect={go} /> : null}
      <DocsNavGroup>{row("", "Overview")}</DocsNavGroup>
      {product.groups.map((group, index) => (
        <DocsNavGroup
          key={`${product.id}/${group.id}`}
          title={group.title}
          defaultOpen={index === 0}
          open={group.items.some((item) => item.id === route)}
        >
          {group.items.map((item) => row(item.id, item.title))}
        </DocsNavGroup>
      ))}
    </>
  );
}

const firstOf = (sectionId: string) => sections.find((section) => section.id === sectionId)?.docs[0]?.id;

/** A card that opens the first page of a section, or of a product, wherever it lives now. */
function homeCards() {
  const pick = (id: string) => {
    const product = products.find((item) => item.id === id);
    return firstOf(id) ?? (product ? firstPage(product) : undefined);
  };
  return {
    start: [
      { title: "Install Misty", line: "macOS and Windows, in a few minutes.", to: "get-started/install" },
      { title: "Make your first agent", line: "Pick an engine, sign in, send a task.", to: "get-started/first-agent" },
      { title: "Choose a server", line: "Misty Cloud, or your own.", to: "get-started/choose-a-server" },
      { title: "See what runs where", line: "What stays on your computer.", to: "using-misty/where-things-run" },
    ],
    explore: [
      { title: "Use Misty", line: "Agents, chats, Spaces, Projects, Files and the browser.", points: ["Agents and engines", "Spaces and calls", "Projects"], to: pick("using-misty") },
      { title: "Run your own server", line: "A Misty server with Docker on your own domain.", points: ["Set up a server", "Calls and relay", "Updates and backups"], to: pick("self-hosting") },
      { title: "Build apps for Misty", line: "How apps run inside Misty, and how to bring yours.", points: ["Getting started", "Live rooms", "Integrating apps"], to: pick("sdk") },
      { title: "Design with @misty/ui", line: "Tokens, rules and every component, live.", points: ["The design system", "Components"], to: pick("design") },
      { title: "Contribute to Misty", line: "Build Misty from source and work on its repositories.", points: ["Build Misty", "Environment", "The website and docs"], to: pick("contributing") },
      { title: "Get help", line: "Answers when something doesn't work.", points: ["Troubleshooting", "Plans", "Your data"], to: pick("reference") },
    ],
  };
}

function Home() {
  const go = useGo();
  const cards = homeCards();
  const card = (item: { title: string; line: string; points?: string[]; to?: string }) => (
    <DocsCard key={item.title} title={item.title} points={item.points} onSelect={() => item.to && go(item.to)}>
      {item.line}
    </DocsCard>
  );
  return (
    <div>
      <DocsHero
        title="Learn Misty"
        lead="Set up your agents, work with people in Spaces, run your own server, and build apps that run inside Misty."
        actions={
          <>
            <Button variant="primary" size="lg" onClick={() => go("get-started/what-misty-is")}>
              Get started
            </Button>
            <Button size="lg" onClick={() => go("self-hosting/set-up-a-server")}>
              Run your own server
            </Button>
          </>
        }
      />
      <DocsHeading id="start-here">Start here</DocsHeading>
      <DocsCards columns={4}>{cards.start.map(card)}</DocsCards>
      <DocsHeading id="explore">Explore the docs</DocsHeading>
      <DocsCards>{cards.explore.map(card)}</DocsCards>
    </div>
  );
}

interface Heading {
  id: string;
  text: string;
}

function useArticleHeadings(route: string): Heading[] {
  const [headings, setHeadings] = React.useState<Heading[]>([]);
  React.useEffect(() => {
    const article = document.getElementById("docs-article");
    if (!article) return;
    const read = () => {
      const found = [...article.querySelectorAll("h2[id]")].map((h) => ({ id: h.id, text: h.textContent ?? "" }));
      setHeadings((current) =>
        current.length === found.length && current.every((h, i) => h.id === found[i].id && h.text === found[i].text) ? current : found,
      );
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(article, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [route]);
  return headings;
}

function useActiveHeading(headings: Heading[]) {
  const [seen, setSeen] = React.useState<{ headings: Heading[]; id: string }>();
  React.useEffect(() => {
    const targets = headings.map((h) => document.getElementById(h.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setSeen({ headings, id: visible[0].target.id });
      },
      { rootMargin: "-72px 0px -70% 0px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [headings]);
  return seen?.headings === headings ? seen.id : headings[0]?.id;
}

const issueHref = (doc: Doc) =>
  `${repository}/misty-website/issues/new?title=${encodeURIComponent(`Docs: ${doc.title}`)}&body=${encodeURIComponent(`The page ${doc.id} could be better:\n\n`)}`;

function DocArticle({ doc, group }: { doc: Doc; group: string | undefined }) {
  const Content = React.use(doc.page());
  const components = React.useMemo(() => docsMdxComponents(), []);
  return (
    <article className="min-w-0">
      <DocsTitle eyebrow={group} title={doc.title} lead={doc.description} />
      <DocsPageMeta updated={doc.updated} editHref={doc.editHref} />
      {React.createElement(Content, { components })}
    </article>
  );
}

const loadComponents = loadOnce(() => import("./Components"));

const styleLoads = new WeakMap<() => Promise<unknown>, () => Promise<unknown>>();

function loadStyles(load: () => Promise<unknown>) {
  let once = styleLoads.get(load);
  if (!once) {
    once = loadOnce(load);
    styleLoads.set(load, once);
  }
  return once();
}

function ComponentRoute({ example, styles }: { example: Example; styles?: () => Promise<unknown> }) {
  const page = loadComponents();
  const stylesheet = styles ? loadStyles(styles) : undefined;
  const { ComponentPage } = React.use(page);
  if (stylesheet) React.use(stylesheet);
  return <ComponentPage example={example} />;
}

class LoadBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <ErrorState
          inline
          title="Couldn't load this page"
          action={{ label: "Try again", onClick: () => this.setState({ failed: false }) }}
        />
      );
    }
    return this.props.children;
  }
}

const exampleForRoute = (route: string): Example | undefined =>
  allExamples.find((example) => `components/${example.id}` === route);

export function DocsSite({
  route: requested,
  onNavigate,
  top = "0px",
  bar = true,
  gutter,
  maxWidth,
  themeToggle = false,
  componentStyles,
}: {
  route: string;
  onNavigate: (route: string) => void;
  top?: string;
  bar?: boolean;
  gutter?: string;
  maxWidth?: string;
  themeToggle?: boolean;
  componentStyles?: () => Promise<unknown>;
}) {
  const go = onNavigate;
  const [light, setLight] = React.useState(false);
  React.useEffect(() => {
    if (!themeToggle) return;
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light, themeToggle]);

  const route = React.useMemo(() => {
    const target =
      sections.find((section) => section.id === requested)?.docs[0]?.id ??
      products.find((item) => item.id === requested)?.groups.find((group) => group.items.length)?.items[0]?.id;
    return target ?? requested;
  }, [requested]);
  React.useEffect(() => {
    if (route !== requested) go(route);
  }, [route, requested, go]);

  const product = productOf(route);
  const doc = allDocs.find((item) => item.id === route);
  const example = exampleForRoute(route);
  const headings = useArticleHeadings(route);
  const active = useActiveHeading(headings);

  const pages = product?.groups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.title }))) ?? [];
  const index = pages.findIndex((page) => page.id === route);
  const link = (page: (typeof pages)[number] | undefined, from: string | undefined) =>
    page ? { label: page.title, group: page.group === from ? undefined : page.group, onSelect: () => go(page.id) } : undefined;
  const groupOfPage = pages[index]?.group;

  return (
    <GoContext.Provider value={go}>
    <div
      style={
        {
          "--docs-top": top,
          ...(bar ? {} : { "--docs-bar": "0px" }),
          ...(gutter ? { "--docs-gutter": gutter } : {}),
          ...(maxWidth ? { "--docs-max": maxWidth } : {}),
        } as React.CSSProperties
      }
    >
    <DocsLayout
      page={route}
      navLabel={pages[index]?.title ?? example?.title ?? (route === "" ? "Overview" : "Menu")}
      header={
        !bar ? undefined : <DocsHeader
          home={{ href: website, label: "Misty" }}
          name="Docs"
          onName={() => go("")}
          sections={products.map((item) => ({ id: item.id, label: item.label }))}
          current={product?.id ?? products[0]?.id}
          onSelect={(id) => go(firstPage(products.find((item) => item.id === id)!))}
          search={<DocsSearch items={searchItems()} onSelect={go} />}
        >
          {themeToggle ? (
            <IconButton label={light ? "Dark theme" : "Light theme"} onClick={() => setLight(!light)}>
              {light ? <Moon /> : <Sun />}
            </IconButton>
          ) : null}
          <IconButton label="Source on GitHub" asChild>
            <a href={repository}>
              <Mark of="github" label="GitHub" />
            </a>
          </IconButton>
          <Button size="sm" variant="primary" asChild>
            <a href={`${website}/download`}>Download</a>
          </Button>
        </DocsHeader>
      }
      nav={product || route === "" ? <Sidebar product={product ?? products[0]} route={route} search={!bar} /> : undefined}
      toc={
        headings.length ? (
          <DocsToc
            items={headings}
            active={active}
            onSelect={(id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
          />
        ) : undefined
      }
    >
      <div id="docs-article" className="contents" onClickCapture={(event) => {
        const anchor = (event.target as HTMLElement).closest("a");
        const href = anchor?.getAttribute("href");
        if (!anchor || !href || anchor.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const to = href.startsWith("#/") ? href.slice(2) : /^\/docs(\/|$)/.test(href) ? href.replace(/^\/docs\/?/, "") : undefined;
        if (to === undefined) return;
        event.preventDefault();
        go(to);
      }}>
      {doc ? (
        <LoadBoundary key={route}>
          <React.Suspense fallback={<PaneLoading inline label={`Loading ${doc.title}`} />}>
            <DocArticle doc={doc} group={groupOfPage} />
          </React.Suspense>
        </LoadBoundary>
      ) : example ? (
        <LoadBoundary key={route}>
          <React.Suspense fallback={<PaneLoading inline label={`Loading ${example.title}`} />}>
            <ComponentRoute example={example} styles={componentStyles} />
          </React.Suspense>
        </LoadBoundary>
      ) : route === "" ? (
        <Home />
      ) : (
        <EmptyState title="Page not found" />
      )}
      </div>
      <div className="flex-1" />
      <DocsPager previous={link(pages[index - 1], groupOfPage)} next={link(pages[index + 1], groupOfPage)} />
      {doc ? (
        <DocsFeedback
          key={route}
          onAnswer={(helpful) => {
            if (!helpful) window.open(issueHref(doc), "_blank", "noopener");
          }}
        />
      ) : null}
    </DocsLayout>
    </div>
    </GoContext.Provider>
  );
}

export function DocsNavControls({ route, onNavigate }: { route: string; onNavigate: (route: string) => void }) {
  const current = productOf(route)?.id ?? products[0]?.id;
  return (
    <DocsSwitcher
      slash={false}
      size="page"
      sections={products.map((item) => ({ id: item.id, label: item.label }))}
      current={current}
      onSelect={(id) => onNavigate(firstPage(products.find((item) => item.id === id)!))}
    />
  );
}

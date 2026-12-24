import { useMemo, useState, type ComponentProps, type ComponentType, type ReactNode } from "react";
import { BookOpen, Check, Copy, Rocket, Server } from "lucide-react";
import { FrameworkProvider } from "fumadocs-core/framework";
import type { Root } from "fumadocs-core/page-tree";
import type { TOCItemType } from "fumadocs-core/toc";
import { RootProvider } from "fumadocs-ui/provider/base";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import mdxParts from "fumadocs-ui/mdx";
import { Step, Steps } from "fumadocs-ui/components/steps";
import {
  SearchDialog, SearchDialogClose, SearchDialogContent, SearchDialogHeader, SearchDialogIcon, SearchDialogInput, SearchDialogList, SearchDialogOverlay,
  type SearchItemType,
} from "fumadocs-ui/components/dialog/search";
import type { SharedProps } from "fumadocs-ui/contexts/search";
import { go, hrefFor, SiteLink, usePath } from "./route";
import order from "../content/docs/meta.json";

type Page = { default: ComponentType<{ components?: Record<string, unknown> }>; toc: TOCItemType[] };
const pages = import.meta.glob<Page>("../content/docs/*.mdx", { eager: true });
const sources = import.meta.glob<string>("../content/docs/*.mdx", { eager: true, query: "?raw", import: "default" });
const DOCS = Object.entries(pages).map(([file, page]) => {
  const slug = file.split("/").pop()!.replace(".mdx", "");
  const raw = sources[file]!;
  const [, head = "", text = ""] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const field = (name: string) => head.match(new RegExp(`^${name}: (.*)$`, "m"))?.[1] ?? "";
  return { slug, url: slug === "index" ? "/docs" : `/docs/${slug}`, title: field("title"), about: field("description"), text: text.trim(), Body: page.default, toc: page.toc };
});
const MISSING = { slug: "missing", url: "", title: "Not in the mockup yet", about: "This page exists in today's docs and moves over with the rest.", text: "", Body: () => null, toc: [] as TOCItemType[] };
const icons: Record<string, ReactNode> = { index: <BookOpen />, "first-agent": <Rocket />, "self-hosting": <Server /> };
const TREE: Root = {
  name: "Misty docs",
  children: order.pages.map((entry, i) => {
    const label = entry.match(/^---(.*)---$/)?.[1];
    if (label) return { type: "separator", name: label, $id: `s${i}` };
    const doc = DOCS.find((one) => one.slug === entry)!;
    return { type: "page", name: doc.title, url: doc.url, icon: icons[entry], $id: doc.slug };
  }),
};

function Search(props: SharedProps) {
  const [search, setSearch] = useState("");
  const items = useMemo<SearchItemType[] | null>(() => {
    const want = search.trim().toLowerCase();
    if (!want) return null;
    return DOCS.flatMap((doc) => {
      const hits = doc.text.split(/\n+/).filter((line) => line.toLowerCase().includes(want) && !line.startsWith("<")).slice(0, 2);
      if (!hits.length && !doc.title.toLowerCase().includes(want)) return [];
      return [
        { id: doc.slug, type: "page", url: doc.url, content: doc.title } as SearchItemType,
        ...hits.map((line, i) => ({ id: `${doc.slug}-${i}`, type: "text", url: doc.url, content: line.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*#`|]/g, "").trim() }) as SearchItemType),
      ];
    });
  }, [search]);
  return (
    <SearchDialog {...props} search={search} onSearchChange={setSearch}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader><SearchDialogIcon /><SearchDialogInput placeholder="Search the docs" /><SearchDialogClose /></SearchDialogHeader>
        <SearchDialogList items={items} />
      </SearchDialogContent>
    </SearchDialog>
  );
}

const parts = {
  ...mdxParts,
  Steps,
  Step: ({ title, children }: { title?: string; children: ReactNode }) => <Step>{title && <h3>{title}</h3>}{children}</Step>,
  a: ({ href, ...props }: ComponentProps<"a">) => <a href={hrefFor(href)} {...props} />,
};

function CopyPage({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button className="copy-page" onClick={() => void navigator.clipboard?.writeText(text).then(() => (setDone(true), setTimeout(() => setDone(false), 1600)))}>
      {done ? <Check size={15} /> : <Copy size={15} />} {done ? "Copied" : "Copy as Markdown"}
    </button>
  );
}

const router = { push: (url: string) => go(url), refresh: () => undefined };
export function DocsPages({ path }: { path: string }) {
  const doc = DOCS.find((one) => one.url === path) ?? (path === "/docs/" ? DOCS.find((one) => one.slug === "index")! : MISSING);
  return (
    <FrameworkProvider usePathname={usePath} useRouter={() => router} useParams={() => ({})} Link={SiteLink}>
      <RootProvider theme={{ enabled: false }} search={{ SearchDialog: Search }}>
        <DocsLayout tree={TREE} nav={{ enabled: true, title: "Docs", url: "/docs" }} themeSwitch={{ enabled: false }}>
          <DocsPage key={doc.slug} toc={doc.toc}>
            <DocsTitle>{doc.title}</DocsTitle>
            <DocsDescription>{doc.about}</DocsDescription>
            {doc.text && <CopyPage text={`# ${doc.title}\n\n${doc.text}`} />}
            <DocsBody><doc.Body components={parts} /></DocsBody>
          </DocsPage>
        </DocsLayout>
      </RootProvider>
    </FrameworkProvider>
  );
}

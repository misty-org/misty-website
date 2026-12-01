import type { ComponentType } from "react";

import { docsSlug } from "@misty/ui";

import { loadOnce } from "./load_once";

/** A compiled page: MDX or Markdown, drawn with the components it is handed. */
export type PageContent = ComponentType<{ components?: Record<string, unknown> }>;

export interface Doc {
  id: string;
  title: string;
  order: number;
  /** The first paragraph, drawn as the page's lead; the compiled page leaves it out. */
  description: string;
  /** When the page last changed, from its front matter's `updated`. */
  updated?: string;
  /** Where to change the page on GitHub. */
  editHref: string;
  page: () => Promise<PageContent>;
}

export interface Section {
  id: string;
  title: string;
  docs: Doc[];
}

export const slugify = docsSlug;

type Raw = Record<string, string>;
type Loaders = Record<string, () => Promise<{ default: PageContent }>>;

const contentRaw = import.meta.glob("./content/*/*.{md,mdx}", { query: "?raw", import: "default", eager: true }) as Raw;
const contentPages = import.meta.glob("./content/*/*.{md,mdx}") as Loaders;
const sdkRaw = import.meta.glob("@docs-sdk/*.md", { query: "?raw", import: "default", eager: true }) as Raw;
const sdkPages = import.meta.glob("@docs-sdk/*.md") as Loaders;
const designPage = import.meta.glob("@docs-ui/DESIGN.md") as Loaders;

const frontMatter = /^---\n([\s\S]*?)\n---\n?/;

function metaOf(source: string): Record<string, string> {
  const meta: Record<string, string> = {};
  for (const line of (frontMatter.exec(source)?.[1] ?? "").split("\n")) {
    const at = line.indexOf(":");
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  return meta;
}

const plain = (text: string) => text.replace(/\*\*|`|\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();

/** The page's `# Title` and the paragraph under it, which the site draws as its title and lead. */
function topOf(source: string): { heading?: string; lead: string } {
  const body = source.replace(frontMatter, "").replace(/^(?:\s+|<!--[\s\S]*?-->)*/, "");
  const heading = /^# +(.+?) *#* *(?:\n|$)/.exec(body);
  const rest = (heading ? body.slice(heading[0].length) : body).replace(/^\s+/, "");
  const block = rest.split(/\n\s*\n/)[0] ?? "";
  const isParagraph = block && !/^(#|<|```|[-*+] |\d+\. |\||>|!\[|import |export )/.test(block);
  return { heading: heading?.[1], lead: isParagraph ? plain(block) : "" };
}

const fileOf = (path: string) => path.split("/").pop()!;
const slugOf = (path: string) => fileOf(path).replace(/\.mdx?$/, "").toLowerCase();

const byOrder = (a: Doc, b: Doc) => a.order - b.order || a.title.localeCompare(b.title);

function docsOf(raw: Raw, pages: Loaders, section: string, editBase: (path: string) => string): Doc[] {
  return Object.entries(raw)
    .map(([path, source]): Doc => {
      const meta = metaOf(source);
      const top = topOf(source);
      const slug = slugOf(path);
      return {
        id: `${section}/${slug}`,
        title: meta.title ?? top.heading ?? slug,
        order: Number(meta.order ?? 100),
        description: meta.description ?? top.lead,
        updated: meta.updated,
        editHref: editBase(path),
        page: loadOnce(() => pages[path]().then((module) => module.default)),
      };
    })
    .sort(byOrder);
}

const contentSections: Array<[folder: string, title: string]> = [
  ["get-started", "Get started"],
  ["using-misty", "Using Misty"],
  ["self-hosting", "Self-hosting"],
  ["reference", "Reference"],
  ["contributing", "Contributing"],
  ["registry", "Registry"],
];

const inFolder = <T,>(entries: Record<string, T>, folder: string): Record<string, T> =>
  Object.fromEntries(Object.entries(entries).filter(([path]) => path.includes(`/content/${folder}/`)));

const repository = "https://github.com/misty-org";

const designRaw = "# Design system\n\nTokens, rules and every component, live.";

export const sections: Section[] = [
  ...contentSections.map(([folder, title]) => ({
    id: folder,
    title,
    docs: docsOf(inFolder(contentRaw, folder), contentPages, folder, (path) => `${repository}/misty-website/edit/main/src/docs/content/${folder}/${fileOf(path)}`),
  })),
  {
    id: "sdk",
    title: "SDK",
    docs: docsOf(sdkRaw, sdkPages, "sdk", (path) => `${repository}/misty-sdk/edit/main/docs/${fileOf(path)}`),
  },
  {
    id: "design",
    title: "Design system",
    docs: Object.keys(designPage).length
      ? [
          {
            ...docsOf({ "DESIGN.md": designRaw }, { "DESIGN.md": Object.values(designPage)[0] }, "design", () => `${repository}/misty-ui/edit/main/DESIGN.md`)[0],
            id: "design/design",
          },
        ]
      : [],
  },
].filter((section) => section.docs.length > 0);

export const allDocs: Doc[] = sections.flatMap((section) => section.docs);

export { allExamples, groups as componentGroups } from "@docs-ui/site/content";
export type { Example, PropDoc } from "@docs-ui/site/content";

export const loadGuidance = loadOnce(() => import("@docs-ui/site/guidance"));

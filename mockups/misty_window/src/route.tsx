import { useSyncExternalStore, type ComponentProps } from "react";

// Pages live behind plain hashes ("#docs", "#docs-browser"), so the whole site fits in one file.
// Any other hash is a place on the current page.
const pathIn = (hash: string) => {
  if (!hash || hash === "#home") return "/";
  const docs = hash.match(/^#docs(?:-(.+))?$/);
  return docs ? (docs[1] ? `/docs/${docs[1]}` : "/docs") : null;
};
let current = pathIn(location.hash) ?? "/";
const listeners = new Set<() => void>();
addEventListener("hashchange", () => {
  const next = pathIn(location.hash);
  if (next === null || next === current) return;
  current = next;
  listeners.forEach((notify) => notify());
  scrollTo({ top: 0, behavior: "instant" });
});
export const usePath = () => useSyncExternalStore((notify) => (listeners.add(notify), () => listeners.delete(notify)), () => current).split("#")[0]!;
export const go = (path: string) => {
  location.hash = hrefFor(path);
};
export const hrefFor = (href = "") => (href === "/" ? "#home" : href.startsWith("/") ? `#${href.split("#")[0]!.slice(1).replaceAll("/", "-")}` : href);

export function SiteLink({ href, prefetch: _prefetch, ...props }: ComponentProps<"a"> & { prefetch?: boolean }) {
  return <a href={hrefFor(href)} {...props} />;
}

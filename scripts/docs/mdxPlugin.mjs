import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";

const isMeta = (node) =>
  node.type === "yaml" || node.type === "mdxjsEsm" || (node.type === "html" && /^<!--/.test(node.value));

/**
 * A page's title and lead are drawn by DocsTitle from its front matter and first paragraph, so the
 * compiled page leaves out its leading `# Title` and the paragraph after it.
 */
function remarkPageTop() {
  return (tree) => {
    const first = () => tree.children.findIndex((node) => !isMeta(node));
    let at = first();
    if (at >= 0 && tree.children[at].type === "heading" && tree.children[at].depth === 1) tree.children.splice(at, 1);
    at = first();
    if (at >= 0 && tree.children[at].type === "paragraph") tree.children.splice(at, 1);
  };
}

/**
 * The MDX plugin the website builds its docs with. Pages may be .mdx (Markdown with the docs' components) or .md (plain Markdown, such as the
 * SDK's guides); both compile to components drawn with `@misty-ui/desktop`'s `docsMdxComponents`.
 */
export function docsMdx() {
  const plugin = mdx({
    include: /\.mdx?$/,
    remarkPlugins: [remarkFrontmatter, remarkGfm, remarkPageTop],
  });
  const transform = plugin.transform;
  return {
    ...plugin,
    enforce: "pre",
    transform(code, id, ...rest) {
      if (id.includes("?")) return null;
      return transform.call(this, code, id, ...rest);
    },
  };
}

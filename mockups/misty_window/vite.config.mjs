import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import { rehypeCode, rehypeToc, remarkHeading } from "fumadocs-core/mdx-plugins";
import { viteSingleFile } from "vite-plugin-singlefile";
import { resolve } from "node:path";

const here = import.meta.dirname;
const ui = resolve(here, "../../../misty-ui");

// The official marks the page draws. Only these are packed into the file.
export const usedMarks = [
  "agy", "claude-color", "codex", "gemini", "grok", "github", "gitlab", "bitbucket", "jira", "linear",
  "google-drive", "onedrive", "dropbox", "aws", "notion", "figma", "sentry", "cloudflare-color", "vercel",
  "supabase", "stripe", "canva", "posthog", "atlassian", "microsoft-logo", "microsoft-word", "chrome",
];

const inlineMarks = {
  name: "inline-marks",
  enforce: "pre",
  transform(code, id) {
    // The page uses one emoji; the rest would be split into files of their own.
    if (id.endsWith("twemoji_urls.ts")) return code.replace("twemoji/*.svg", "twemoji/1f389.svg").replace("?no-inline", "?inline");
    if (!id.endsWith("mark_assets.ts")) return;
    return code.replace(/import (\w+) from "\.\/marks\/([^"]+)\.svg\?no-inline";/g, (_, name, mark) =>
      usedMarks.includes(mark) ? `import ${name} from "./marks/${mark}.svg?inline";` : `const ${name} = "data:,";`,
    );
  },
};

const compile = mdx({
  remarkPlugins: [remarkFrontmatter, remarkGfm, remarkHeading],
  rehypePlugins: [rehypeCode, rehypeToc],
});

export default defineConfig({
  root: here,
  plugins: [
    inlineMarks,
    { ...compile, enforce: "pre", transform: (code, id) => (id.includes("?raw") ? undefined : compile.transform(code, id)) },
    react(),
    tailwindcss(),
    viteSingleFile(),
  ],
  resolve: {
    alias: { "@misty/ui": resolve(ui, "src") },
    dedupe: ["react", "react-dom"],
  },
  // Hosts refuse the replacement character, which one library holds as text; escape it.
  esbuild: { charset: "ascii" },
  build: { target: "es2022", reportCompressedSize: false, chunkSizeWarningLimit: 20000 },
  server: { host: "127.0.0.1", port: 5197, strictPort: true, fs: { allow: [resolve(here, "../../..")] } },
});

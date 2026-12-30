import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
// @ts-expect-error a plain script with no types
import { resolveSources } from './scripts/docs/sync_sources.mjs'
// @ts-expect-error a plain script with no types
import { sharedDependencies } from './scripts/docs/shared_dependencies.mjs'
// @ts-expect-error a plain script with no types
import { docsMdx } from './scripts/docs/mdx_plugin.mjs'

const docsSources = resolveSources() as Record<string, string>

function isLocalAPIBase(value?: string) {
  const apiBase = value?.trim();
  if (!apiBase) {
    return false;
  }

  try {
    const url = new URL(apiBase);
    return ["localhost", "127.0.0.1", "::1"].includes(url.hostname);
  } catch {
    return /^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::|\/|$)/i.test(apiBase);
  }
}

function apiProxyTarget(value?: string) {
  const rawTarget = value?.trim();
  if (!rawTarget) {
    return undefined;
  }

  const target = new URL(rawTarget);
  if (
    !["http:", "https:"].includes(target.protocol) ||
    target.username ||
    target.password ||
    target.pathname !== "/" ||
    target.search ||
    target.hash
  ) {
    throw new Error(
      "VITE_API_PROXY_TARGET must be an HTTP(S) origin without credentials, a path, query, or fragment.",
    );
  }
  return target.origin;
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const proxyTarget = apiProxyTarget(
    env.VITE_API_PROXY_TARGET ||
      (command === "serve" ? "http://127.0.0.1:8081" : undefined),
  );
  const apiBase =
    env.MISTY_PUBLIC_API_URL?.trim() ||
    env.VITE_API_BASE?.trim() ||
    (command === "serve" ? "/v1" : undefined);
  if (command === "build" && mode === "production" && isLocalAPIBase(apiBase)) {
    throw new Error(
      "Production builds cannot use a localhost MISTY_PUBLIC_API_URL. Set MISTY_PUBLIC_API_URL to the deployed API URL or omit it to use /api.",
    );
  }

  return {
    plugins: [docsMdx(), react({ include: /\.(mdx?|[jt]sx?)$/ }), tailwindcss()],
    define: {
      "import.meta.env.MISTY_PUBLIC_API_URL": JSON.stringify(apiBase ?? ""),
    },
    optimizeDeps: {
      exclude: ["@misty/ui"],
    },
    server: {
      fs: {
        allow: [
          process.cwd(),
          ...Object.values(docsSources),
        ],
      },
      host: "127.0.0.1",
      port: 5176,
      strictPort: false,
      proxy: proxyTarget
        ? {
            "/api": {
              target: proxyTarget,
              changeOrigin: true,
              xfwd: true,
            },
            "/v1": {
              target: proxyTarget,
              changeOrigin: true,
              xfwd: true,
            },
          }
        : undefined,
    },
    resolve: {
      dedupe: sharedDependencies(docsSources.ui, fileURLToPath(new URL(".", import.meta.url))),
      alias: [
        { find: "@", replacement: fileURLToPath(new URL("./src", import.meta.url)) },
        { find: /^@misty\/ui\/styles\.css$/, replacement: `${docsSources.ui}/styles/index.css` },
        { find: /^@misty\/ui\/desktop\.css$/, replacement: `${docsSources.ui}/styles/desktop.css` },
        { find: /^@misty\/ui$/, replacement: `${docsSources.ui}/src/index.ts` },
        { find: "@docs-ui", replacement: docsSources.ui },
      ],
      preserveSymlinks: true,
    },
  };
})

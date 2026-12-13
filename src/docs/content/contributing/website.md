---
title: The website
order: 2
---

# The website

How to run and change mistysys.com: the marketing pages, the pricing page, sign-in and account settings, the legal pages and the docs. It's a Vite and React app served by a Cloudflare Worker, in [misty-website](https://github.com/misty-org/misty-website).

## Run it

```bash
npm install
npm run dev        # http://127.0.0.1:5176
```

If port 5176 is taken, Vite picks the next free one and prints it.

Locally, browser API requests go to `/v1`, which the dev server proxies to `http://127.0.0.1:8081`, or to `VITE_API_PROXY_TARGET` if set. `MISTY_PUBLIC_API_URL` sets the API address for a build. It is bundled into the site, so the git-ignored `.env` holds only public browser settings.

## Checks

There is no hosted CI. Run the checks before you push:

```bash
npm run typecheck
npm run lint
npm test           # unit tests (Vitest)
npm run test:e2e   # Playwright
npm run build
```

## The docs

The docs are part of the website, at `/docs`. Their pages are in `src/docs/content/`, and their code in `src/docs/`. See [The docs site](/docs/contributing/docs-site). docs.mistysys.com is an old address: the Worker moves every request there to the same page under mistysys.com/docs.

## Setup links and checkout

- `/setup` is where a server's setup email points: `https://mistysys.com/setup#server=<host>&key=<key>`. The page reads the fragment in the browser, keeps it only in memory, clears it from the address bar and offers `misty://setup?server=<host>&key=<key>`. The fragment never reaches the website's server, and nothing on the page sends or logs it.
- Get Plus and Get Pro post the signed-in account's proof to `https://billing.mistysys.com/checkout`, which redirects to Stripe Checkout. Stripe returns to `/cloud/welcome`.
- Hosts and links live in `src/lib/site.ts`. The plan numbers in `src/pages/Pricing/plans.ts` must match the Cloud server's account limits and [Plans](/docs/reference/plans).

## Deploy

`wrangler.jsonc` declares the `misty-website` Worker. It serves `dist/` as static files and falls back to `index.html` for app routes. `npm run deploy:website` builds and deploys it. With Cloudflare Workers Builds, use `npm run build` as the build command and `npx wrangler deploy` as the deploy command. `mistysys.com` and `docs.mistysys.com` are both custom domains on the Worker, which runs before every request so it can move docs.mistysys.com to mistysys.com/docs.

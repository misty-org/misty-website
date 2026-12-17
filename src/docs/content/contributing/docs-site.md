---
title: The docs site
order: 3
updated: 2026-12-01
---

# The docs site

How these docs are built and where each page comes from. They are part of the website, [misty-website](https://github.com/misty-org/misty-website), served at mistysys.com/docs and drawn with `@misty/ui`.

## Where pages come from

| Section | Source |
| --- | --- |
| Get started, Using Misty, Self-hosting, Reference, Contributing | `src/docs/content/<section>/<page>.md` or `.mdx` in misty-website |
| SDK | `packages/sdk/docs/*.md` in [misty](https://github.com/misty-org/misty/tree/main/packages/sdk) |
| Design system | `DESIGN.md` in [misty-ui](https://github.com/misty-org/misty-ui) |
| Components | `site/content.ts` in misty-ui: each component's live example, props and guidance |

Every page is Markdown (`.md`) or MDX (`.mdx`, Markdown with the docs' components) with `title` and `order` in its front matter, and optionally `updated`. Pages link to each other by path, as `/docs/<section>/<page>`. Every element is drawn by `docsMdxComponents` from `@misty/ui`, which also gives MDX pages `Callout`, `Steps`, `Step`, `CodeTabs`, `Tabs`, `Tab`, `Cards`, `Card`, `FileTree` and `PropsTable`.

`src/docs/sources.ts` is the one place that names a source and lists the sections. `scripts/docs/sources.json` says where misty-ui and misty come from: a sibling checkout in development, or a clone at a pinned ref for a build (`DOCS_SOURCES=pinned`).

The plan numbers in [Plans](/docs/reference/plans) are copied from the website's `src/pages/Pricing/plans.ts`. Change them together.

## Run it

Keep misty-ui and misty checked out beside misty-website, then run the website:

```bash
npm install
npm run dev     # the docs are at http://127.0.0.1:5176/docs
```

Edit a page in any of the three repositories and it updates at once. See [The website](/docs/contributing/website) for the checks and deploying.

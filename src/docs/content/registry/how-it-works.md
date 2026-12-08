---
title: How the registry works
order: 1
---

# How the registry works

Misty's registry is the one open, reviewed list of what a person can add to Misty, shown in Explore.

## What it lists

The registry lists apps, engines and connectors (MCP servers). It is open source under the AGPL-3.0-or-later. Explore shows only its apps; engines are set up in Misty's **Settings › Agents**, and connectors are added to an agent from its **Activity**. The registry lists no skills, plugins, prompts or command-line tools, and nothing is read from an engine's own marketplace.

## Two kinds of app

Misty makes no apps of its own, and apps come only from the reviewed registry. An app is a web build. It is never a pasted address and never a website: a website opens in the person's own browser. A person installs an app on their own computer, and it opens in whichever Space their window shows. 

- **A maker's own web build.** The entry names the maker's repository, the version it is pinned to, the address of the maker's release zip (or `.war`) as `source`, the checksum GitHub reports for it, and the maker's own icon. The registry keeps an unchanged copy of that zip at `registry.mistysys.com/apps/<id>-<version>-<first 12 of the checksum>.zip`, the entry's `url`, so every app comes from one place. When a person installs the app, Misty downloads the copy and checks it against the pinned checksum. That checksum is the maker's own, so the copy can't differ from the release. Misty then adds a small wrapper around it (`manifest`, `add_copies`, `strip_top`) and leaves the maker's files unchanged.
- **A web build the registry makes** (`build: true`). For an app under MIT, Apache-2.0, GPL-3.0 or AGPL-3.0 whose maker publishes no web build, a recipe here builds it from one pinned upstream commit. The registry hosts the zip at `registry.mistysys.com/apps/`, pinned by its checksum like any other. A zip is uploaded once and never replaced: its name carries the recipe's version and a fingerprint of its files, so any change to a recipe makes a new zip under a new name. See [Maintaining the registry](/docs/registry/maintaining).

An app's name says what is installed, and the makers' trademarks never brand Misty. The icons are the makers' own, loaded from their repositories.

## What the repository holds

The repository holds no app and no binary. The registry hosts every app's zip, both the ones it builds and the unchanged copies of makers' releases, beside the signed index, and none of them is committed.

The repository holds only what people write: the apps, the connectors, the engines, and `pins.json`, each app's pin. The index itself is made afresh at every publish, at least once a day.

| Path | What it holds |
| --- | --- |
| `apps/<id>.json` | What the registry says about an app. See [Add an app](/docs/registry/add-an-app). |
| `builds/<id>/` | How the registry builds an app it makes. |
| `integrations/`, `apps/<id>/integration.ts`, `builds/<id>/integration.ts` | Integrations, the scripts Misty loads into a running app. |
| `pins.json` | Each app's pin, written by `scripts/refresh.ts`. |
| `mcps/`, `engines/` | Connectors and engines. See [Connectors and engines](/docs/registry/connectors-and-engines). |

## Where everything comes from

| Kind | What | Where it comes from |
| --- | --- | --- |
| `apps` | Open-source web builds | Picked by hand (`apps/<id>.json`), pinned by `refresh` |
| `mcps` | Connectors: MCP servers hosted at the maker's address, run from the maker's package, or both | Picked by hand (`mcps/<id>.json`) |
| `engines` | Engines | Picked by hand |

Connectors are listings: `id`, `name`, `description`, `maker`, one of the registry's categories, a `rank` to sort by, and where the listing came from. A connector carries no license, since nothing of it is copied. `scripts/kinds.ts` holds the kinds, the categories and the size limits.

## The index and its shards

`index.min.json` is the one file Misty starts from. It holds nothing but pointers, so it stays small however much is listed. Each pointer is a shard's path with its checksum and size:

- One shard per section Misty reads whole at launch: `sections.categories`, `apps`, `engines` and `picks`, at `index/sections/<name>.<checksum>.json`.
- For the connectors, a top shard and one shard per category (`listings.mcps`), read only when someone opens the list.

A shard is named by its own checksum, so it never changes under its name, and Misty checks it against the root. Publishing signs the exact bytes of the root with the registry's key into `index.min.json.sig`, and that one signature covers every shard.

`npm run check` fails when the root passes 1 MB or a shard passes 6 MB. A listing that grows that big is split further, never read whole.

## The blob store

Everything else Misty fetches from the registry is a blob: a file at `registry.mistysys.com/blobs/<sha256>`, named by the sha256 of its exact bytes, uploaded once and never replaced. Misty checks each blob against that sha256 and its size. Installs and previews come from the blob store, never from GitHub.

- Each app's `logo`, `banner` and `screenshots`, and each listing's maker's face (`avatar`, their GitHub picture), are copies in the blob store. An app keeps the addresses they were copied from as `logo_source`, `banner_source` and `screenshots_source`.

## How it reaches people

The registry works the way Homebrew's does. This repository is where entries are reviewed, like homebrew-core, and nobody's Misty reads it.

1. A change lands by pull request, after `ci.yml` checks it. A maintainer tries each new or moved app in Misty before it merges.
2. On every merge, and once a day, `publish.yml` builds the index from the pinned apps and stamps `index.min.json` with the time it was published. It signs the file's exact bytes with the registry's Ed25519 key into `index.min.json.sig` (`{ kid, alg, signature }`) and puts both at `https://registry.mistysys.com/index.min.json`.
3. Misty fetches that file when it starts, if its copy is more than a day old, and asks only for a newer one. It checks the signature against the keys it carries (`REGISTRY_KEYS`) and that the file is no older than the one it has, then keeps it in `misty.db`. A file that fails either check is dropped, and the last good one stays.
4. A Misty release carries `index.min.json` as it was at release time (`npm run sync:registry` in `misty`), for its first run before it has fetched anything.

People's computers never call GitHub's API for the registry. Only the registry's own workflows do.

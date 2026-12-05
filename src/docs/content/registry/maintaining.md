---
title: Maintaining the registry
order: 4
---

# Maintaining the registry

This page covers how the registry builds apps, moves pins, publishes the index and keeps its signing key.

## Builds and recipes

`builds/<id>/` says how the registry builds an app, as small text files:

- `recipe.json`: the upstream repository, the exact commit, its version and license, the folders a sparse checkout needs, and `sdk`, the `misty-sdk` commit an app built on it uses.
- `build.sh`, run in the checkout with `OUT` to fill.
- `patches/*.patch`, applied before `build.sh`.
- The app's `integration.ts`.

A recipe may pin a commit of the maker's own source while their latest release lacks what agents need. A patch only exposes what the app already has so agents can drive it, such as the Craft apps' `craft-web-api` over their own control channel. It never changes how the app looks or behaves, every file it touches says it was changed, and it is dropped once the maker's release has what it adds. A patch that no longer applies fails the build, so nothing ships half-patched. There are no forks.

`npm run build:apps [id]` builds each recipe into `work/builds/` (gitignored) with its checksum. The zip keeps the upstream's `LICENSE`, and `NOTICE` credits it.

## Shipping builds

Builds are made on a maintainer's computer, never in CI.

`npm run ship:apps [id...]` (`scripts/ship_builds.ts`) builds each recipe whose zip isn't at `registry.mistysys.com/apps/` yet and uploads it, which needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. It then pins every hosted zip into `pins.json`, which the maintainer commits.

`npm run check:builds` fails while a recipe's zip isn't the one `pins.json` pins, or isn't hosted at its size. `ci.yml` and `publish.yml` both run it.

## Pins and refresh

`pins.json` holds each app's pin, written by `scripts/refresh.ts`, and the index's apps are every app it pins. A built app is pinned there once its zip is hosted.

`npm run refresh [id...]` moves each pin to the maker's latest release. Nothing is downloaded: it pins the checksum GitHub reports for the maker's release zip, with the release's address as `source` and the registry's copy of it as `url`. Set `GITHUB_TOKEN` to avoid the anonymous rate limit.

`refresh.yml` runs refresh every day and lists the pins to move in the run's summary. It commits nothing: a maintainer runs `node scripts/refresh.ts`, tries the moved apps, and commits `pins.json`.

## Local builds

A local build's pin, with a `file:` address, goes to `work/apps.local.json` instead of `pins.json`. A debug build of Misty started with `MISTY_LOCAL_APPS` set to that file lists those apps over its registry and installs them from `work/builds/` only. A release build ignores both.

## Integration bundles

Integrations import `@misty/sdk` like any module. `scripts/integrations.ts` bundles each one with the SDK into the one script Misty loads, minified, with esbuild from that SDK's own lockfile. The SDK is the `misty-sdk` commit `integrations/sdk.json` names. A local build (`work/apps.local.json`) bundles with the `misty-sdk` checkout beside this one instead, when there is one.

The bundles are this repository's own code, so they are never copied into the registry and never pinned. The index works out each one's checksum from the code every time it is built (`scripts/files.ts`), so changing an integration or `integrations/sdk.json` needs no new pin. The index names each bundle by its checksum, `{ url, sha256, size }` at `registry.mistysys.com/files/<sha256>.js`. Publishing uploads them (`scripts/ship_files.ts`), and Misty fetches one when it installs the app, checks it and keeps it.

## Publishing

`.github/workflows/publish.yml` runs on every push to `main`, once a day, and by hand. It compiles nothing. Once `npm run check` and `npm run check:builds` pass, it:

1. Copies each maker's release zip that isn't in the bucket yet (`scripts/ship_mirrors.ts`). It downloads the pin's `source`, keeps it only if it is the file the pin's checksum names, and uploads it once under a name made of that checksum, never replaced.
2. Builds the index, checks it, and uploads the integration bundles.
3. Crawls the sources (`--jobs 8`).
4. Bundles each plugin and skill at its commit, copies the apps' pictures and the makers' faces, and uploads the new blobs (`scripts/ship_blobs.ts`).
5. Copies each speech, text and picture model into the blobs.
6. Checks what the blobs added to the index, signs the index and uploads it.

The blob steps write `work/blobs/`, `work/bundles.json` and `work/images.json`, which `build` reads. An entry they have nothing for has none. `publish.yml` keeps those files between runs, so what didn't change isn't made again.

## Commands

| Command | What it does |
| --- | --- |
| `npm run check` | Validates the registry and runs its tests. Fails when an entry is incomplete or a part of the index is too big. |
| `npm run build` | Writes the index to `site/`, to try locally. |
| `npm run build:apps [id]` | Builds recipes into `work/builds/`. |
| `npm run ship:apps [id...]` | Builds and uploads what isn't hosted yet, then pins it in `pins.json`. |
| `npm run check:builds` | Checks every recipe's zip is the pinned one and hosted at its size. |
| `npm run refresh [id...]` | Moves pins to the makers' latest releases. |
| `npm run crawl` | Reads the sources into `work/crawled/`. |
| `npm run bundle` | Bundles each plugin and skill, after the crawl. |
| `npm run images` | Copies the apps' pictures and the makers' faces. |
| `npm run mirror:speech` | Copies the speech, text and picture models' files into the blob store. |
| `npm run add:mcp` | Writes an MCP server's file from the official MCP registry. |
| `npm run discover` | Finds repositories to add as sources. |
| `npm run keygen` | Makes the signing key. |

## The signing key

Make the key once:

```bash
mkdir -p -m 700 ~/.config/misty-registry && npm run keygen -- ~/.config/misty-registry/misty-registry.pem
```

The key sits in its own folder beside Misty's updater key (`~/.config/misty-release/`), never in `~/.misty`. The private key never enters the repository: it lives in the `REGISTRY_SIGNING_KEY` secret, with `REGISTRY_KEY_ID` as a variable when the key's id isn't `misty-registry`. The public key the command prints goes into Misty's `REGISTRY_KEYS` (`src-tauri/features/registry/mod.rs`).

## Rotating the key

1. Add the new public key to Misty's `REGISTRY_KEYS`.
2. Ship that Misty release.
3. Switch the `REGISTRY_SIGNING_KEY` secret to the new key.

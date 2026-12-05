---
title: Add an app
order: 2
---

# Add an app

Anyone can submit an app, or an integration for one, as a pull request to the registry.

## The app's entry

An app's entry is `apps/<id>.json`, the same shape as a maker's own `misty-app.json`. When the maker keeps a `misty-app.json` at the top of their repository, it always wins: `refresh` reads it first, and the file in the registry then only says the app is listed.

The entry holds:

- `name`, `maker`, an optional one-line `description`, and `upstream`, the maker's repository as `owner/name`.
- `web_asset`, which release asset is the web build. In it, `{version}` stands for the release's version, and `*` stands for any part of a name the maker changes each release (a commit, or a version spelled `4_2_2`), as long as one asset matches.
- `icon`, the path of the maker's own icon in their repository, and optionally `icon_render`, how it renders by `@misty/ui`'s marks rules: `color` as drawn (the default), `theme` for a one-color icon that follows the theme, or `plate-dark` or `plate-light` where it would disappear on one theme. Where the icon's art sits small inside a tile of its own, `icon_crop` (above 0, at most 0.4) is the share of each edge that is margin around it, cut away wherever the logo shows at a tab's size so the art fills it.
- Optionally a `banner`, a wide picture for Explore's featured card and the top of the app's details, and up to 8 `screenshots`. Both are paths in the maker's repository.
- `category`, one of the registry's categories, which Explore's Apps page and Misty's apps launcher group by. It is carried into the index at build, so changing it needs no new pin.
- The wrapper Misty adds around the release: `strip_top` (whether the release sits in one folder), `add_copies`, and the `manifest`.

Licenses must be OSI-approved. Source-available licenses aren't taken.

## The manifest

The `manifest` is what Misty writes around the release:

- `entry`, the page that opens. It may hold `{version}`, for a release whose page is named after its version.
- `logo`, a path inside the bundle.
- `opens`, the kinds of file it opens.
- `permissions`: any of `files`, `chat.post`, `rooms`, `members`, `agents` and `local`.
- `platforms`: `macos`, `windows` or `linux`. None means all.
- `network`, the hosts the app may reach. A host that spends money is written `{ "host": "api.example.com", "paid": true }`.
- `own_origin`, `inline_scripts` and `shim`.
- `eval_scripts`, only for an app whose own code builds functions from strings, such as a bundled parser.
- `brief`, the app's brief for agents, at most 2000 characters: what the app is for, where its main controls are, the files it opens and saves, and how to do the few things people ask most with its tools. Misty hands it to agents with the app's tools.

## Packages

An app whose web build needs a server on this computer, such as Moku with its Tsunagu, lists that server in
`packages`, beside `manifest`, and asks for `local` in `permissions`. The person sees one app: getting it gets every
package with it, and removing it removes them. Each package is pinned like a Tool, to one release of its maker:

- `id`, `name`, `maker`, `source` (the maker's GitHub repository), `license` and `version`.
- `platforms`: a build for each of `macos-aarch64`, `macos-x86_64`, `windows-x86_64` and `windows-aarch64` it has,
  each the maker's own `.zip` or `.tar.gz` release asset with its `sha256` and `size`, and `bin`, the program's path
  inside it.
- `server.ports`: the ports it asks for, by name, each 1024 or above, such as `{ "http": 6007 }`. When the app's
  page opens, Misty gives each one when it is free and another free port when it isn't, and remembers what it gave
  for next time.
- `server.args` and `server.env`: how it starts. They may hold `{data}`, the package's own data folder,
  `{origins}`, the app page's origin, and `{port.<name>}`, each port it was given.
- `server.config`: `{ "file": "tsunagu.toml", "set": { "allowed_origins": "{origins}" } }` sets those keys in a TOML
  file in its data folder before it starts, for a server that reads some settings only from its file.
- `server.ready`: how the line it prints once it listens begins. Misty opens the page only after it.

The page reaches only the ports its servers were given, on `127.0.0.1`, over HTTP and WebSocket, and finds their
addresses in `window.misty.servers` (`window.misty.servers.tsunagu.http`). Misty stops every server when it quits.

## Document categories

The manifest also names the app's `category` by what its document is made of: `text`, `canvas`, `scene`, `image`, `timeline`, `pages` or `table`, or `tools` for an app with no shared document. `notebook`, `records` and `map` are kept for apps to come. The app's document tools take the category's names (`canvas_read`, `canvas_add` and so on), as `@misty/sdk/<category>` lists them.

## Integrations

An app may have an integration:

- `mcp`: `frame` for the maker's own in-page server, or `integration`, with `integration` naming a script under `apps/<id>/` that Misty loads into the running app.
- `collab: "room"` when the app ties its state to the Space's live document (`@misty/sdk`'s `room()`), or `collab: "integration"` when the integration does that for an app that can't.

An integration is TypeScript that imports `@misty/sdk` like any module, type-checked against the SDK by the registry's `tsconfig.json`. A built app's integration is `builds/<id>/integration.ts` and any other's is `apps/<id>/integration.ts`. The Craft apps share `integrations/craft.ts` (`integration_shared`). The checks fail when the integration an app needs is missing. How integrations are bundled and served is on [Maintaining the registry](/docs/registry/maintaining).

## Submitting it

1. Add `apps/<id>.json`, and the integration if there is one.
2. Run `npm run refresh <id>` and `npm run check`.
3. Try the app in Misty, below.
4. Open the pull request.

## Trying an app

An app is listed only once agents can use it and a maintainer has seen them do it. The maintainer installs the app in a development Misty, opens it in a Space, and asks an agent on each of the four engines (Claude Code, Codex, Antigravity and Grok) to do what its brief says people ask for most, watching each run in the tab.

For a built app, its patches applying to its pinned source is part of building it, so a patch that no longer applies fails the build.

## Merging is the approval

Every app `pins.json` pins is listed. So a pull request that adds an app or moves its pin merges only once a maintainer has tried that version.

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
- `icon`, the path of the maker's own icon in their repository, and optionally `icon_render`, how it renders by `@misty/ui`'s marks rules: `color` as drawn (the default), `theme` for a one-color icon that follows the theme, or `plate-dark` or `plate-light` where it would disappear on one theme.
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
- `local_server`, for an app that is a front end to a server the person runs themselves on this computer, such as Moku's Tsunagu: `{ "name": "Tsunagu", "port": 6007 }`, with `local` in `permissions`. Once the person allows it, the app may reach that one port on `127.0.0.1` and `localhost`, over HTTP and WebSocket. The port is 1024 or above. Misty never installs, starts or stops the server, and a private address on any other computer is never reachable.
- `own_origin`, `inline_scripts` and `shim`.
- `eval_scripts`, only for an app whose own code builds functions from strings, such as a bundled parser.
- `brief`, the app's brief for agents, at most 2000 characters: what the app is for, where its main controls are, the files it opens and saves, and how to do the few things people ask most with its tools. Misty hands it to agents with the app's tools.

## Document categories

The manifest also names the app's `category` by what its document is made of: `text`, `canvas`, `scene`, `image`, `timeline`, `pages` or `table`, or `tools` for an app with no shared document. `notebook`, `records` and `map` are kept for apps to come. The app's document tools take the category's names (`canvas_read`, `canvas_add` and so on), as `@misty/sdk/<category>` lists them.

## Integrations

An app may have an integration:

- `mcp`: `frame` for the maker's own in-page server, or `integration`, with `integration` naming a script under `apps/<id>/` that Misty loads into the running app.
- `collab: "room"` when the app ties its state to the Space's live document (`@misty/sdk`'s `room()`), or `collab: "integration"` when the integration does that for an app that can't.

An integration imports `@misty/sdk` like any module. A built app's integration is `builds/<id>/integration.js` and any other's is `apps/<id>/integration.js`. The Craft apps share `integrations/craft.js` (`integration_shared`). The checks fail when the integration an app needs is missing. How integrations are bundled and served is on [Maintaining the registry](/docs/registry/maintaining).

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

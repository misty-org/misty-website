---
title: Other entries
order: 3
---

# Other entries

Beside the apps, the registry lists MCP servers, skills and plugins, engines, tools and ignore templates.

## MCP servers

Only big names are listed, by hand, in `mcps/<id>.json`. A server earns a place by being one a person would look for: roughly a repository with a thousand stars, or a hosted service of a known maker. Anyone can ask for one.

- `npm run add:mcp -- <registry name>` writes a server's file from the official MCP registry (`registry.modelcontextprotocol.io`) for review. A hosted address is kept only if it signs in the way Misty offers, found by asking it as Misty's own sign-in would. A package is pinned at the version listed.
- `npm run add:mcp -- --stars 1000` proposes every server whose repository has that many stars.

The MCP registry itself holds some 70,000 servers, mostly the same services listed again and again, so it is a place to look things up and is never mirrored.

## Sources

A repository that holds skills or plugins is a source, as an extension repository is in Keiyoushi's. `sources/<id>.json` names the repository (`repo`, optionally `ref`), a `priority`, and what to read: `skills.paths`, and `plugins.index`, the repository's marketplace file (`.claude-plugin/marketplace.json`).

`npm run discover` searches GitHub for repositories with real skills or a marketplace and enough stars (`--stars`, 500 by default). With `--write` it adds them as sources.

## The crawl

`npm run crawl` reads each source at its latest commit, fetching only the files it reads, into `work/crawled/<id>.json`. Every entry is pinned to that commit, and its id starts with the source's. Plugins are taken only when they live inside the repository. `publish.yml` runs the crawl at every publish.

- **Licenses.** A skill takes the license of its own `LICENSE` file, else the one its front matter names, else the repository's. A plugin takes its folder's license or the repository's. Anything whose license isn't one Misty may carry, or can't be told, is left out and counted.
- **Categories.** Each listing sorts under one of the registry's categories, chosen from its folder, name and description (`categorize` in `scripts/crawl_lib.ts`), never a free word, so the same thing isn't filed two ways.
- **Rank.** Each listing carries its repository's stars as its `rank`, so Explore can put the most used first.
- **Duplicates.** Each listing carries a `digest` of its text. When two sources hold the same thing, the one from the source with the lowest `priority` stays and names the others in `also`, and the rest are not listed. Different things with the same name stay apart, their ids told apart by their folder. An entry written by hand always wins, and a crawl never lists it again.

## Engines

`engines/<id>.json` says how Misty installs an engine's CLI and where it comes from, and nothing else. An engine's models, modes, plugins, skills and connectors stay the engine's own.

## Tools

`tools/<id>.json` is a command-line program Misty needs and runs for the person. Examples are the GitHub CLI (`gh`), which signs in with GitHub's own browser sign-in so git reaches a Project's repository, and Git itself on Windows (MinGit). Explore lists tools beside the engines.

An entry names the tool (`id`, `name`, `maker`, `source` for the maker's GitHub repository, its `license` and an optional one-line `description`), the `version` it is pinned to, and `platforms`. For each platform Misty runs on (`macos-aarch64`, `macos-x86_64`, `linux-x86_64`, `linux-aarch64`, `windows-x86_64`, `windows-aarch64`) it gives the maker's own `.zip` or `.tar.gz` release asset of that version (`url`), its `sha256` and `size`, and `bin`, the program's path inside the archive. A tool lists only the platforms it is offered on: Git is listed for Windows alone.

Misty downloads the asset when someone gets the tool, checks it against its sha256, unpacks it into `<shared>/tools/<id>/` and runs it from there. Moving a tool to a new release is a pull request that changes its `version`, urls, checksums and sizes, taken from the maker's own checksums.

## Ignore templates

`ignore/<id>.json` is an ignore template for a kind of project, such as Node, Python, Rust, Unity, Xcode or video work. It has:

- `name`.
- `markers`, which show a folder is that kind of project: a file's name, `*.ext` for any name ending so, or a trailing `/` for a folder.
- `rules`, `.gitignore` lines that only leave things out.

When a folder holds a marker and its `.mistyignore` lacks the rules, Files offers to add them there. Ignore templates aren't shown in Explore.

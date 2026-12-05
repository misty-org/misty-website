---
title: Other entries
order: 3
---

# Other entries

Beside the apps, the registry lists MCP servers, skills and plugins, speech models, text and picture models, engines, tools and ignore templates.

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

## Speech models

- `speech/hearing/<id>.json` is a speech recognition model Misty can hear with. Misty picks one for the person from their languages and what their computer can run, so nobody has to choose.
- `speech/support/<id>.json` is what every hearing model needs beside it, such as Silero VAD, which finds where speech starts and ends.

A speech entry pins the release asset sherpa-onnx publishes for the maker's model (`package`: its url, `sha256`, size, and the folder it unpacks to) and names the files Misty loads from it. It says what it covers (`languages`, `*` for any), what it takes (`disk_mb`, `memory_mb`) and how it compares (`accuracy` and `speed`, 1 to 3).

Only open models are listed, under Apache-2.0, MIT, CC-BY-4.0 and the like. Nothing non-commercial is listed, and nothing whose weights or training data carry such terms. A CC BY model names its `credit`, which Misty shows.

## Text, picture, caption and voice models

`models/text/<id>.json`, `models/picture/<id>.json`, `models/captions/<id>.json` and `models/voice/<id>.json` are optional models that run on the person's computer on ONNX Runtime, in Misty's worker (`misty-agents`), as each one's `recipe` says. They find documents by what they mean and photos by what they show, describe pictures, and give the voice everything Misty says aloud is spoken in. Nothing is downloaded until someone gets one in Explore.

A text or picture model's entry has:

- `id`, `name`, `maker`, `source`, `license` (MIT or Apache-2.0) and `description`.
- Its `tasks`: `embed-text`, `embed-picture` or `label`.
- Its `recipe`, the length of what it embeds (`dimensions`), its `languages`, `disk_mb` and `memory_mb`.

The `recipe` tells Misty how to run the model, so a new model needs no new Misty. Each task needs its part of the recipe:

- `text`: which file, `query_prefix` and `passage_prefix`, `max_tokens`, `pad_to_max`, `attend_padding`, which `output` to read, and its `pooling` (`mean`, `first` or `pooled`).
- `picture`: which file, its `input` and `output`, `pooling`, and `size`, `mean` and `std` when its preprocessor config doesn't say.
- `label`: the phrase a picture's labels are written into, such as `a photo of a {}.`.

A voice model's recipe is a `speech` recipe: its talker, code predictor and codec decoder, how it samples, and its voices, each under the `key` an agent keeps.

A model's `package` is one file, one archive, or a list of files from a Hugging Face repository pinned at a full commit (`https://huggingface.co/<org>/<repo>/resolve/<commit>/<path>`), each with its `sha256` and size. Its `files` name what Misty loads, each the name of one of those files or a path in the archive: the `model`, its `tokenizer` and `config`, and the files its recipe names. A picture model's `text_model` puts what is searched for in the pictures' space.

`npm run mirror:speech` copies the speech, text and picture models' files into the blob store.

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

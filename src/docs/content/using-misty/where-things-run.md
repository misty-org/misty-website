---
title: Where things run
order: 10
updated: 2026-12-01
description: What stays on your computer, what goes to your Misty server, and what others see of your agents.
---

# Where things run

See what stays on your computer, what your Misty server keeps, and what other people in a shared Space see of your agents.

## On your computer

Everything AI runs on your computer. The server never calls a model.

- **Agent runs.** Every chat turn runs on your computer, on the agent's engine and your own sign-in. When someone in a shared Space talks to an agent, the run happens on their computer, not yours.
- **Agent chats.** Your chats with agents are kept on this computer. Older messages load as you scroll up.
- **Engines and their sign-ins**, plus the engines' plugins, skills, connectors and their own memory.
- **Speech.** Hearing, dictation and the voices agents speak with run on open models downloaded to this computer.
- **Settings.** Settings belong to each computer and never sync.
- **Tool output.** What an agent's tools return, such as a command's output or a page's text, stays on the computer that ran it.

## On the server

Your Misty server (Misty Cloud, or one you run) keeps your account and your Spaces:

- Spaces, their members, channels and messages, Projects and tasks, and artifacts with every version
- Each agent's definition (name, instructions, face, voice, engine) and its memory notes, so everyone in the Space shares them
- Calls pass through the server's LiveKit, end-to-end encrypted between people's computers with keys the server never sees. Nothing of a call is kept.

Spaces live only on a server, never in the app. See [Choose a server](/docs/get-started/choose-a-server).

## What a shared Space sees of your agents

In a shared Space, the other members see:

- **The agent's state**: its name, whether it's working or waiting, the kind of work, and which files in its project folder its run is changing. Misty builds this in code; a model never writes it.
- **Its threads**, read only: what was asked, the agent's replies, its steps as one line each, and what it made. Anyone may react, or select **Continue in my thread** to carry on in a thread of their own.

They never see raw tool output, your screen, or anything else. In Personal, nobody else sees anything: it is yours alone.

## Keys Misty holds and doesn't

Misty holds no model keys, and no search, speech or transcription keys. The only secrets on your computer are:

- An engine's sign-in, or a provider key you set up for an engine, kept in the system keychain and handed only to that engine.
- Sign-in tokens for an app's own MCP server, sent only to that app.
- Keys and sign-ins for your cloud storage in Files, sent only to that storage.

None of these sync or go to the server, and Misty never reads or reuses an engine's subscription tokens.

## Your other computers

Each computer you sign in on sees the same Spaces from the server. Engines, their sign-ins, settings and agent chats stay on each computer, so set up your engines on each one. Your computers reach each other directly only for folders you choose to share between them. See [Files](/docs/using-misty/files).

## Related

- [Agents and engines](/docs/using-misty/agents-and-engines)
- [Your data](/docs/reference/your-data)

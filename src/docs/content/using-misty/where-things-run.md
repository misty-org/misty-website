---
title: Where things run
order: 10
updated: 2026-12-11
description: What runs on your computer, what your Misty server keeps, and what others see of your agents.
---

# Where things run

See what runs and stays on your computer, what your Misty server keeps, and what other people in a shared Space see of your agents.

## On your computer

Everything AI runs on your computer. The server never calls a model.

- **Agent runs.** A turn you start runs on your computer, on the agent's engine and your own sign-in. When someone else in a thread sends the message, the turn runs on their computer, not yours.
- **Engines and their sign-ins**, plus your agents' connectors and the engines' own memory.
- **Secrets in working folders.** `.env` files, keys, credentials, installed dependencies and build output in a thread's working folder stay on the computer that made them.
- **Your own files.** Folders you give an agent, and what it writes there, never leave this computer through Misty.
- **Settings.** Settings belong to each computer and never sync.
- **Tool output.** What an agent's tools return, such as a command's output or a page's text, leaves the computer that ran it only as part of a turn in an agent channel, for the people who can read that thread.

## On the server

Your Misty server (Misty Cloud, or one you run) keeps your account and your Spaces:

- Spaces, their members, channels and messages, projects and tasks
- Each project's artifacts with every version
- Each agent's definition (name, instructions, face and engine), and its memory in each of its channels: one folder per person who talks to it there
- Agent channels: each thread's messages, the agent's turns with their steps, the engine's session, the messages waiting for the next turn and the thread's working folder with its outputs. Only the members of the agent's project who can see the channel read them. The server holds which computer is running a thread's turn while it runs. Older messages load as you scroll up.
- Calls pass through the server's LiveKit, encrypted in transit. Nothing of a call is kept.

The server checks who may read and change each thing on every request. It also encrypts what agent channels hold in its database, with a key only the server has, and keeps files in a store that encrypts them on disk. Neither is end-to-end encryption, and calls aren't end-to-end encrypted either: the server can read what it keeps and could access a call while it's happening, and so could whoever runs it. On Misty Cloud, that's Misty. See [Your data](/docs/reference/your-data).

Spaces live only on a server, never in the app. See [Choose a server](/docs/get-started/choose-a-server).

## What a Space sees of your agents

In a Space, the other members see:

- **The agent's state**: its name, whether it's working or waiting, the kind of work, and which files in its working folder its run is changing. Misty builds this in code; a model never writes it.
- **Its replies to mentions**, in the text channel or thread where it was asked, with its steps as one line each.
- **Its agent channels**, for the members of the agent's project who can see the channel: every thread they may read, its turns with their steps as they happen, and who ran each turn.

Nobody else in the Space outside the agent's project reads its agent channels. Nobody sees your screen, or anything else.

## Keys Misty holds and doesn't

Misty holds no model keys and no search keys. The only secrets on your computer are:

- An engine's sign-in, or a provider key you set up for an engine, kept in the system keychain and handed only to that engine.
- Sign-in tokens for your agents' connectors and an app's own MCP server, sent only to that app.
- This computer's sign-in key, made when you sign in and kept in the system keychain. It never leaves the computer. See [Account security](/docs/using-misty/account-security).

None of these sync or go to the server, and Misty never reads or reuses an engine's subscription tokens.

## Your other computers

Each computer you sign in on sees the same Spaces from the server, agent channels and their threads included, so your agents are the same everywhere. Engines, their sign-ins and settings stay on each computer, so set up your engines on each one. Agent conversations you had before agent channels move once, the first time Misty opens after the update: each becomes a closed thread in an agent channel for its agent.

## Related

- [Agents and engines](/docs/using-misty/agents-and-engines)
- [Your data](/docs/reference/your-data)

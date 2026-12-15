---
title: Where things run
order: 10
updated: 2026-12-14
description: What runs on your computer, what your Misty server keeps, and what others see of your agents.
---

# Where things run

See what runs and stays on your computer, what your Misty server keeps, and what other people in a shared Space see of your agents.

## On your computer

The computer you choose starts the engine's command-line tool under your sign-in. The provider may process requests on its own servers. Misty's server coordinates the turn and saves the conversation.

- **Engine sessions.** The background host keeps the native session ID locally. If the person, destination, audience, access, engine, device or working folder changes, it starts a fresh session using permitted thread history.
- **Files and tool output.** Ordinary agent channels can sync working files. Local folders you grant separately stay on that computer, but material included in a reply, command output or file change can appear in the shared transcript. Check the thread audience before sending anything sensitive.
- **Other members.** People who can read the thread can follow the run and comment. They need their own signed-in engine and permission to start their own turn.

## Use your phone

1. On the computer that will run the agent, sign in to its engine. In Desktop settings, open **Computers** and turn on **Remote control**.
2. Keep the computer awake, online and signed in. You can close the Desktop window. Quitting the background host stops its ability to run work.
3. On your phone, open the thread, choose that computer and send your message. Open a waiting request in the thread to review it. Only the person who sent the request can answer from their own devices.

The server stores the queue, transcript and approval status. If your computer goes offline, a queued message stays assigned to it. To retry, open **Choose computer for queued message** on your own message. Select a ready computer, then confirm **Retry here** or **Move message**. This affects only that message. Once a run starts, you cannot move it. If delivery is uncertain, check the result before trying again.

### Engine and platform coverage

These checks used a Mac host, a local Misty server and scripted providers. They verify how Misty handles the responses. A live provider account, physical phone, push delivery and other operating systems still need separate testing.

| Engine | Background host checks |
| --- | --- |
| Claude Code | The iOS simulator sent a request with Desktop already closed, approved a command once and reopened the same thread. Separate checks covered a read-only Space Library summary, a text mention and a personal chat after the host restarted. |
| Codex | A scripted app-server completed a supervised command approval in a host test with Desktop closed. Restricted environments, including the document summary, are unavailable. |
| Grok CLI, Antigravity and other engines | Desktop support varies. The background host does not advertise these engines for phone runs. |

For Codex, signing in is one part of readiness. The host also checks the default configuration and active profile. Inherited shell values, outside instructions or settings it cannot verify can make a computer unavailable. A synced project's own Codex configuration can stop launch. Background runs disable configured MCP servers, plugins, hooks, notifications and login shells. These restrictions apply to this background workflow. They leave your local Desktop and standalone CLI settings unchanged.

### Restricted environments

Where enabled, a restricted environment uses Claude Code with local tools, working-folder sync and native session reuse disabled. A Space can grant read access to one reviewed Library document version for summarizing. The host checks the grant before starting and before saving the response. Changing that document or revoking access invalidates the grant. Personal chats and text mentions cannot inherit this Space document access.

## On the server

Your Misty server keeps your account and the conversations you can open.

- Spaces, their members, channels and messages, projects and tasks
- Each Space's artifacts with every version
- Each agent's definition (name, instructions, face and engine), and its memory in each of its channels: one folder per person who talks to it there
- Agent channels: each thread's messages, the agent's turns with their steps, a marker for resuming compatible sessions, the messages waiting for the next turn and the thread's working folder with its outputs. Only the members of the agent's project who can see the channel read them. The server holds which computer is running a thread's turn while it runs. Older messages load as you scroll up.
- Personal agents and personal Library copies, where enabled, stay under your account. Installing an agent creates an independent Space copy.
- Calls pass through the server's LiveKit service. Questions and written notes explicitly sent to an agent become messages in the chosen thread. See [Calls](/docs/using-misty/spaces-and-calls#calls).

The server checks who may read and change each thing on every request. It also encrypts what agent channels hold in its database, with a key only the server has, and keeps files in a store that encrypts them on disk. Neither is end-to-end encryption, and calls aren't end-to-end encrypted either: the server can read what it keeps and could access a call while it's happening, and so could whoever runs it. On Misty Cloud, that's Misty. See [Your data](/docs/reference/your-data).

Spaces live only on a server, never in the app. See [Choose a server](/docs/get-started/choose-a-server).

## What a Space sees of your agents

The channel and thread audience determine who can follow the conversation, including visible tool activity. A text mention can leave a reply in the original channel. Installing your personal agent shares the reviewed definition. Its private chats, Library, sign-ins and native sessions stay separate.

## Keys Misty holds and doesn't

Sign in separately to the engine on each computer you intend to use. Your engine handles its own credentials. A Space membership or agent installation gives other members no right to use that sign-in.

Your Misty device sign-in key proves that requests come from that device. See [Account security](/docs/using-misty/account-security).

## Your other computers

Each computer you sign in on sees the same Spaces from the server, agent channels and their threads included, so your agents are the same everywhere. Engines, their sign-ins and settings stay on each computer, so set up your engines on each one. Agent conversations you had before agent channels move once, the first time Misty opens after the update: each becomes a closed thread in an agent channel for its agent.

## Related

- [Agents and engines](/docs/using-misty/agents-and-engines)
- [Your data](/docs/reference/your-data)

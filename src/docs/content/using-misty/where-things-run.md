---
title: Where things run
order: 10
updated: 2026-12-21
description: What runs on your computer, what your Misty server keeps, and what others see of your agents.
---

# Where things run

Misty separates **server-backed state** from **device execution**. Your Misty server is the authority for accounts, devices, Spaces, live artifacts and synchronization; your own enrolled computers run engines, tools and workspaces. **Every run belongs to one person.**

## On your computer

A workspace lives on one owning computer—whether that is your desktop, another enrolled device, an SSH host, a container or a cloud VM. The computer you choose starts the engine's command-line tool under your own sign-in. The provider may process requests on its own servers.

- **Engine sessions.** Each workspace agent runs on its workspace computer and keeps its native session ID locally. Closing the desktop window detaches the UI while the background host continues running.
- **Files and tool output.** Working trees, uncommitted changes, raw terminal processes, provider credentials and local folder grants stay on the execution computer. They are never silently replicated to teammates.
- **No cross-owner runs.** Teammates cannot enqueue, steer, approve, claim or cancel your runs. To collaborate, each person runs their own agent against the same live Space artifact or project task.

## Use your phone

Your phone controls supported work on your own enrolled computers—either a workspace computer or a dedicated home computer running your personal [Bot](/docs/using-misty/core).

1. On the computer that will run the agent, sign in to its engine. In Desktop settings, open **Computers** and turn on **Remote control**.
2. Keep the computer awake, online and signed in. You can close the Desktop window. Quitting the background host stops its ability to run work.
3. On your phone, open your workspace session or Bot thread, choose that computer and send your message. Open a waiting request to review it. Only the owner of the run can approve or cancel it from their own devices.

The server persists ordered request state, transcript events and approval status so desktop and phone stay in sync. If a target computer is offline, it stays offline—Misty does not silently fall back to another machine. Once a run starts, you cannot move it to another device. If delivery is uncertain, check the result before trying again.

### Engine and platform coverage

These checks used a Mac host, a local Misty server and scripted providers. They verify how Misty handles the responses. A live provider account, physical phone, push delivery and other operating systems still need separate testing.

| Engine | Background host checks |
| --- | --- |
| Claude Code | The iOS simulator sent a request with Desktop already closed, approved a command once and reopened the same thread. Separate checks covered a read-only Space Library summary, a text mention and a personal chat after the host restarted. |
| Codex | A scripted app-server completed a supervised command approval in a host test with Desktop closed. Restricted environments, including the document summary, are unavailable. |
| Grok CLI, Antigravity and other engines | Desktop support varies. The background host does not advertise these engines for phone runs. |

For Codex, signing in is one part of readiness. The host also checks the default configuration and active profile. Inherited shell values, outside instructions or settings it cannot verify can make a computer unavailable. A project's own Codex configuration can stop launch. Background runs disable configured MCP servers, plugins, hooks, notifications and login shells. These restrictions apply to this background workflow. They leave your local Desktop and standalone CLI settings unchanged.

### Restricted environments

Where enabled, a restricted environment uses Claude Code with local tools and native session reuse disabled. A Space can grant read access to one reviewed Library document version for summarizing. The host checks the grant before starting and before saving the response. Changing that document or revoking access invalidates the grant. Personal sessions and text mentions cannot inherit this Space document access.

## On the server

Your Misty server holds durable product state and enforces access checks on every request:

- **Accounts and devices**: your profile, device-bound sessions, enrolled computers and second-factor configuration.
- **Spaces**: membership, text and voice channels, Space-scoped DMs and groups, projects, tasks, live collaborative artifacts with every version, and reviewed **Space** memory publications.
- **Owner-scoped sync**: your workspaces, workspace agent sessions, personal Bots, Bot delegation records, workflows and **Private** memory. Private personal content is encrypted for your authorized devices and Bot computers before upload.
- **Calls**: calls pass through the server's LiveKit service. Questions and written notes explicitly sent to an agent become messages in the chosen destination. See [Calls](/docs/using-misty/spaces-and-calls#calls).
- **Legacy agent channels (earlier releases)**: existing databases may still hold historical agent-channel threads, working folders, queued prompts and per-channel memory. They remain isolated under their original audience restrictions and server-side encryption, and pending queued items are never dispatched automatically.

Space data is not end-to-end encrypted, and calls aren't end-to-end encrypted either: the server can read Space records and could access a call while it's happening, and so could whoever runs it. On Misty Cloud, that's Misty. See [Your data](/docs/reference/your-data).

Spaces live only on a server, never only in the app. See [Choose a server](/docs/get-started/choose-a-server).

## What a Space sees of your agents

Private workspace sessions, Bot threads, prompts, reasoning and local files never broadcast to a Space. A Space sees only what you or your agent explicitly share through a Space API:

- Attributed edits to a live Space artifact (Doc, Slides, Canvas or Whiteboard).
- Replies or sanitized task updates you explicitly publish to a channel, DM, group or task.
- Reviewed knowledge you explicitly publish as **Space** memory (which never includes the source transcript by default).

## Keys Misty holds and doesn't

Sign in separately to the engine on each computer you intend to use. Your engine handles its own credentials, and Misty never sends engine keys, SSH private keys or provider sign-ins to the server. A Space membership gives other members no right to use your sign-in.

Your Misty device sign-in key proves that requests come from that device. See [Account security](/docs/using-misty/account-security).

## Your other computers

Each computer and phone you sign in on sees your Spaces, workspace catalog, agent session history and Bot threads from the server. Working trees, engines, provider sign-ins and local settings stay on each execution computer, so set up your engines on each computer you want to run work on.

## Related

- [Bots and remote computers](/docs/using-misty/core)
- [Agents and engines](/docs/using-misty/agents-and-engines)
- [Your data](/docs/reference/your-data)

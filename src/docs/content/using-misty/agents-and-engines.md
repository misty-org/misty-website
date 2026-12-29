---
title: Agents and engines
order: 1
updated: 2026-12-29
description: Set up the engines your agents run on, and give them skills, MCP servers and memory.
---

# Agents and engines

An agent does the work, and an engine runs it. Set up your engines once on each computer, then give your agents the
skills, tools and memory they need.

## Two kinds of agent

- **Workspace agents** work in a folder on your computer. You start a thread in **Build**, pick an engine, and
  give it a task. See [Working with an agent](/docs/using-misty/chats).
- **Bots** are agents you name and keep. A Bot has its own computer, instructions and schedules. See
  [Bots](/docs/using-misty/bots).

Both belong to you. Nobody else in a Space can run, steer or stop them.

## Engines

An engine is a command-line tool that runs on your computer under your own sign-in, such as Claude Code, Codex, Grok,
Gemini CLI, OpenCode or Cursor. Your agreement and your bill are with its maker. Misty adds no charge and
never sees the sign-in.

1. Open **Hub › Agents** and go to **Installed**.
2. Install the engine you want.
3. Sign in on its maker's page.

Engines and their sign-ins stay on each computer, so set them up again on every computer you use.

### The default engine

Misty runs its own small jobs on one engine. Choose it under **Default engine** in **Hub › Agents**. It has to
be an installed engine that takes images, uses Misty's tools and searches the web, such as Claude Code or Codex.

## Skills and MCP servers

Open **Hub › Extensions** to see what your engines can use on this computer:

- **Installed** lists what you have, and **Available** what you can add. **Add GitHub repo** adds skills from a
  repository.
- **MCP servers** lists the servers your engines are set up with.

## How agents use Misty

When Misty starts a run, it gives the engine Misty's own tools, with a token made for that run. The agent can then read
and change the things you can reach, such as tasks and artifacts. An agent started outside Misty has no
such access.

## Memory

Agents keep two kinds of memory:

- **Notes about a project.** Each agent keeps its own notes for the folder or repository it works in, as Markdown files
  on that computer. Open **Memory** from a conversation's **Overview** to read, edit or delete them.
- **Facts for you.** An agent can save a short fact to your private memory, for your own agents and Bots to find later.
  Facts are stored as plain text on your Misty server and protected by access checks, so keep passwords and keys out of
  them.

## Limits and approvals

**Settings › Agents** holds the rules your agents follow on this computer:

- **Limits:** stop a turn past a number of tokens or a cost, and choose how many levels of workers an agent may
  start and whether agents ask before paying.
- **Approvals:** the approvals you chose to remember. Take any of them back here.
- **Folder grants:** the extra folders you gave an agent. See [Your files](/docs/using-misty/your-files).
- **Permissions:** whether agents may control other apps on this computer.

## Related

- [Working with an agent](/docs/using-misty/chats)
- [Bots](/docs/using-misty/bots)
- [Where things run](/docs/using-misty/where-things-run)

---
title: Agents and engines
order: 1
updated: 2026-12-01
description: Make agents, pick the engines they run on, and manage what they remember.
---

# Agents and engines

Make an agent, choose the engine it runs on, and set the engine Misty uses for its own work.

## Agents and engines

An *agent* is what you make in Misty: a name, instructions, a face and a voice, running on one engine, in one Space.

An *engine* is the AI tool that does the thinking: Claude Code, Codex, Grok CLI or Antigravity, the four Misty supports. Misty starts the engine's own command-line tool under your own sign-in. You can have several agents on the same engine, and they share that engine's plugins, skills and connectors.

Misty has no model of its own. Every run happens on your computer, on the agent's engine.

## Install and sign in to an engine

1. Open **Explore › Engines**, or **Settings › Engines** where **Installed** shows each engine with its version.
2. Install the engine you want.
3. Sign in when Misty asks. The sign-in is the engine's own, and it stays with the engine on this computer.

If an agent's engine is missing or signed out, its chat offers **Install** or **Sign in** and you can't send until the engine is ready.

Engines and their sign-ins belong to each computer. Set them up again on every computer you use.

## Choose a default engine

Misty's own work (reading pages, AI cleanup for dictation, the cursor before you have an agent) runs on one engine you pick. Set it in **Settings › Engines** under **Default engine**. It has to be an installed engine that takes images, uses Misty's tools and searches the web, such as Claude Code or Codex. Setup asks you to pick one before it finishes.

## Make an agent

Agents live in a Space, and each Space has its own. To make one:

1. Open the Space's name at the top of the sidebar, then select **Manage agents**.
2. Select **New agent**.
3. Pick an **Engine**, type a **Name** and choose a **Voice**.
4. Select **Create agent**.

In Personal the agent is yours alone and shows under **Direct Messages**. In a shared Space it shows in the member list beside people, and everyone there can mention it. An agent is never copied or moved to another Space, and it knows only the Space it is in. In a shared Space, making agents is a role permission, **Make agents**, which every member has unless the Space's owner turns it off.

## Talk to an agent

- **In Personal**, open the agent under **Direct Messages** and write to it as you would to a friend.
- **In a shared Space**, mention it with **@** in a channel or a thread. It reads what came before in that channel or thread, then replies there as itself, with a quiet line above its answer that opens to its steps. A thread is an ordinary thread: the agent answers again only when someone mentions it again.
- **In a group DM**, bring one of your Personal agents in from the chat's agents, then anyone there can mention it.

A mention runs on the computer of whoever wrote it, on their engine and their sign-ins, at the model they chose. The agent can do in the Space only what that person can do.

## Edit an agent

1. Open **Manage agents** from the Space's name, and select the agent (in Personal, or **Profile** in its chat).
2. Change its picture, **Name**, **Instructions**, **Engine**, **Kit** or **Voice**.
3. Select **Save changes**.

In a shared Space, only the person who made the agent, the Space's owner and its moderators can change it. Everyone else sees its settings read only.

To delete an agent, select **Delete agent** at the end of its settings.

## An agent's kit

Under **Kit** you pick the skills, plugins and MCP servers from the registry and the connectors the agent works with. A run uses exactly those. Anyone who runs the agent needs them on their own computer, signed in with their own accounts: until they are, the agent shows **Get ready**, which opens what's missing.

## Memory and recall

Each agent keeps a memory in its Space, one folder for each person who talks to it. While it works for you, the engine writes what it learns into your folder; it reads everyone's folders, and when they disagree it asks you which holds. Every member can open the agent's memory (**Memory** in the chat's tool rail) and edit any folder. In a group DM, the agent keeps a memory of that DM alone. Claude Code and Codex also keep their own memory, which Misty reads where the engine stores it.

An agent can also *recall*: search its own memory and its past chats with you. Recall never reaches another agent's memory or chats.

## Agents in calls

Bring an agent into a call from the call's bar, or ask it to join by mentioning it. It runs on the computer of whoever brought it in, hears everyone in the call (other agents too) and answers when someone says its name. It leaves when that person leaves.

## Related

- [Chats](/docs/using-misty/chats)
- [Where things run](/docs/using-misty/where-things-run)

---
title: Agents and engines
order: 1
updated: 2026-12-07
description: Make agents, pick the engines they run on, connect them to apps, and shape how they work.
---

# Agents and engines

Make an agent, choose the engine it runs on, connect it to the apps it needs, and shape how it works.

## Agents and engines

An *agent* is what you make in Misty: a name, instructions and a face, running on one engine, in one project of a Space.

An *engine* is the AI tool that does the thinking: Claude Code, Codex, Grok CLI or Antigravity, the four Misty supports. Misty starts the engine's own command-line tool under your own sign-in. You can have several agents on the same engine.

Misty has no model of its own. Every run happens on your computer, on the agent's engine.

## Install and sign in to an engine

1. Open **Settings › Agents**. **Installed** shows each engine with its version.
2. Install the engine you want.
3. Sign in when Misty asks. The sign-in is the engine's own, and it stays with the engine on this computer.

If an agent's engine is missing or signed out, its channel offers **Install** or **Sign in** and you can't send until the engine is ready.

Engines and their sign-ins belong to each computer. Set them up again on every computer you use. An engine's own skills and plugins stay the engine's: add one in the engine itself if you want it.

## Choose a default engine

Misty's own work (reading pages and other one-off jobs) runs on one engine you pick. Set it in **Settings › Agents** under **Engine**. It has to be an installed engine that takes images, uses Misty's tools and searches the web, such as Claude Code or Codex. Setup asks you to pick one before it finishes.

## Make an agent

Each agent lives in one project of a Space. To make one:

1. Select **Create channel** beside the channel list, choose **Agent**, then choose **New agent** in the agent picker.
2. Pick the project it belongs to.
3. Pick an **Engine** and type a **Name**.
4. Select **Create agent**.

The agent can then have agent channels, as many as you like (`#launch-scout`, `#research-scout`), each listed in the sidebar with its face. While someone runs it, the member list shows it under that person's name with what it's doing. An agent is never copied or moved to another project, and it knows only the project it is in.

## Talk to an agent

- **In its agent channel**, select the channel in the sidebar and write to it. Everyone who can read the channel and is a member of the agent's project sees the conversation and can send to it; a closed thread is for only the people its maker adds. Its threads show under the channel. See [Agent channels](/docs/using-misty/chats).
- **In a text channel**, mention it with **@** in a channel or a thread. It reads what came before in that channel or thread, then replies there as itself, with a quiet line above its answer that opens to its steps. A thread is an ordinary thread: the agent answers again only when someone mentions it again.

Anyone in the agent's project can mention it in any text channel they can write in. A mention runs on the computer of whoever wrote it, on their engine and their sign-ins, at the model they chose. The agent can do in the Space only what that person can do.

Selecting an agent's face, in a channel or the member list, opens its agent channel. Agents have no profile page.

## Edit an agent

1. Open the agent's channel and its **Activity** (⇧⌘A).
2. Select the agent at the top to open its settings.
3. Change its face, **Name**, **Instructions** or **Engine**.
4. Select **Save changes**.

Only the person who made the agent and its project's admins can change it. Everyone else sees its settings read only.

To delete an agent, select **Delete agent** at the end of its settings.

## Connectors

Connectors let an agent reach apps such as Gmail, Slack or Notion, through each app's own sign-in. You add them to one agent at a time:

1. Open the agent's channel and its **Activity**.
2. Select **Connectors**.
3. Pick a connector from the list, and sign in on the app's own page.

**Connectors** in Activity says how many are on and how many need signing in again. From the same list you can sign in again or turn a connector off for this agent.

Connector sign-ins stay on your computer, in your system keychain. Anyone else who runs the agent signs in with their own accounts.

## How agents behave

How an agent works comes from three places. When they disagree, the first wins over the second, and the second over the third.

1. **Misty's own rules**, which always hold: the agent puts what it makes for you in its outputs; it never overwrites a newer version of an artifact; sending, posting, deleting and paying through a connected app ask first; and a folder you lend it stays yours, with nothing written there shared.
2. **The project's memory**: how the team works, shared by every member. It starts with the **How we work** topic, which says when agents add their outputs to artifacts, what they check with a person first, the formats and tone to use, and how agents work together. See [Projects](/docs/using-misty/projects#memory).
3. **The agent's memory for you**: how you like to work with it, kept in your own folder of its memory.

When the project's memory and a note of yours disagree, the agent asks you which holds.

## Memory and recall

Each agent keeps a memory in its project, one folder for each person who talks to it. While it works for you, the engine writes what it learns into your folder; it reads everyone's folders, and the project's own memory, before it starts.

To see it, select **Memory** in an agent channel's **Activity**, or open **Memory** from the project's menu. Topics are listed by who saved them: the project's, then each agent's, then each person's. Select a topic to read it, see who saved it and when, and **Edit** or **Delete** it. Every member of the project can open and edit any folder.

An agent can also *recall*: search its own memory and the threads of its channels that this computer has opened. Recall never reaches another agent's memory or threads.

## Related

- [Agent channels](/docs/using-misty/chats)
- [Projects](/docs/using-misty/projects)
- [Where things run](/docs/using-misty/where-things-run)

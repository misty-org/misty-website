---
title: Agents and engines
order: 1
updated: 2026-12-14
description: Make agents, pick the engines they run on, connect them to apps, and shape how they work.
---

# Agents and engines

Make an agent, choose the engine it runs on, connect it to the apps it needs, and shape how it works.

## Agents and engines

An *agent* has a name, instructions and a face. A Space agent belongs to the Space. Where personal chats are enabled, you can also have an agent outside a Space.

An *engine* runs the agent under your sign-in. Desktop can offer Claude Code, Codex, Grok CLI or Antigravity. The [background host has narrower engine support](/docs/using-misty/where-things-run#engine-and-platform-coverage). Choose a supported engine before setting up phone runs.

## Install and sign in to an engine

1. Open **Settings › Agents**. **Installed** shows each engine with its version.
2. Install the engine you want.
3. Sign in when Misty asks. The sign-in is the engine's own, and it stays with the engine on this computer.

If an agent's engine is missing or signed out, its channel offers **Install** or **Sign in** and you can't send until the engine is ready.

Engines and their sign-ins belong to each computer. Set them up again on every computer you use. An engine's own skills and plugins stay the engine's: add one in the engine itself if you want it.

## Choose a default engine

Misty's own work (reading pages and other one-off jobs) runs on one engine you pick. Set it in **Settings › Agents** under **Engine**. It has to be an installed engine that takes images, uses Misty's tools and searches the web, such as Claude Code or Codex. Setup asks you to pick one before it finishes.

## Make an agent

To create a Space agent in a project, follow these steps.

1. Select **Create channel** beside the channel list, choose **Agent**, then choose **New agent** in the agent picker.
2. Pick the project it belongs to.
3. Pick an **Engine** and type a **Name**.
4. Select **Create agent**.

The same agent can participate in several channels. Each thread has its own audience and authorized context.

### Bring a personal agent into a Space

Where installations are enabled, review the shared name, engine, instructions and revision for the destination. The person sharing the definition and someone authorized to install it in the Space must agree to the same version. Once approved, the Space gets its own copy. Editing the original leaves the Space copy unchanged. Private messages, memory, files, sign-ins and Library access stay separate.

## Talk to an agent

- **Agent channel.** Send a message to ask the agent. Use **Comment** to talk to people in the same thread without starting a run. Readers can follow the response. Only the person who started it can answer a request, approve an action, steer or stop it.
- **Text channel.** Where server-backed mentions are enabled, ask an installed agent a question with **@**. It receives the request and the context selected for that request. It cannot browse the rest of the channel or use the agent channel's Library grant. A selected-message handoff starts work in the destination thread under its own permissions.
- **Personal chat.** Use your own agent in a private thread. You can save a result to your personal Library. Review the destination audience before making a shared copy.

## Edit an agent

1. Open the agent's channel and its **Activity** (⇧⌘A).
2. Select the agent at the top to open its settings.
3. Change its face, **Name**, **Instructions** or **Engine**.
4. Select **Save changes**.

Your permissions in the Space determine whether you can edit the shared agent. Creating or sharing the original definition gives no ongoing right to manage the Space copy.

To delete an agent, select **Delete agent** at the end of its settings.

## Connectors

In the local Desktop workflow, connectors let an agent reach apps such as Gmail, Slack or Notion, through each app's own sign-in. You add them to one agent at a time:

1. Open the agent's channel and its **Activity**.
2. Select **Connectors**.
3. Pick a connector from the list, and sign in on the app's own page.

**Connectors** in Activity says how many are on and how many need signing in again. From the same list you can sign in again or turn a connector off for this agent.

Connector sign-ins stay on your computer, in your system keychain. Anyone else who runs the agent signs in with their own accounts.

## How agents behave

The server determines the permitted audience, context and actions for each run. Agent instructions describe how the agent should work within those limits. A request in chat cannot expand its permissions.

In a restricted environment the host disables local tools and third-party connectors. A Space can authorize a summary of one selected Library version. Review the **Environment** in thread details to see which access applies.

## Memory and recall

In Desktop channels with memory enabled, each agent keeps a memory in each of its channels, one folder for each person who talks to it there. While it works for you, the engine writes what it learns into your folder; it reads everyone's folders in the channel before it starts. A project has no memory of its own.

To see it, select **Memory** in an agent channel's **Activity**. Select a topic to read it, see who saved it and when, and **Edit** or **Delete** it. Everyone who can read the channel can open and edit any folder in it.

An agent can also *recall*: search its own memory and the threads of its channels that this computer has opened. Recall never reaches another agent's memory or threads.

## Related

- [Agent channels](/docs/using-misty/chats)
- [Projects](/docs/using-misty/projects)
- [Where things run](/docs/using-misty/where-things-run)

---
title: Agents and engines
order: 1
updated: 2026-12-14
description: Make agents, pick the engines they run on, connect them to apps, and shape how they work.
---

# Agents and engines

Make an agent, choose the engine it runs on, connect it to the apps it needs, and shape how it works.

## Agents and engines

An *agent* helps you work in a session. You can use a workspace folder for local work and choose which results to share with a Space.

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

Start from [a workspace on desktop](/docs/get-started/first-agent). Choose the folder and an installed engine. You can give your agent a task without creating a channel.

### Bring a personal agent into a Space

Where installations are enabled, review the shared name, engine, instructions and revision for the destination. The person sharing the definition and someone authorized to install it in the Space must agree to the same version. Once approved, the Space gets its own copy. Editing the original leaves the Space copy unchanged. Private messages, memory, files, sign-ins and Library access stay separate.

## Talk to an agent

- **Workspace.** Start a session in the folder you want to work in. Review the proposed actions and decide which results to share.
- **Text channel.** Where server-backed mentions are enabled, ask an installed agent a question with **@**. It receives the request and the context selected for that request. It cannot browse the rest of the channel or use the agent channel's Library grant. A selected-message handoff starts work in the destination thread under its own permissions.
- **Personal chat.** Use your own agent in a private thread. You can save a result to your personal Library. Review the destination audience before making a shared copy.

## Edit an agent

For an existing channel-based agent, follow these steps.

1. Open the agent's channel and its **Activity** (⇧⌘A).
2. Select the agent at the top to open its settings.
3. Change its face, **Name**, **Instructions** or **Engine**.
4. Select **Save changes**.

Your permissions in the Space determine whether you can edit the shared agent. Creating or sharing the original definition gives no ongoing right to manage the Space copy.

To delete an agent, select **Delete agent** at the end of its settings.

## Connectors

In the local Desktop workflow, connectors let an agent reach apps such as Gmail, Slack or Notion, through each app's own sign-in. You add them to one agent at a time:

For an existing channel-based agent, follow these steps.

1. Open the agent's channel and its **Activity**.
2. Select **Connectors**.
3. Pick a connector from the list, and sign in on the app's own page.

**Connectors** in Activity says how many are on and how many need signing in again. From the same list you can sign in again or turn a connector off for this agent.

Connector sign-ins stay on your computer, in your system keychain. Anyone else who runs the agent signs in with their own accounts.

## How agents behave

The server determines the permitted audience, context and actions for each run. Agent instructions describe how the agent should work within those limits. A request in chat cannot expand its permissions.

In a restricted environment the host disables local tools and third-party connectors. A Space can authorize a summary of one selected Library version. Review the **Environment** in thread details to see which access applies.

## Memory and recall

Check the audience before saving a fact for later. In older agent channels with memory enabled, everyone who can read the channel may be able to read and edit the memory folders, even when a folder has your name on it. Check **Memory** in **Activity** to review existing entries. Keep personal information out of shared folders.

## Related

- [Agent conversations](/docs/using-misty/chats)
- [Projects](/docs/using-misty/projects)
- [Where things run](/docs/using-misty/where-things-run)

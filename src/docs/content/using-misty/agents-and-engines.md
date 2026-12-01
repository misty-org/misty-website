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

An *engine* is the AI tool that does the thinking: Claude Code, Codex, Gemini CLI, Antigravity, Qwen Code, Kimi CLI, Grok CLI and others. Misty starts the engine's own command-line tool under your own sign-in. You can have several agents on the same engine, and they share that engine's plugins, skills and connectors.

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

1. Open **Friends** from your profile card at the foot of the sidebar.
2. Select **New agent**.
3. Pick an **Engine**, type a **Name** and choose a **Voice**.
4. Select **Create agent**.

The agent opens in a new chat. It belongs to the Space the window shows: in Personal it's yours alone, in a shared Space everyone there sees it.

## Edit an agent

1. In the agent's chat, select **Profile** in the chat's bar.
2. Select **Edit agent**.
3. Change its picture, **Name**, **Instructions**, **Engine** (and model), or **Voice**.
4. Select **Save changes**.

In a shared Space, only the person who made the agent, the Space's owner and members who manage messages (its moderators) can change it. Everyone else sees its settings read only. Every member who talks to it runs it on their own computer, on its engine and their own sign-in.

To delete an agent, select **Delete agent** at the end of its settings. Its chats are kept.

## Memory and recall

Each agent keeps its own memory. The engine writes it while it works: notes it decides to keep, saved beside the agent's definition on its Space's server, so every member's run starts with the same memory. Claude Code and Codex also keep their own memory, which Misty reads where the engine stores it.

To see what an agent remembers, open **Memory** in the chat's tool rail. You can open a note or delete it.

An agent can also *recall*: search its own memory and its past chats with you. Recall never reaches another agent's memory or chats.

## Copy an agent into another Space

1. Open the agent's settings (**Profile**, then **Edit agent**).
2. Under **Space**, select **Copy to a Space** and pick the Space.

The copy gets the agent's name, instructions, face, voice and engine. Its memory and chats stay with the original.

## Related

- [Chats](/docs/using-misty/chats)
- [Where things run](/docs/using-misty/where-things-run)

---
title: Hub
order: 5
updated: 2026-12-13
description: Turn on Hub in a Space, host agent runs from a computer, and talk to Hub by text or voice.
---

# Hub

Hub is your Space's orchestrator. It runs on your own engine (Claude Code, Codex, Grok or Antigravity), answers
direct questions and hands real work to your Space's agent channels as threads anyone can open and step into.

## 1. Turn Hub on for your Space

1. Open your Space and click **Hub** in the sidebar.
2. Turn it on. Hub starts on your default engine; you can change it under **Brain**.
3. Hub gets the MCP servers set up on your computer, whichever engine they were added to.

## 2. Set up a computer to take runs

Members without a local engine (or on a phone) can still use agent channels and Hub when another member's computer
is hosting runs for that channel.

1. On a desktop computer with the agent's engine installed and signed in, open an agent channel's settings.
2. Turn on **Take runs** and choose a hosting mode (**Supervised** or **Accept edits**).
3. Optionally choose that computer as the channel's **Default device** so runs route there automatically.

Hosted runs work **only inside the thread's folder**, never the host's own folders or connected apps. Approvals go
to the host, and the host sees a banner with **Stop** and **Turn off hosting** at any time.

## 3. Set up voice

Voice is optional and uses your Space's own ElevenLabs account. Without a key, Hub can't be added to calls.

1. In Hub, open **Voice**.
2. A Space administrator pastes an **ElevenLabs key**. Use a key limited to speech, with a credit limit.
3. Pick a voice, and how many times each member can talk to Hub in a day.

The key is encrypted on your Space's server and is never shown again.

## 4. Bring Hub into a call

In any voice channel, choose **Add Hub to the call** in the call's controls. Everyone sees it join.

- It hears nothing until someone presses **Talk** or `⌘⌥K` (`Ctrl+Alt+K` on Windows), and only that person.
- One person talks to it at a time, for up to a minute a turn.
- What you ask goes into its chat in Hub, so it is still there after the call.
- It leaves after five minutes without anyone talking to it, or when you remove it.

## Privacy

- What you type to Hub goes to your engine's provider, like any agent run.
- When you talk to Hub, your speech and its replies go from your computer to **ElevenLabs**, on your Space's
  account, with a single-use token from your Space's server.
- Nothing of a voice call is recorded or kept.

---
title: Bots and remote computers
order: 5
updated: 2026-12-21
description: Run an always-on personal Bot on a dedicated computer to coordinate workspace agents across your devices.
---

# Bots and remote computers

A **Bot** is your personal, always-on controller. It runs on a dedicated remote computer that you choose and keeps one durable private thread that you can open from desktop or mobile.

Unlike a workspace agent—which lives inside a single workspace session—a Bot can discover your workspaces, agents, workflows and permitted memory on the server and delegate tasks to independent workspace agents across your enrolled devices.

## 1. Choose a dedicated home computer

A Bot needs a computer that stays online independently of your laptop, such as a Mac mini, a home server or a long-lived VM. A closed laptop, temporary checkout VM or open desktop tab cannot serve as its only durable runtime.

1. Install and sign in to your chosen engine (such as Claude Code or Codex) on the dedicated computer.
2. Sign in to Misty on that computer so it is enrolled as one of your devices, and enable **Remote control** in **Settings** › **Computers**.
3. Create your Bot and assign that computer as its **Home computer**.

## 2. Delegate work across your workspaces

Send a request to your Bot from desktop or phone in its private thread.

- **One durable thread.** Replacing a worker, switching engines or reconnecting your phone leaves the Bot's conversation intact.
- **Explicit delegation.** Each delegated step links back to the specific device, workspace, independent agent session and result.
- **Offline safety.** If one of your workspace computers is offline, it stays offline—Misty never silently falls back to another computer. The Bot can continue other work while that target is unavailable.
- **Single-owner control.** Every run belongs to one person. Approvals and cancellations route only to you and the original worker; teammates cannot enqueue, steer, approve or cancel your Bot's runs.

## 3. Sharing results with a Space

Your Bot's private thread, prompts and personal memory stay private to you. When you want to share an outcome with your team:

- Edit a shared Space artifact (such as a Doc, Slides deck, Canvas or Whiteboard) with attributed changes.
- Post a reviewed answer in a Space channel, DM or group as a separate action.
- Publish reviewed knowledge as **Space** memory without exposing your private transcript.

## Legacy Hub and hosted runs

Earlier releases included a Space-level **Hub** orchestrator and a **Take runs** option that let one member's computer host agent-channel runs for other members. Both are retired in favor of single-owner workspace agents and dedicated personal Bots.

- Existing Spaces no longer host cross-owner runs on another member's computer.
- Historical agent-channel threads from earlier releases remain readable under their original audience restrictions; no pending queued items are started automatically.

## Privacy

- Requests sent to your Bot and delegated workspace runs go directly from your enrolled computers to the engine providers you signed in to.
- Your Bot's private thread and personal memory are scoped to your account and encrypted for your authorized devices and Bot home computer.
- Provider credentials, SSH keys and uncommitted working files remain on your execution computers. See [Where things run](/docs/using-misty/where-things-run) and [Your data](/docs/reference/your-data).

---
title: Bots
order: 3
updated: 2026-12-21
description: Make a Bot that keeps one conversation, runs on a computer you choose, and works on a schedule.
---

# Bots

A **Bot** is an agent you name and keep. It has one lasting conversation that only you can open, from your desktop or
your phone, and it runs on a computer you choose.

## Make a Bot

1. Open **Work** and find **Bots**.
2. Select **New Bot**.
3. Fill in the form and save it.

| Field | What it's for |
| --- | --- |
| **Name** and **Look** | How the Bot appears in Misty. |
| **Dedicated computer** | The computer it runs on. Pick one that stays on if you want it to work while your laptop is closed. |
| **Provider CLI** | The engine that runs it. It must be installed and signed in on that computer. |
| **Model** | Optional. The engine's own default applies without one. |
| **Location override** | Optional. The folder it works in. |
| **Instructions** | Optional. What it focuses on and how it should work. |

## Work on a schedule

Open the Bot's details and add a schedule under **Schedules**: a name, a cron time such as `0 9 * * *` for 9:00
every day, and what to do. The Bot's computer has to be on and online when the time comes.

## Hand work to a workspace

Under **Delegations**, choose a workspace and write the task. A separate workspace agent does the work and the
Bot's conversation links to it.

## Mention a Bot in a Space

You can mention your own Bot in a Space chat. It writes a draft reply that only you see. Read it, change it if you
like, and choose **Publish reply** to post it, or **Dismiss** it. Nobody else can mention your Bot.

## What a Bot remembers

A Bot reads your private memory and the memory shared with its Space. See
[Memory](/docs/using-misty/agents-and-engines#memory).

## Privacy

Only you can open your Bot's conversation. It stays on the Bot's computer. Your Misty server keeps the Bot's name,
picture and status so it shows on your other devices, and passes the conversation on, without storing it, when you open
it from one. Engine sign-ins stay on the Bot's computer. See
[Your data](/docs/reference/your-data).

---
title: Your files
order: 7
updated: 2026-12-21
description: Attach files, give an agent another folder, and bring back a file it changed.
---

# Your files

An agent works in its workspace folder on your computer. You can attach files to a message, give it another folder, and
undo what it changed.

## Attach files

Select **Add** (the + in the message box) and pick your files, or drop them on the conversation. A file you attach to a
Space chat goes to the Space's server for the people in that chat.

## Give an agent another folder

1. Open the conversation's **Activity** (⇧⌘A) and select **Add folder**.
2. Pick the folder.

The agent can read and change that folder until you take it back. Its menu has **Read-only**, which stops it from changing
anything. **Settings › Agents › Folder grants** lists every folder you gave an agent, with **Revoke** beside each.

Agents can't write the files that tell agents how to work, such as `AGENTS.md` and `CLAUDE.md`, in a folder you gave them.
What they delete goes to the trash unless you turn on **Let agents delete files** in **Settings › Agents ›
Permissions**.

> [!WARNING]
> An agent that can read a folder and browse the web could be tricked by a page into sending files out. Give it only what
> the task needs.

## Bring back a file

When an agent changes a file in a folder you gave it, Misty keeps the earlier version on your computer. Open the file's
menu in the **Files** pane to open or restore one.

Misty keeps every version from the last day, one for each hour of the last week, and one for each day of the last 30.
**Settings › Agents › Versions** sets how much room they may take. The oldest go first.

## What stays on your computer

Your workspace folders and any folder you gave an agent stay on your computer. Nothing in them reaches a Space unless you
or your agent attaches it, adds it as an [artifact](/docs/using-misty/artifacts) or posts it.

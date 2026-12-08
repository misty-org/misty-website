---
title: Your files
order: 6
updated: 2026-12-07
description: Attach files to a chat, lend a folder to an agent, and bring back a file an agent changed.
---

# Your files

Attach files to a chat, lend a folder to an agent, and bring back a file an agent changed. Your files stay on your computer: they never travel through a Space or a project.

## Attach files to a chat

Select **Add** (the + in the message box) and choose **Attach files**, then pick them in your system's file dialog. You can also drop files on the chat. An agent's chat takes pictures (JPEG, PNG, WebP), PDFs, Word documents, and text, Markdown, CSV or JSON files.

A file you drop in a channel goes with that message for the channel's members to see.

## Lend a folder to an agent

An agent works in its thread's own working folder. To let it work in one of your folders too, lend it the folder for a while:

1. Open the chat's **Activity** (⇧⌘A) and, under **Working folder**, select **Lend a folder**. You can also lend folders in **Settings** › **Agents** › **Folders**.
2. Pick the folder, the **Access** (**Read** or **Read and change**) and **How long** (an hour up to 30 days).
3. Select **Lend**.

**Working folder** in Activity lists the folders the agent holds, where you can extend or take back each one. Once an agent holds any lent folder, it reaches only those folders and its own working folder.

What the agent writes in a lent folder is your own file. It never becomes an output or an artifact, and nothing in it is shared.

Agents never write `AGENTS.md`, `CLAUDE.md`, `SKILL.md` or CI workflow files, and what an agent deletes goes to the Trash.

> [!WARNING]
> An agent that can read a folder and browse the web could be tricked by a page into sending files out. Lend only what the task needs.

## Bring back a file an agent changed

Before an agent replaces a file in a lent folder, Misty keeps the earlier version.

1. Open the chat's side panel and its **Files** pane (⇧⌘F).
2. Open the file's ⋯ menu and choose a version to open or restore.

The **Changes** pane shows what the agent changed, and in a lent folder you can **Revert** one change at a time. Misty asks first.

Misty keeps every version from the last day, the newest of each hour for a week, and the newest of each day for 30 days. Set how much room they may take in **Settings** › **Agents** (10 GB unless you change it). The oldest go first.

## The thread's own folder

Each thread in an agent channel has a working folder of its own, which follows the thread to whichever computer runs its next turn, kept on the Space's server end-to-end encrypted with the project's key. A folder you lend stays on your computer and is never part of it. You never need to see the working folder. To look anyway, choose **Show folder** in the channel's ⋯ menu, or under the working folder in Activity, and this computer's copy opens in Finder or File Explorer. It is deleted with the thread.

## Related

- [Agent channels](/docs/using-misty/chats)
- [Artifacts](/docs/using-misty/artifacts)

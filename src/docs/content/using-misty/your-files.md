---
title: Your files
order: 6
updated: 2026-12-21
description: Attach files to a chat, give an agent a folder, and bring back a file an agent changed.
---

# Your files

Attach files to a chat, give a workspace agent a folder, and bring back a file an agent changed. Your workspace folder and any extra folder you grant stay on your execution computer and never travel through a Space or a project. A file you attach to a Space message goes to the Space's server with that message.

## Attach files to a chat

Select **Add** (the + in the message box) and choose **Attach files**, then pick them in your system's file dialog. You can also drop files on the chat. An agent conversation takes pictures (JPEG, PNG, WebP), PDFs, Word documents, and text, Markdown, CSV or JSON files.

A file you drop in a Space channel, DM or group goes with that message for that conversation's participants to see.

## Give an agent a folder

A workspace agent works inside its workspace folder on your computer. To let it work in an additional local folder too, grant the folder explicitly:

1. Open the conversation's **Activity** (⇧⌘A) and, under **Environment**, select **Add folder**.
2. Pick the folder in your system's file dialog.

The agent can read and change the folder until you remove it. Each folder it can reach shows under **Environment** in Activity; its ⋯ menu has **Read only**, to let the agent read but not change it, and **Remove access**. **Settings** › **Agents** › **Folder grants** lists every folder you gave an agent, with **Remove** beside each.

What the agent writes in your workspace or in a folder you gave it stays on your computer. It is never broadcast to a Space or turned into an artifact unless you publish or attach it.

Agents never write `AGENTS.md`, `CLAUDE.md`, `SKILL.md` or CI workflow files, and what an agent deletes goes to the Trash.

> [!WARNING]
> An agent that can read a folder and browse the web could be tricked by a page into sending files out. Give it only what the task needs.

## Bring back a file an agent changed

Before an agent replaces a file in a folder you gave it, Misty keeps the earlier version locally.

1. Open the conversation's side panel and its **Files** pane (⇧⌘F).
2. Open the file's ⋯ menu and choose a version to open or restore.

The **Changes** pane shows what the agent changed, and you can **Revert** one change at a time. Misty asks first.

Misty keeps every version from the last day, the newest of each hour for a week, and the newest of each day for 30 days. Set how much room they may take in **Settings** › **Agents** (10 GB unless you change it). The oldest go first.

## Workspaces, live artifacts and legacy thread folders

- **Workspaces.** Your workspace's working tree, uncommitted changes and build outputs live on the computer where that workspace is hosted.
- **Live artifacts.** When you want to collaborate with teammates and their agents on the same document, deck or board, use Space [artifacts](/docs/using-misty/artifacts). Each person's agent edits the shared artifact through its normal API with clear attribution.
- **Legacy agent-channel working folders.** Earlier releases kept a synchronized working folder per thread in shared agent channels. Existing threads keep their historical folder under their original audience restrictions until deleted; new workspace sessions do not replicate working folders through a Space.

## Related

- [Agent conversations](/docs/using-misty/chats)
- [Artifacts](/docs/using-misty/artifacts)

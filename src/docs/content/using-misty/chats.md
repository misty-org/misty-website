---
title: Chats
order: 2
updated: 2026-12-01
description: Give an agent work in a chat, choose where it works, and step back through its turns.
---

# Chats

Give an agent work in a chat, choose the folder it works in, and undo or redo its turns.

## Chats and threads

Each conversation with an agent is a thread. An agent's threads sit under it in the sidebar. To start a new one, select **New task** in the chat's tool rail.

While the agent works on a turn, the thread is busy: **Send** stays disabled until the turn ends. To stop it early, type `/stop`. Other threads, and other agents, keep working at the same time.

Type `/` in the message box to see every command.

## Send pictures and files

Select **Add** (the + in the message box), then:

- **Attach files** for pictures (JPEG, PNG, WebP), PDFs, Word documents, and text, Markdown, CSV or JSON files. You can also drop files on the chat.
- **Capture part of the screen** to send a picture of what you see.
- **Misty's browser** to let the agent use its own browser for this message.

## Where a chat works

Every chat has a working folder, where the agent reads and writes files. Misty picks it like this:

- **In a Project**: the chat gets its own branch, `misty/<thread>`, in its own git worktree of your clone of the Project's repository. A Project without a repository uses the folder you chose for it. See [Projects](/docs/using-misty/projects).
- **A folder you picked** on this computer. If it's a git repository, each thread gets its own worktree.
- **Scratch**: otherwise, a folder of the chat's own inside Misty's data folder.

To change it, open **Session** in the chat's tool rail and use **Folder**: pick a Project, **Scratch**, a recent folder, or **Choose a folder…**. You can also type `/cd`. Misty never makes folders in your Documents.

## Modes and /permissions

Each engine has its own modes, such as asking before every change or working without asking. A chat runs in the engine's no-asking mode, inside the engine's own folder sandbox, so it only writes to the chat's folder. On a system where the engine has no folder sandbox, it uses the engine's auto-edit mode instead.

To run a chat in another mode, type `/permissions` and the mode's name, or press **Shift+Tab** in the message box to step through the engine's modes. The message box shows the mode only while it isn't the default. `/permissions default` goes back.

Sending, posting, deleting and paying through a connected app always ask first, in every mode.

## Rewind and forward

Misty keeps each turn of a thread. To go back, open the ⋯ menu on one of the agent's replies (or right-click it) and choose **Rewind to here**. Misty puts back the files those turns changed and points their artifacts at the version from before. **Forward to here** brings them back.

If you send a new message after rewinding, the turns past that point are dropped.

## Clear the context

Type `/clear` to start fresh in the same thread. The agent first saves what's worth remembering to its own memory, then Misty drops the engine's session.

## Lend folders to an agent

An agent can work in folders beyond its chat's folder, for a time you choose.

1. In **Files**, right-click a folder and choose **Lend to agent**.
2. Pick the **Agent**, the **Access** (**Read** or **Read and change**) and **How long** (an hour up to 30 days).
3. Select **Lend**.

The agent's **Profile** lists its lent folders, where you can extend or revoke each one. Once an agent holds any lent folder, it reaches only those folders and its chat's folder.

When an agent replaces a file in a lent folder, Misty keeps the earlier version, which you can bring back from **Versions** in the file's inspector. Agents never write `AGENTS.md`, `CLAUDE.md`, `SKILL.md` or CI workflow files.

You can also share a folder with one chat: in **Session**, use **Shared with this chat** and **Share a folder**, then turn on **Allow changes** if the agent should edit it.

> [!WARNING]
> An agent that can read a folder and browse the web could be tricked by a page into sending files out. Lend only what the task needs.

## Related

- [Agents and engines](/docs/using-misty/agents-and-engines)
- [Browser](/docs/using-misty/browser)

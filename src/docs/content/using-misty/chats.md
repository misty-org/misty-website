---
title: Working with an agent
order: 2
updated: 2026-12-25
description: Start a conversation in a workspace, choose how much the agent may do, and review its work.
---

# Working with an agent

Open **Work**, choose a workspace, start a conversation and send a task. [Start your first
agent](/docs/get-started/first-agent) walks through the first one.

## Workspaces and threads

A **workspace** is a folder on your computer. Add one with **Add folder** or **Clone repository**.

Inside it, a **thread** holds the conversations about one piece of work. In a Git repository, a thread can stay on the
main checkout, or have its own branch in its own folder (a worktree), so two agents don't change the same files.
Each conversation in a thread is a tab, and you pick its engine when you start it.

## Send pictures and files

Select **Add** (the + in the message box) to attach files or capture part of the screen. You can also drop files on the
conversation.

## Modes

A mode says what the agent may do before it asks you. Each engine offers the ones it supports:

| Mode | What the agent does |
| --- | --- |
| **Supervised** | Asks before it changes a file or runs a command. |
| **Accept edits** | Changes files in its folders, and asks before commands. |
| **Plan** | Reads and writes a plan. It starts work once you approve the plan. |
| **Full access** | Works without asking. |

When the agent asks, read the command and the folder before you answer. Only you can answer for your agents, from your
computer or your phone.

## Activity

**Activity** (⇧⌘A) docks beside the conversation. It shows the computer and folder, the memory and usage, how full the
engine's context is, and what the agent made and changed.

## The toolkit

**Toolkit** opens the side panel, with a tab for each pane:

- **Changes** (⇧⌘D): every file the agent changed, with its diff. You can revert a change, commit, push and open a pull
  request.
- **Browser** (⇧⌘B): your tabs and the pages your agents open, on Mac only for now. See [Browser](/docs/using-misty/browser).
- **Files** (⇧⌘F): the workspace's files and any other folders you gave the agent.
- **Terminal** (⌘J): a shell in the workspace.
- **Background tasks**: what the agent left running, with **Stop** beside each.

Pull requests, issues, checks and their comments are in [Tasks](/docs/using-misty/projects#pull-requests-and-issues).

On Windows, use Ctrl in place of ⌘.

## Share a result

A conversation with your agent is yours alone. To share a result, edit an [artifact](/docs/using-misty/artifacts), update
a task, or post it in a channel. Two people can work on the same document with their own agents.

## Related

- [Agents and engines](/docs/using-misty/agents-and-engines)
- [Bots](/docs/using-misty/bots)
- [Your files](/docs/using-misty/your-files)

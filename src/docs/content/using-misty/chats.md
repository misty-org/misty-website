---
title: Agent channels
order: 2
updated: 2026-12-14
description: Work with an agent in its channel, together with your project, see what it did and made, and step back through its turns.
---

# Agent channels

Work with an agent in its channel, on your own or with the rest of its project, see where it works and what it made, and undo or redo its turns.

## Agent channels and threads

You talk to an agent in an **agent channel**: a channel of the Space bound to that one agent, listed in the sidebar's categories with the agent's face. One agent can have several channels, such as `#launch-scout` and `#research-scout`. To make one, select **New channel** in a category, choose **Agent**, then pick one of the agents of the projects you're a member of.

Owners and moderators choose who sees an agent channel with the same permissions as any channel. Only members of the agent's project can read it, though: the server checks that on every read. Someone outside the project who manages the channel sees its name, never its messages.

Each piece of work in an agent channel is a **thread**, listed under the channel in the sidebar. The channel's main conversation is a thread too. A thread is either:

- **Open**: everyone who can see the channel reads it and can send to it.
- **Closed**: only the people its maker adds read it. A private conversation with an agent is a closed thread.

**Create thread** on a message starts one. Giving a task to the agent starts a thread named after the task. See [Projects](/docs/using-misty/projects).

An agent channel is built like a text channel: the same messages, the same tools on each message, the same message box and the same bar, with **Threads**, **Notifications**, **Pinned**, **Members** and **Search messages**. It adds **Activity** and **Toolkit** before ⋯, and the side panel, below. **Members** lists who can read the channel, with the agent at the top.

## Turns

When you send a message to a thread where nothing is running, the agent's turn runs on your computer, with your engine, your sign-in and the model you chose. Everyone in the thread watches it happen: each step as it starts and ends, and the reply as it's written. The finished turn, with its steps, stays in the thread for everyone, along with who ran it.

A thread runs one turn at a time. **Send** asks the agent. **Comment** leaves a human message in the conversation, even when it mentions the agent. Comments never start a turn, steer an active run or answer a question.

Only the person who started a turn can answer questions, approve actions, steer it or stop the response. This holds across their signed-in devices. Other members with access can read the live response and comment. When someone else starts a turn, they need their own signed-in engine. If a selected computer goes offline, the request waits for that computer.

To run a turn with Desktop closed, see [Use your phone](/docs/using-misty/where-things-run#use-your-phone).

You write your own message: there's no shared draft. Who is in the thread shows as faces in its bar, and who is typing shows above the message box.

Type `/` in the message box to see every command.

## Send pictures and files

Select **Add** (the + in the message box), then:

- **Attach files** for pictures (JPEG, PNG, WebP), PDFs, Word documents, and text, Markdown, CSV or JSON files. You can also drop files on the chat.
- **Capture part of the screen** to send a picture of what you see.
- **Misty's browser** to let the agent use the built-in browser for this message. See [Browser](/docs/using-misty/browser).
- **Add from artifacts** to send one of the Space's artifacts.

## Where a thread works

Every thread has a working folder of its own, which follows it from computer to computer: before a turn, Misty brings the folder on the computer running it up to date, and after the turn it saves the changes back to the Space's server. Only one turn runs at a time, so nothing ever needs merging. Secrets such as `.env` files, keys and credentials, installed dependencies, build output and very large files stay on the computer that made them, and the next turn is told they're missing. You never need to see the folder; **Show folder** in the channel's ⋯ menu opens this computer's copy in Finder or File Explorer.

What the agent makes for you goes in its **outputs**, a folder at the top of its working folder. Its working files go anywhere else there. Outputs travel with the thread, and become [artifacts](/docs/using-misty/artifacts) only when you or the agent add them.

To let the agent work in one of your own folders, give it the folder. See [Your files](/docs/using-misty/your-files). A folder you give stays on your computer: a turn reaches it only when it runs on your computer, and on anyone else's it's told the folder isn't there.

## The toolkit

**Toolkit** (the wrench) in the bar opens and closes the side panel. With nothing open in it, the panel lists **Changes**, **Browser**, **Files**, **Terminal**, **Side chat** and **Background tasks**: select one to open it as a tab, and use **+** at the top for another. **Activity** (⇧⌘A) is in the bar, just before **Toolkit**.

## Activity

**Activity** docks beside the conversation and shows the open thread. Only **Activity** again closes it. Top to bottom:

- **Environment**: the agent's project, the thread's working folder with **Show folder**, the folders it can reach and **Add folder**.
- **Session**: the engine and model, the agent and its project (select it to open the agent's settings), **Instructions** and **Memory**, and the turn's tokens, cost and effort.
- **Connectors**: each by name, with **Sign in** on one this computer needs to sign in to again. See [Agents and engines](/docs/using-misty/agents-and-engines#connectors).
- **Context**: how full the engine's context window is.
- **Outputs**: what is in this thread's outputs. Select one to open it in its app, if you have one for its kind, or in a preview. Its ⋯ menu has **Add to artifacts**.
- **Changes**: each place the agent changed, with the lines added and removed. Select one to open the **Changes** pane.
- **Turn stats**, with who ran each turn.

Opening a pane puts Activity away, and opening Activity puts the side panel's panes away.

## The side panel

The side panel docks beside the conversation and holds the panes you open, as tabs across its top. **+** opens a menu of the panes; a pane that's already open is brought forward. At the end of the tab strip are **Widen** (the panel takes the conversation's place until you press it again) and **Hide**. Drag the seam between the conversation and the panel to size it.

The panes:

- **Changes** (⇧⌘D): every file the agent changed in this thread, or in one turn, with its diff. In a folder you gave it, **Revert** undoes one change, after asking. This is a review of what the agent did; nothing is committed or merged.
- **Browser** (⇧⌘B): Misty's built-in browser for both you and your agents, with **Take over**. See [Browser](/docs/using-misty/browser).
- **Files** (⇧⌘F): the thread's working folder and the folders you gave the agent as a tree. Select a file to open it in a simple editor beside the tree.
- **Terminal** (⌘J): a shell in the thread's working folder, in the same sandbox the agent uses, with tabs for more shells.
- **Side chat** (⌘;): a quick conversation with the agent beside the main one, which doesn't add to it. It's a closed thread of its own.
- **Background tasks**: what the agent left running (commands, helpers and subagents), each with its state, its live output and **Stop**.

## Modes and /permissions

A run on the background host uses **Supervised** mode. A restricted environment allows no local tools.

On Desktop, a local run can offer four modes depending on the engine. These include **Supervised** (the agent reads, and asks before every change and command), **Accept edits** (it also changes files in the thread's working folder and the folders you gave it, and asks before running a command or anything else), **Plan** (it reads and writes a plan, and starts the work once you approve it) and **Full access** (it does everything without asking, kept inside those folders). Each is set with the engine's own controls, and a mode is offered only where the engine can hold the agent to it. A local thread can start in Accept edits, or in Supervised on an engine with no Accept edits mode of its own, such as Grok. Full access is offered only where the engine can be kept to the thread's folders.

To run a thread in another mode, type `/permissions` to step to the next one, or `/permissions` and the mode's name, or press **Shift+Tab** in the message box to step through them. The message box shows the mode only while it isn't the default.

Review the action in the turn before answering. Remote command and file approvals apply once. If the host cannot supply reviewable details or the request expired, you cannot approve it. Commands, file changes, plans and questions have different cards. An approval applies to that request. A Space administrator cannot approve on behalf of the person who started the run.

Misty saves the first authorized answer and tracks delivery separately. An answer can be saved while the computer is still receiving it. Delivery confirms that the engine received the answer. Check the final turn to see whether the action succeeded. If delivery is uncertain, check the result before repeating a command or making a new request.

Sending, posting, deleting and paying through a connected app always ask first, in every mode.

## Rewind and forward

Misty keeps the thread's folder as it was after each turn. To go back, open the ⋯ menu on one of the agent's replies (or right-click it) and choose **Rewind to here**. Misty puts the working folder back as it was, outputs included, and points any artifact those turns added at the version from before. **Forward to here** brings them back.

If you send a new message after rewinding, the turns past that point are dropped.

## Clear the context

Type `/clear` to start fresh in the same thread. The agent first saves what's worth remembering to its own memory, then Misty drops the engine's session.

## Related

- [Agents and engines](/docs/using-misty/agents-and-engines)
- [Your files](/docs/using-misty/your-files)
- [Browser](/docs/using-misty/browser)

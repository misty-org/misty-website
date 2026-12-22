---
title: Agent conversations
order: 2
updated: 2026-12-21
description: Work with a workspace agent or personal Bot, review its actions and share results with your team.
---

# Agent conversations

Start in a **workspace** on desktop (or message your personal [Bot](/docs/using-misty/core) from desktop or mobile). Choose an engine, check the workspace folder and send your request. See [Make your first agent](/docs/get-started/first-agent) for setup.

## Workspaces, Bots and legacy agent channels

- **Workspace sessions** are personal, single-owner conversations backed by a workspace on one of your computers. They give you a rich structured transcript, tool approvals, diffs, files and a separate terminal.
- **Bot threads** give each personal Bot one durable private conversation that can delegate work across your workspaces and devices.
- **Legacy agent channels.** Earlier versions grouped agent conversations in shared Space channels. If you open one of those historical threads, check its audience: readers may see saved messages, activity and synchronized working files. A private workspace session and a legacy channel thread have different audiences.

## Turns

A turn begins with your request. The engine may ask for a decision before it continues. Review the tool, folder and proposed change before approving. Only the person who owns the run controls it—teammates cannot enqueue, steer, approve or stop your turn.

For teamwork, open the same shared live [artifact](/docs/using-misty/artifacts) or project task. Each person guides their own independent agent and inspects the attributed edits. You can publish a finished report or reviewed **Space** memory without sharing the private prompt or transcript that produced it.

For supported remote runs from your phone, see [Use your phone](/docs/using-misty/where-things-run#use-your-phone).

## Send pictures and files

Select **Add** (the + in the message box), then:

- **Attach files** for pictures (JPEG, PNG, WebP), PDFs, Word documents, and text, Markdown, CSV or JSON files. You can also drop files on the chat.
- **Capture part of the screen** to send a picture of what you see.
- **Misty's browser** to let the agent use the built-in browser for this message. See [Browser](/docs/using-misty/browser).
- **Add from artifacts** to reference one of the Space's artifacts.

## Where a session works

A workspace session uses its workspace folder on the selected computer. Working trees, uncommitted edits and local outputs stay on that computer unless you explicitly attach a file, edit a live Space artifact or publish reviewed knowledge.

**Legacy channel threads.** An older agent-channel thread may still have a synchronized working folder stored on the Space server. Check its audience before opening or publishing files.

## The toolkit

**Toolkit** (the wrench) in the bar opens and closes the side panel. With nothing open in it, the panel lists **Changes**, **Browser**, **Files**, **Terminal**, **Side chat** and **Background tasks**: select one to open it as a tab, and use **+** at the top for another. **Activity** (⇧⌘A) is in the bar, just before **Toolkit**.

## Activity

**Activity** docks beside the conversation and shows the open session. Only **Activity** again closes it. Top to bottom:

- **Environment**: the workspace and computer, **Show folder**, any additional folders granted to the agent and **Add folder**.
- **Session**: the engine and model, **Instructions** and **Memory** (Private by default, or published Space memory), and the turn's tokens, cost and effort.
- **Connectors**: each by name, with **Sign in** on one this computer needs to sign in to again. See [Agents and engines](/docs/using-misty/agents-and-engines#connectors).
- **Context**: how full the engine's context window is.
- **Outputs**: outputs produced during the session. Select one to open it in its app, if you have one for its kind, or in a preview. Its ⋯ menu has **Add to artifacts**.
- **Changes**: each place the agent changed, with the lines added and removed. Select one to open the **Changes** pane.
- **Turn stats**, with duration and usage for each turn.

Opening a pane puts Activity away, and opening Activity puts the side panel's panes away.

## The side panel

The side panel docks beside the conversation and holds the panes you open, as tabs across its top. **+** opens a menu of the panes; a pane that's already open is brought forward. At the end of the tab strip are **Widen** (the panel takes the conversation's place until you press it again) and **Hide**. Drag the seam between the conversation and the panel to size it.

The panes:

- **Changes** (⇧⌘D): every file the agent changed in this session, or in one turn, with its diff. In a folder you gave it, **Revert** undoes one change, after asking. This is a review of what the agent did; nothing is committed or merged.
- **Browser** (⇧⌘B): Misty's built-in browser for both you and your agents, with **Take over**. See [Browser](/docs/using-misty/browser).
- **Files** (⇧⌘F): your workspace folder and any folders you gave the agent as a tree. Select a file to open it in a simple editor beside the tree.
- **Terminal** (⌘J): a shell in the workspace folder, in the same sandbox the agent uses, with tabs for more shells. The terminal is an inspection and control surface separate from the structured transcript.
- **Side chat** (⌘;): a quick conversation with the agent beside the main one, which doesn't add to it.
- **Background tasks**: what the agent left running (commands, helpers and subagents), each with its state, its live output and **Stop**.

## Modes and /permissions

A run on the background host uses **Supervised** mode. A restricted environment allows no local tools.

On Desktop, a local run can offer four modes depending on the engine. These include **Supervised** (the agent reads, and asks before every change and command), **Accept edits** (it also changes files in the workspace and granted folders, and asks before running a command or anything else), **Plan** (it reads and writes a plan, and starts the work once you approve it) and **Full access** (it does everything without asking, kept inside those folders). Each is set with the engine's own controls, and a mode is offered only where the engine can hold the agent to it. A local session can start in Accept edits, or in Supervised on an engine with no Accept edits mode of its own, such as Grok. Full access is offered only where the engine can be kept to the session's folders.

To run a session in another mode, type `/permissions` to step to the next one, or `/permissions` and the mode's name, or press **Shift+Tab** in the message box to step through them. The message box shows the mode only while it isn't the default.

Review the action in the turn before answering. Remote command and file approvals apply once. If the host cannot supply reviewable details or the request expired, you cannot approve it. Commands, file changes, plans and questions have different cards. An approval applies to that request. A Space administrator cannot approve on behalf of the person who started the run.

Misty saves the first authorized answer and tracks delivery separately. An answer can be saved while the computer is still receiving it. Delivery confirms that the engine received the answer. Check the final turn to see whether the action succeeded. If delivery is uncertain, check the result before repeating a command or making a new request.

Sending, posting, deleting and paying through a connected app always ask first, in every mode.

## Rewind and forward

Misty keeps local checkpoints of your workspace after each turn where supported. To go back, open the ⋯ menu on one of the agent's replies (or right-click it) and choose **Rewind to here**. **Forward to here** brings them back.

If you send a new message after rewinding, the turns past that point are dropped.

## Clear the context

Type `/clear` to start fresh in the same session. The agent first saves what's worth remembering to your **Private** memory, then Misty drops the engine's session.

## Related

- [Bots and remote computers](/docs/using-misty/core)
- [Agents and engines](/docs/using-misty/agents-and-engines)
- [Your files](/docs/using-misty/your-files)
- [Browser](/docs/using-misty/browser)

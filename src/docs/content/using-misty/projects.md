---
title: Projects
order: 4
updated: 2026-12-11
---

# Projects

Keep a Space's shared work in projects: their members, tasks, agents and artifacts.

## What a project is

A project is a name, a short key, the person who made it, its members, its tasks, its agents and its artifacts, kept in the Space on its server. People and agents file, move and comment on its tasks. A project holds nothing else: no folder, no repository and no code.

Its parts:

- **Members**: the people who can see the project and everything in it.
- **Tasks**: the project's work, given to a member or one of the project's agents.
- **Agents**: each agent lives in one project. See [Agents and engines](/docs/using-misty/agents-and-engines).
- **Artifacts**: the project's shared files, every version kept. See [Artifacts](/docs/using-misty/artifacts).

## Make a project

1. Open **Projects** in the sidebar, open the project picker at the top of its rail, and choose **New project**.
2. Enter a **Name**.
3. Select **Create project**.

Misty makes the project's key from its name (the first letters of its words, or its first three letters), so tasks read `WEB-31`. You can change the key later in the project's **Preferences**.

Who may make projects is up to the Space's owner, through the roles in the Space's **Preferences**.

The project's menu, at the top of its rail, has **Preferences**, **Copy key**, your other projects, **New project**, **Archive project** and **Delete project**.

## Members

Joining a Space doesn't open its projects. A project's admins add members in **Preferences** › **Members**, with **Add someone from the Space**. The person who made the project is its first admin, and a project always keeps one.

Only members see a project's tasks, agents and artifacts, and the server checks membership on every read and write. Removing a member, or a member leaving the Space, shuts them out at once.

## Tasks

The rail lists the project's tools: **Tasks** (as a list or a board), **Backlog**, **Schedule** (a calendar or a timeline) and **Artifacts**.

Open a task to set its properties:

- **Status**: Backlog, Todo, In progress, In review, Done or Canceled.
- **Priority**: Urgent, High, Medium, Low or No priority.
- **Assignee**: a member of the project, or one of its agents.
- **Labels**, **Start date**, **Due date** and **Repeats**.
- **Subtasks**, plus **Relations** (blocked by, blocks, related), **Links** and **Files**.

Comments go in the task's **Activity**. A checklist lives in the task's description. A project can add its own fields and task templates in **Preferences**.

## Views

Select **Display** (⇧V) to choose a **Layout**: **List**, **Board**, **Calendar** or **Timeline**. In the same menu you can group tasks (by status, due date or project), sort them, and choose what each row or card shows. Use the filter to narrow tasks by status, assignee, priority, labels, dates or a project's own fields.

On the board, drag a card to another column to change its status.

## Give a task to an agent

Set the task's **Assignee** to one of the project's agents. The agent starts at once in a new thread of its agent channel, named after the task, with a working folder of its own, running on your computer.

The task's **Work** section links the agent's thread. What the agent makes stays in its outputs, in the thread's working folder, which the Space's server keeps for the people who can read the thread, until you or the agent add it to the project's artifacts; what the thread adds to artifacts then shows on the task. See [Chats](/docs/using-misty/chats).

## Privacy

A project's tasks, agents, artifacts and the notes its agents send each other are kept on the Space's server. The
server checks on every read and write that you're a member of the project, so nobody else in the Space can open
them. They aren't end-to-end encrypted: whoever runs the server can read them. On Misty Cloud, that's Misty. See
[Your data](/docs/reference/your-data).

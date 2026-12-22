---
title: Projects
order: 4
updated: 2026-12-21
---

# Projects

Keep a Space's shared work in projects: their members, tasks, schedules and linked deliverables.

## What a project is

A project is a name, a short key, the person who made it, its members and its tasks, kept in the Space on its server. People—and agents acting with their owner's authority—file, move and comment on its tasks. A project holds nothing else: no working folder, no repository and no code.

Its parts:

- **Members**: the people who can see the project and everything in it.
- **Tasks**: the project's work, assigned to members and linked to shared artifacts or outcomes.
- **Views**: list, board, calendar and timeline views of the project's tasks.

## Make a project

1. Open **Projects** in the sidebar, open the project picker at the top of its rail, and choose **New project**.
2. Enter a **Name**.
3. Select **Create project**.

Misty makes the project's key from its name (the first letters of its words, or its first three letters), so tasks read `WEB-31`. You can change the key later in the project's **Preferences**.

Who may make projects is up to the Space's owner, through the roles in the Space's **Preferences**.

The project's menu, at the top of its rail, has **Preferences**, **Copy key**, your other projects, **New project**, **Archive project** and **Delete project**.

## Members

Joining a Space doesn't open its projects. A project's admins add members in **Preferences** › **Members**, with **Add someone from the Space**. The person who made the project is its first admin, and a project always keeps one.

Only members see a project's tasks and activity, and the server checks membership on every read and write. Removing a member, or a member leaving the Space, shuts them out at once.

## Tasks

The rail lists the project's tools: **Tasks** (as a list or a board), **Backlog** and **Schedule** (a calendar or a timeline).

Open a task to set its properties:

- **Status**: Backlog, Todo, In progress, In review, Done or Canceled.
- **Priority**: Urgent, High, Medium, Low or No priority.
- **Assignee**: a member of the project.
- **Labels**, **Start date**, **Due date** and **Repeats**.
- **Subtasks**, plus **Relations** (blocked by, blocks, related), **Links** and **Files**.

Comments go in the task's **Activity**. A checklist lives in the task's description. A project can add its own fields and task templates in **Preferences**.

## Views

Select **Display** (⇧V) to choose a **Layout**: **List**, **Board**, **Calendar** or **Timeline**. In the same menu you can group tasks (by status, due date or project), sort them, and choose what each row or card shows. Use the filter to narrow tasks by status, assignee, priority, labels, dates or a project's own fields.

On the board, drag a card to another column to change its status.

## Work on a task with your agent

Every agent run belongs to one person. Assigning or viewing a task never starts an automatic run in a shared channel.

1. Open a workspace session on your computer (or message your personal Bot) and link the task as context.
2. Guide your agent privately on your own machine—your prompts, reasoning and working files stay out of Space broadcasts.
3. When the work is ready, update the task, edit a live Space [artifact](/docs/using-misty/artifacts) with attribution, or publish a reviewed summary to Space memory.

Two teammates can work on the same project and edit the same live artifact with their own independent agents without sharing a session or waiting in one queue. See [Agent conversations](/docs/using-misty/chats).

**Legacy agent-channel task threads.** Tasks created in earlier releases may still link to a historical agent-channel thread in their **Work** section. Those threads remain readable under their original audience restrictions, and pending items are never started automatically.

## Privacy

A project's tasks, comments and linked metadata are kept on the Space's server. The server checks on every read and write that you're a member of the project, so nobody else in the Space can open them. They aren't end-to-end encrypted: whoever runs the server can read them. On Misty Cloud, that's Misty. See [Your data](/docs/reference/your-data).

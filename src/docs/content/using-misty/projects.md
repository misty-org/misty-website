---
title: Projects
order: 4
updated: 2026-12-07
---

# Projects

Keep a Space's shared work in projects: their members, tasks, agents, memory and artifacts.

## What a project is

A project is a name, a short key, the person who made it, its members, its tasks, its agents, its memory and its artifacts, kept in the Space on its server. People and agents file, move and comment on its tasks. A project holds nothing else: no folder, no repository and no code.

Its parts:

- **Members**: the people who can see the project and everything in it.
- **Tasks**: the project's work, given to a member or one of the project's agents.
- **Agents**: each agent lives in one project. See [Agents and engines](/docs/using-misty/agents-and-engines).
- **Memory**: what the project's agents remember, and how the team wants them to work. See [Memory](#memory).
- **Artifacts**: the project's shared files, every version kept. See [Artifacts](/docs/using-misty/artifacts).

## Make a project

1. Open **Projects** in the sidebar, open the project picker at the top of its rail, and choose **New project**.
2. Enter a **Name**.
3. Select **Create project**.

Misty makes the project's key from its name (the first letters of its words, or its first three letters), so tasks read `WEB-31`. You can change the key later in the project's **Preferences**.

Who may make projects is up to the Space's owner, through the roles in the Space's **Preferences**.

The project's menu, at the top of its rail, has **Preferences**, **Memory**, **Labels**, **Copy key**, your other projects, **New project**, **Archive project** and **Delete project**.

## Members

Joining a Space doesn't open its projects. A project's admins add members in **Preferences** › **Members**, with **Add someone from the Space**. The person who made the project is its first admin, and a project always keeps one.

Only members see a project's tasks, agents, memory and artifacts, and the server checks membership on every read and write. Removing a member, or a member leaving the Space, shuts them out at once.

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

The task's **Work** section links the agent's thread. What the agent makes stays in its outputs on your computer until you or the agent add it to the project's artifacts; what the thread adds to artifacts then shows on the task. See [Chats](/docs/using-misty/chats).

## Memory

Open **Memory** from the project's menu. The project keeps its own memory, gathered from every member, beside each agent's: every agent in the project reads it before it starts.

When you make a project, Misty starts its memory with a topic called **How we work**. It holds the team's own rules for its agents, with sensible defaults:

- **Artifacts**: when agents add their outputs to artifacts (by default, only when a person asks), and how they name and organize them.
- **Asking first**: what an agent checks with a person before doing it.
- **Format and tone**: the formats to make, which app opens what, and how to write.
- **Working together**: whether agents check with each other before starting work another agent may already be doing, and how they hand work on.

Any member can change it, and every agent in the project follows it. See [Agents and engines](/docs/using-misty/agents-and-engines#how-agents-behave).

## Privacy

A project's artifacts, memory and the notes its agents send each other are sealed on members' computers with the project's own key before they reach the server, so the server keeps them without being able to read them. Each member's computers hold that key once they're confirmed: a new computer is confirmed by another of your computers, or with your recovery key (**Settings** › **Profile**).

Tasks and the agents' definitions are stored on the server like a channel's messages.

---
title: Projects
order: 4
updated: 2026-12-01
---

# Projects

Track a Space's work as tasks in projects, link a project to a GitHub repository, and hand tasks to agents whose pull requests move them along.

## What a project is

A project is a name, a short key and its tasks, kept in the Space on its server. People and agents file, move and comment on its tasks. Every Space has **Projects**, Personal included.

A project can be linked to one GitHub repository. Misty stores nothing of the repository: each member works in their own clone, with their own Git and GitHub sign-in.

## Make a project

1. Open **Projects** in the sidebar and select **New project**.
2. Enter a **Name**.
3. Optionally, enter a **GitHub repository** as `owner/repository`, or paste its GitHub address.
4. Select **Create project**.

Misty makes the project's key from its name (the first letters of its words, or its first three letters), so tasks read `WEB-31`.

Before keeping a repository, Misty checks it with Git and the GitHub CLI. If they're missing, get them from **Tools** on Explore's **Engines** page ([Explore and apps](/docs/using-misty/explore-and-apps)). If Misty can't reach the repository, select **Sign in to GitHub** and enter the code on GitHub's page.

### Link a repository later

Open the project's menu in the Projects rail and choose **Link repository**. Only the person who made the project, the Space's owner, or someone whose role can manage tasks sees it. Once linked, the repository is fixed.

The same menu has **Project settings**, **Copy key**, **Move to Space**, **Archive project** and **Delete project**.

## Tasks

Open a task to set its properties:

- **Status**: Backlog, Todo, In progress, In review, Done or Canceled.
- **Priority**: Urgent, High, Medium, Low or No priority.
- **Assignee**: a member who can see the project, or one of the Space's agents.
- **Labels**, **Start date**, **Due date** and **Repeats**.
- **Subtasks**, with **Add subtask**, plus **Relations** (blocked by, blocks, related), **Links** and **Files**.

Comments go in the task's **Activity**, under **Leave a comment…**. A checklist lives in the task's description. A project can add its own fields in **Project settings** › **Fields**.

## Views

Select **Display** (⇧V) to choose a **Layout**: **List**, **Board**, **Calendar** or **Timeline**. In the same menu you can group tasks (by status, due date or project), sort them, and choose what each row or card shows. Use the filter to narrow tasks by status, assignee, priority, labels, dates or a project's own fields.

On the board, drag a card to another column to change its status.

## Your own clone

The first time you open a chat in a project, Misty sets up your copy:

- **With a repository**: Misty checks for Git, then whether your GitHub account can reach the repository. It offers **Get Git**, **Get GitHub CLI** or **Sign in to GitHub** for whatever is missing. Then select **Choose folder** and Misty clones the repository there, or choose **Use a clone I have**.
- **Without a repository**: select **Choose folder** to pick the folder on this computer the project's chats work in.

Your clone or folder stays on your computer and is never shared through the Space. Each chat in a project with a repository works on its own branch, `misty/<thread>`, in a Git worktree of your clone.

The GitHub CLI signs in through GitHub's own browser sign-in, so Misty holds no GitHub keys and registers nothing with GitHub.

## Give a task to an agent

Set the task's **Assignee** to one of the Space's agents. The agent starts at once in a thread named after the task, working in the project's clone. If you don't have a clone yet, Misty asks for one first.

The task's **Work** section then links the agent's thread and, once it opens one, its pull request. Nothing lands by itself: you commit, push and merge when you choose.

## Pull requests move tasks

A pull request that names a task's key in its title, body or branch is linked to that task:

| When | The task moves |
| --- | --- |
| The pull request opens (not as a draft) | From Backlog or Todo to **In progress** |
| A review is requested | To **In review** |
| It merges and says "Fixes WEB-31" | To **Done** |

Any of fix, fixes, fixed, close, closes, closed, resolve, resolves or resolved before the key closes the task on merge. A merge without one of these words leaves the task where it is.

To change these moves, open **Project settings** and set **Pull request opened** and **Pull request merged** to a column, or **Don't move**.

> [!NOTE]
> Misty reads a project's pull requests through the GitHub CLI of whoever in the Space has Projects open, so tasks move while someone is looking.

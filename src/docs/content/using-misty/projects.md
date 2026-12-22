---
title: Projects and tasks
order: 5
updated: 2026-12-21
description: Plan a Space's work in projects, and follow pull requests and issues beside it.
---

# Projects and tasks

A project holds a piece of the Space's work: its tasks, its members and, if you like, a Git repository. Open **Tasks** in the
rail to see it.

## Make a project

1. Open **Tasks** and choose **New project** from the project picker.
2. Enter a name and select **Create project**.

Misty makes the project's key from its name, so tasks read `WEB-31`. You can change the key later in the project's
**Preferences**. Your role in the Space decides whether you can make projects.

## Members

Joining a Space doesn't open its projects. A project's admins add people in **Preferences** under **Members**. Only
members see a project's tasks, and the server checks this every time.

## Tasks

Open a task to set its properties:

- **Status**, **Priority** and **Assignee**
- **Labels**, **Start date**, **Due date** and **Repeats**
- **Subtasks**, **Relations** (blocked by, blocks, related), **Links** and **Files**

Comments go under **Activity**. A project can add its own fields, columns and task templates in **Preferences**.

## Views

Open **Display** (⇧V) to show tasks as a **List**, **Board**, **Calendar** or **Timeline**, and to group and sort them.
Filter by status, assignee, priority, label, date or the project's own fields. **New view** saves what you set up.

## Work on a task with your agent

Open a task and choose **Run in Work**. Misty opens a draft in one of your workspaces, and nothing is sent until you send
it. Assigning a task never starts an agent.

## Pull requests and issues

Link a repository from GitHub or GitLab in the project's **Preferences** to see its **Pull requests**, **Issues**,
**Commits** and **Diffs** in Tasks. You can review a pull request, read its checks, comment, and start a workspace from
it. Misty uses the `gh` or `glab` command-line tool you're signed in to on this computer.

To commit, push and open a pull request for what an agent changed, use **Changes** in
[Work](/docs/using-misty/chats#the-toolkit).

## Privacy

A project's tasks, comments and files are kept on the Space's server. Whoever runs the server can read them. On Misty
Cloud, that's Misty. See [Your data](/docs/reference/your-data).

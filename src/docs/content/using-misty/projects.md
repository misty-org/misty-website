---
title: Projects and tasks
order: 5
updated: 2026-12-29
description: Plan a Space's work in teams and projects, and follow pull requests and issues beside it.
---

# Projects and tasks

A team holds a part of the Space's work: its tasks, its members and, if you like, a Git repository. A project gathers
tasks toward one goal, from one team or several. Open **Tasks** in the rail to see them.

## Make a team or a project

1. Open **Tasks** and select **New team** beside **Your teams**.
2. Enter a name and select **Create**.

Misty makes the team's key from its name, so tasks read `WEB-31`. You can change the key later in **Team settings**. Your
role in the Space decides whether you can make teams.

For a project, choose **New project**, enter a name and select **Create project**.

## Members

Everyone in the Space can see a team and join it. When a team is **Private**, only its members see the team and its
tasks, and the server checks this every time. A team's admins add people in **Team settings** under **People**.

## Tasks

Open a task to set its properties:

- **Status**, **Priority** and **Assignee**
- **Labels**, **Start date**, **Due date** and **Repeats**
- **Subtasks**, **Relations** (blocked by, blocks, related), **Links** and **Files**

Comments go under **Activity**. A team can add its own fields, columns and task templates in **Team settings**.

## Views

Open **Display** (⇧V) to show tasks as a **List**, **Board** or **Timeline**, and to group and sort them.
Filter by status, assignee, priority, label, date or the team's own fields. **New view** saves what you set up.

## Work on a task with your agent

Open a task and choose **Run in Work**. Misty opens a draft in one of your workspaces, and nothing is sent until you send
it. Assigning a task never starts an agent.

## Pull requests and issues

Link a repository from GitHub or GitLab in **Team settings** to see its **Pull requests**, **Issues**, **Changes** and
**Commits** under the team's **Repository**. You can review a pull request, read its checks, comment, and start a workspace from
it. Misty uses the `gh` or `glab` command-line tool you're signed in to on this computer.

To commit, push and open a pull request for what an agent changed, use **Changes** in
[Build](/docs/using-misty/chats#the-toolkit).

## Privacy

Tasks, with their comments and files, are kept on the Space's server. Whoever runs the server can read them. On Misty
Cloud, that's Misty. See [Your data](/docs/reference/your-data).

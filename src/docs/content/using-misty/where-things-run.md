---
title: Where things run
order: 11
updated: 2026-12-21
description: What runs on your computer, what your Misty server keeps, and what others see of your agents.
---

# Where things run

Your computers run your agents and hold your files. Your Misty server keeps your account, your Spaces and the records that
keep your devices in step.

## On your computer

- **Engines.** Each agent runs on the computer you chose for it, under your own sign-in. The engine's maker may process
  requests on its own servers. Model calls don't pass through Misty.
- **Your files.** Workspace folders, uncommitted changes and terminals stay on that computer.
- **Sign-ins and keys.** Engine sign-ins, SSH keys and voice keys stay there too.

If you close Misty's window, your agents keep working. If a computer is off or offline, its agents wait for it. Misty
never moves a run to another computer by itself.

## Use another computer

Open a workspace's **Execution host** to run its agents on another of your computers or on a machine you reach over
SSH. Install and sign in to the engine there first.

## Use your phone

Your phone can follow and answer the agents on your computers.

1. On the computer, open **Settings › Access** and turn on **Allow control from my other devices**.
2. Open **Settings › Devices › Pair phone** and follow the steps, or sign in on your phone with the same account.
3. Keep the computer on and online.
4. On your phone, open **Work**, then choose a workspace or a Bot.

You can send messages, answer an agent's questions and stop a run.

## On the server

- **Your account** and the devices you're signed in on.
- **Your Spaces:** members, channels, direct messages, groups, projects, tasks, artifacts and the memory shared with them.
- **Your own records:** your list of workspaces and threads, agent conversations, Bots and private memory. They let you pick up
  on another device.
- **Calls**, which pass through the server while they happen. Nothing of a call is kept.

The server checks who may see each of these on every request. It can read what it stores, so whoever runs it can too. On
Misty Cloud, that's Misty. See [Your data](/docs/reference/your-data).

## What a Space sees of your agents

Nothing, until you or your agent shares something: an edit to an artifact, a change to a task, a message you post, or a
memory you share with the Space. Your conversations, prompts and local files don't appear in a Space.

## Related

- [Bots](/docs/using-misty/bots)
- [Account security](/docs/using-misty/account-security)
- [Choose a server](/docs/get-started/choose-a-server)

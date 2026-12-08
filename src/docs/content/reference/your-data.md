---
title: Your data
order: 3
updated: 2026-12-07
description: What Misty keeps on your computer and on the server, and how to get a copy or delete your account.
---

# Your data

This page explains what Misty stores, where, and how to remove it. The
[Privacy policy](https://mistysys.com/privacy) has the full details for Misty Cloud.

## On your computer

- **Engine sign-ins and keys**, kept in your system keychain. Misty hands each one only to its own engine.
- **Settings.** They belong to this computer and never sync.
- **What agents work on.** This computer's copy of the working folders of the threads it opened, the folders you
  lend agents, and the earlier versions of files agents replaced there. Secrets, installed dependencies and build
  output in a working folder stay on the computer that made them. Your agents' browser keeps no history: each tab's site data
  is gone when it closes.

Misty keeps its own data in a `.misty` folder in your home folder.

## On the server

On Misty Cloud, or on the server you chose:

- Your account and profile.
- Your Spaces' content: messages, projects and tasks, each project's artifacts and their versions, its agents'
  definitions, and its memory.
- What a Space's members see of your agents: each agent's name, its state, the paths of the files its run is
  changing, and its replies when someone mentions it in a text channel (what was asked, the reply, one line per
  step).
- Agent channels: each thread's messages, the agents' turns with their steps and tool results, engine sessions,
  messages waiting for the next turn, and each thread's working folder with its outputs.

A project's artifacts and memory, the notes its agents send each other, and its agents' channels are sealed on its
members' computers with the project's own key, so the server can't read them. The server sees only who sent each
message and who ran each turn. The rest of a Space's content isn't end-to-end
encrypted: on Misty Cloud, Misty can technically read it, and on your own server, whoever runs it can.

## What Misty never sends

- Model calls go from your computer straight to the engine you chose. They don't pass through Misty, and the
  prompts kept in an agent channel reach the server only sealed.
- Misty sends no keys or engine sign-ins to the server.
- Calls are end-to-end encrypted between the people in them, and nothing of a call is kept.
- Misty has no ads, trackers or analytics.

## Get a copy of your data

Email support@mistysys.com from your account's email address, and Misty sends you a copy of your Misty Cloud
account data. Agent channels aren't in it, because they're sealed and Misty can't read them. On your own server, ask whoever
runs it.

## Delete your account

1. Hand over or delete every Space you own. Misty won't delete an account that still owns a Space, and it names
   the Spaces in the way.
2. Open **Settings › Profile** and select **Delete…** next to **Delete account**.
3. Type `DELETE`, then confirm with your password, or with Google if you signed up with Google.

You're signed out, and your profile, files and Space memberships are removed after 30 days. What you wrote in
agent channels stays with the Space, sealed, like your other messages there.

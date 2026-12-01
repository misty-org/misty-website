---
title: Your data
order: 3
updated: 2026-12-01
description: What Misty keeps on your computer and on the server, and how to get a copy or delete your account.
---

# Your data

This page explains what Misty stores, where, and how to remove it. The
[Privacy policy](https://mistysys.com/privacy) has the full details for Misty Cloud.

## On your computer

- **Agent chats**, with your prompts, the agents' replies and every tool result. They stay on the computer the
  chat ran on and never sync.
- **Engine sign-ins and keys**, kept in your system keychain. Misty hands each one only to its own engine.
- **Settings.** They belong to this computer and never sync.
- **Files and the browser.** What Files indexes and what you browse stay on this computer.

Misty keeps its own data in a `.misty` folder in your home folder.

## On the server

On Misty Cloud, or on the server you chose:

- Your account and profile.
- Your Spaces' content: messages, projects and tasks, artifacts and their versions, and each Space's agent
  definitions and memory.
- In a shared Space, what its members see of your agents: each agent's name, its state, the paths of the files
  its run is changing, and its threads with that Space's agents (what was asked, the replies, one line per step,
  and what it made). Raw tool output stays on your computer.

Server content isn't end-to-end encrypted. On Misty Cloud, Misty can technically read it. On your own server,
whoever runs it can.

## What Misty never sends

- Prompts go from your computer straight to the engine you chose. They don't pass through Misty.
- Misty sends no keys or engine sign-ins to the server.
- Calls are end-to-end encrypted between the people in them, and nothing of a call is kept.
- Misty has no ads, trackers or analytics.

## Get a copy of your data

Email support@mistysys.com from your account's email address, and Misty sends you a copy of your Misty Cloud
account data. Agent chats aren't in it, because they never leave your computer. On your own server, ask whoever
runs it.

## Delete your account

1. Hand over or delete every Space you own. Misty won't delete an account that still owns a Space, and it names
   the Spaces in the way.
2. Open **Settings › Profile** and select **Delete…** next to **Delete account**.
3. Type `DELETE`, then confirm with your password, or with Google if you signed up with Google.

You're signed out, and your profile, files and Space memberships are removed after 30 days. Agent chats stay on
your computer until you delete them in the app.

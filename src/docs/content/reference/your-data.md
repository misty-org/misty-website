---
title: Your data
order: 3
updated: 2026-12-11
description: What Misty keeps on your computer and on the server, and how to get a copy or delete your account.
---

# Your data

This page explains what Misty stores, where, and how to remove it. The
[Privacy policy](https://mistysys.com/privacy) has the full details for Misty Cloud.

## On your computer

- **Engine sign-ins and keys**, kept in your system keychain. Misty hands each one only to its own engine.
- **This computer's sign-in key**, kept in your system keychain. It proves each request comes from this computer
  and never leaves it. See [Account security](/docs/using-misty/account-security).
- **Settings.** They belong to this computer and never sync.
- **What agents work on.** This computer's copy of the working folders of the threads it opened, the folders you
  give agents, and the earlier versions of files agents replaced there. Secrets, installed dependencies and build
  output in a working folder stay on the computer that made them. Misty's built-in browser keeps no history: each tab's site data
  is gone when it closes.

Misty keeps its own data in a `.misty` folder in your home folder.

## On the server

On Misty Cloud, or on the server you chose:

- Your account and profile.
- Your Spaces' content: messages, projects and tasks, each project's artifacts and their versions, its agents'
  definitions, and each agent's memory in its channels.
- What a Space's members see of your agents: each agent's name, its state, the paths of the files its run is
  changing, and its replies when someone mentions it in a text channel (what was asked, the reply, one line per
  step).
- Agent channels: each thread's messages, the agents' turns with their steps and tool results, engine sessions,
  messages waiting for the next turn, and each thread's working folder with its outputs.
- Your sessions: one for each device you sign in on, with the device's name, its system and Misty's version, when
  it was last used, and a fingerprint of its sign-in key.
- Your second factor, if you turned one on: its authenticator key, encrypted, and your backup codes, hashed.

## How it's protected

Nothing in a Space is end-to-end encrypted, calls included. The server can read what it stores, and could access a
call while it's happening: on Misty Cloud, Misty technically can, and on your own server, whoever runs it can. What
protects it:

- **Access checks.** The server checks on every read and write that you may see or change the thing: your roles
  and the channel's permissions, and for a project's tasks, agents, artifacts and agent channels, that you're a
  member of the project.
- **Encryption in transit.** Everything between Misty and the server travels over HTTPS.
- **Encryption at rest.** What agent channels hold (messages, turns, waiting messages, engine sessions and the
  working folders' lists of files) is encrypted in the server's database with a key only the server holds, each
  value tied to its own place so it can't be moved to another. Files (artifacts, attachments and the working
  folders' contents) sit in a file store that encrypts them on disk. On your own server, whoever runs it also
  encrypts the database's disk ([Self-hosting](/docs/self-hosting/overview#stored-data)).
- **Device-bound sessions.** A stolen sign-in is useless on another device. See
  [Account security](/docs/using-misty/account-security).

## What Misty never sends

- Model calls go from your computer straight to the engine you chose. They don't pass through Misty. What you
  write in an agent channel is kept there, like any message.
- Misty sends no engine keys, engine sign-ins or private keys to the server.
- Calls pass through the server, encrypted in transit, and nothing of a call is kept.
- Misty has no ads, trackers or analytics.

## Get a copy of your data

Email support@mistysys.com from your account's email address, and Misty sends you a copy of your Misty Cloud
account data. On your own server, ask whoever runs it.

## Delete your account

1. Hand over or delete every Space you own. Misty won't delete an account that still owns a Space, and it names
   the Spaces in the way.
2. Open **Settings › Profile** and select **Delete…** next to **Delete account**.
3. Type `DELETE`, then confirm with your password, or with Google if you signed up with Google.

You're signed out, and your profile, files and Space memberships are removed after 30 days. What you wrote in
agent channels stays with the Space, like your other messages there.

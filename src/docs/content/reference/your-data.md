---
title: Your data
order: 3
updated: 2026-12-21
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
- **Workspaces and local files.** Your workspace working trees, uncommitted changes, raw terminal processes,
  native engine session IDs, any local folders you grant to an agent, and local backups of earlier file versions
  stay on the execution computer. Misty's built-in browser keeps no history: each tab's site data is gone when it
  closes.

Misty keeps its own data in a `.misty` folder in your home folder.

## On the server

On Misty Cloud, or on the server you chose:

- **Your account and profile.**
- **Your Spaces' shared content:** text and voice channels, Space-scoped DMs and groups, projects and tasks, live
  collaborative artifacts and their versions, and reviewed **Space** memory publications.
- **Owner-scoped sync records:** your workspace catalog, workspace agent session metadata, personal Bots, Bot
  delegation history, workflows and **Private** memory. Private personal messages, checkpoints and personal memory
  are encrypted for your authorized devices and Bot computers before upload.
- **Replies and notes you explicitly share:** attributed edits to live Space artifacts, replies you publish to a
  Space channel or DM, and written call notes explicitly sent to an agent.
- **Legacy records (earlier releases):** existing databases may still hold historical **legacy agent channels**
  (threads, turns, waiting messages, session markers, synchronized working folders and per-channel memory) and
  **legacy global DMs**. Both remain isolated under their original participant and audience restrictions.
- **Your sessions:** one for each device you sign in on, with the device's name, its system and Misty's version,
  when it was last used, and a fingerprint of its sign-in key.
- **Your second factor**, if you turned one on: its authenticator key, encrypted, and your backup codes, hashed.

## How it's protected

Space data is not end-to-end encrypted, calls included. The server can read what a Space stores, and could access a
call while it's happening: on Misty Cloud, Misty technically can, and on your own server, whoever runs it can. What
protects your data:

- **Access checks.** The server checks on every read and write that you may see or change the record: your account
  ownership for Workspaces, agent sessions, Bots and Private memory; your participant membership for Space DMs and
  groups; and your Space roles and project membership for shared channels, projects and artifacts.
- **Encryption in transit.** Everything between Misty and the server travels over HTTPS.
- **Encryption at rest.** Private personal content is encrypted for your authorized owner devices before upload.
  In the database, sensitive records—including second factors, Space links and any legacy agent-channel records in
  existing databases—are encrypted with a key derived from the server's `SPACE_LINK_ENCRYPTION_KEY`, each value
  tied to its own row so it can't be moved to another. Files (artifacts, attachments and any legacy working folders)
  sit in a file store that encrypts them on disk. On your own server, whoever runs it also encrypts the database's
  disk ([Self-hosting](/docs/self-hosting/overview#stored-data)).
- **Device-bound sessions.** A stolen sign-in is useless on another device. See
  [Account security](/docs/using-misty/account-security).

## What Misty never sends

- Model calls go from your execution computer straight to the engine you chose. They don't pass through Misty.
- Misty sends no engine keys, engine sign-ins, SSH private keys or uncommitted workspace files to the server.
- Private workspace transcripts and prompts are never broadcast to a Space.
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

You're signed out, and your profile, personal records, files and Space memberships are removed after 30 days. What
you explicitly posted in shared Space channels (and any legacy Space agent channels) stays with the Space.

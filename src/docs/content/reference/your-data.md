---
title: Your data
order: 3
updated: 2026-12-25
description: What Misty keeps on your computer and on the server, and how to get a copy or delete your account.
---

# Your data

This page explains what Misty stores, where, and how to remove it. The
[Privacy policy](https://mistysys.com/privacy) covers Misty Cloud.

## On your computer

- **Engine sign-ins and keys.** Each engine keeps its own. Keys you give Misty are in your system keychain.
- **This computer's sign-in key**, in your system keychain. It proves each request comes from this computer. See
  [Account security](/docs/using-misty/account-security).
- **Your agent conversations.** They stay on the computer they run on.
- **Your files.** Workspace folders, uncommitted changes, terminals, and the earlier versions of files an agent changed.
- **The browser's data:** history, bookmarks, cookies, sign-ins and extensions, for each profile.

Misty keeps its own data in a `.misty` folder in your home folder.

## On the server

On Misty Cloud, or on the server you chose:

- **Your account and profile.**
- **Your Spaces:** members, channels, direct messages, groups, projects, tasks, artifacts and their versions, and memory
  shared with the Space.
- **Your own records:** your Bots, a list of your workspaces and agent chats (title, engine, status and computer, not what
  was said), and private memory. Only your account can open them.
- **Your sessions:** one for each device you sign in on, with its name, its system, Misty's version and when it was last
  used.
- **Your second factor**, if you turned one on.
- **A push address** for your phone, if you turned on push notifications.

## How it's protected

- **Access checks.** The server checks on every request that you may see or change the record.
- **HTTPS.** Everything between Misty and the server travels over it.
- **Passwords** are stored as hashes. Your second factor's key and your phone's push address are encrypted in the database.
- **Device-bound sessions.** A sign-in copied from one device doesn't work on another.

Everything else, including messages, tasks and memory, is stored so the server can read it. Whoever
runs the server can read it too. On Misty Cloud, that's Misty. Nothing is end-to-end encrypted, calls included.

## What Misty never sends to the server

- Model calls. They go from your computer straight to the engine's maker.
- Engine sign-ins, SSH keys and voice keys.
- Your workspace files, unless you or your agent attaches or posts one.

Nothing of a call is kept. Misty has no ads, trackers or analytics.

When you follow an agent conversation from another device, it passes through the server and isn't stored.

## Get a copy of your data

Open **Settings › Profile** and select **Export…** next to **Export my data**. Confirm with your password, or with Google. The download
links work for 15 minutes.

## Delete your account

1. Hand over or delete every Space you own. Misty won't delete an account that still owns one, and it names the Spaces in
   the way.
2. Open **Settings › Profile** and select **Delete…** next to **Delete account**.
3. Type `DELETE`, then confirm with your password, or with Google if you signed up with Google.

You're signed out, and your profile, personal records, files and Space memberships are removed after 30 days. What you
posted in a Space's channels stays with the Space.

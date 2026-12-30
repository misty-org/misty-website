---
title: Your data
order: 3
updated: 2026-12-29
description: What Misty keeps on your computer and on the server, and how to get a copy or delete your account.
---

# Your data

This page explains what Misty stores, where, and how to remove it. The
[Privacy policy](https://mistysys.com/privacy) covers Misty Cloud.

## On your computer

- **Engine sign-ins and keys.** Each engine keeps its own. Keys you give Misty are in your system keychain.
- **This computer's sign-in key**, in your system keychain. It proves each request comes from this computer. See
  [Account security](/docs/using-misty/account-security).
- **Your files.** Workspace folders, uncommitted changes, terminals, and the earlier versions of files an agent changed.
- **The browser's data:** history, bookmarks, cookies, sign-ins and extensions, for each profile.

Misty keeps its own data in a `.misty` folder in your home folder.

## On the server

On Misty Cloud, or on the server you chose:

- **Your account and profile.**
- **Your Spaces:** members, channels, direct messages, groups, teams, projects, tasks, shared workspaces and their chats,
  artifacts and their versions, and memory shared with the Space. In a shared workspace, everyone in it reads its chats and
  can queue messages on their own computer; only the sender answers what their agent asks unless the sender turns on teammate
  answers to plain questions for that workspace (permission requests, secrets and plans always stay with the sender).
- **Your own records:** your Bots, a list of your workspaces, your agent conversations and private memory. Only your account
  can open them by default. Before a conversation is uploaded, your computer removes known kinds of secrets and paths
  outside the chat's folder and shortens long command output (keeping only the file name for files outside the folder in your
  own chats, and stripping local paths and outside file names completely in shared workspaces and shared Build chats).
- **Shared Build chats (optional, view-only):** off by default. You can explicitly share a Build chat view-only with chosen
  people in one Space; Bot, helper and page chats can't be shared. Shared Build chats are cleaned of local paths, outside
  file names and recognized secrets (including older turns), never enter Space memory or Space search, and can be read and
  copied by viewers into their own agent, never edited or controlled. Ending the share, leaving the Space, or deleting the
  chat or your account ends viewers' access right away, while copies a viewer already made stay in their own account.
- **People you let work in a Build chat (optional):** only in a chat that runs in a computer of its own (a VM) on your
  computer, only people you choose from one Space, and off until you turn it on for each of them. What they write, steer,
  stop or approve there is stored with the chat, with their name and the time, and everyone the chat is shared with can see
  it, together with who is looking at the chat and typing. Your computer checks each action again before it does it. Their
  messages use your agent account. Pushes, merges, secrets, new network addresses and files outside that computer still ask
  only you. A preview of the app they build goes through Misty's server to the people the chat is shared with, isn't stored
  there, and never gets a public address. Ending the share, or moving the chat out of its VM, ends all of this.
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

## Get a copy of your data

Open **Settings › Profile** and select **Export…** next to **Export my data**. Confirm with your password, or with Google. The download
links work for 15 minutes.

## Delete your account

1. Hand over or delete every Space you own. Misty won't delete an account that still owns one, and it names the Spaces in
   the way.
2. Open **Settings › Profile** and select **Delete…** next to **Delete account**.
3. Type `DELETE`, then confirm with your password, or with Google if you signed up with Google.

You're signed out, viewers' access to any Build chats you shared ends right away (copies they already made stay in their own
accounts), and your profile, personal records, files and Space memberships are removed after 30 days. What you posted in a
Space's channels or shared workspaces stays with the Space.

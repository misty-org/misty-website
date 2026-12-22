---
title: Troubleshooting
order: 1
updated: 2026-12-21
description: Fixes for the problems people run into most with engines, sign-in, limits and the app itself.
---

# Troubleshooting

Find the message or problem you see, then follow the fix. If nothing here helps, ask on
[Discord](https://discord.gg/B5WgSw6uX) or email support@mistysys.com.

## Engines and agents

### An engine isn't ready

1. Open **Settings › Engines** and go to **Installed**.
2. If the engine isn't installed, install it.
3. Sign in on its maker's page.

Engine sign-ins belong to each computer, so a new computer needs its own.

### An engine isn't listed under Default engine

The default engine has to take images, use Misty's tools and search the web. Agents can still run on an engine that
doesn't. Choose another, such as Claude Code or Codex, as the default.

### A phone says "Remote control off"

On the computer, open **Settings › Access** and turn on **Allow control from my other devices**.

### A phone says "Computer offline"

Check that the computer is on, awake and online, and that Misty is running on it.

## Signing in

### I forgot my password

On Misty Cloud, select **Forgot your password?** on the sign-in form. It opens the Misty website, where you can
get a sign-in link. On your own server, ask whoever runs it for a sign-in link.

### The app opens on the wrong server

A computer uses the server under `[client]` in `~/.misty/misty.conf`, or Misty Cloud if there is none. Check the address,
then restart Misty. It must be an `https://` domain, such as `misty.example.com`. See
[Use your own server](/docs/get-started/choose-a-server#use-your-own-server).

### "This server needs a newer version of Misty"

The server you use needs a newer Misty than the one you have. Select **Install and restart** in the
**Update Misty** dialog. If it can't find the update yet, wait a few minutes and select **Try again**.

## Limits

### "Your storage is full"

Nothing already stored is lost, and everything still opens. To add more:

1. Free some space by deleting what you no longer need.
2. On Misty Cloud, choose a larger plan from your profile card under **Plan and billing**. See
   [Plans](/docs/reference/plans).
3. On your own server, ask whoever runs it.

### "This Space has as many people as its server allows"

Remove someone first, or ask whoever runs your server to raise the limit.

## The app opens on the wrong server

A computer uses the server under `[client]` in `~/.misty/misty.conf`, or Misty Cloud if there is none. Check the address,
then restart Misty. It must be an `https://` domain, such as `misty.example.com`. See
[Use your own server](/docs/get-started/choose-a-server#use-your-own-server).

### "This server needs a newer version of Misty"

The server you use needs a newer Misty than the one you have. Select **Install and restart** in the
**Update Misty** dialog. If it can't find the update yet, wait a few minutes and select **Try again**.

## Limits

### "Your storage is full"

Nothing already stored is lost, and everything still opens. To add more:

1. Free some space by deleting what you no longer need.
2. On Misty Cloud, choose a larger plan from your profile card under **Plan and billing**. See
   [Plans](/docs/reference/plans).
3. On your own server, ask whoever runs it.

### A Space has as many people or agents as its server allows

Remove someone or take an agent out first, or ask whoever runs your server to raise the limit.

## The app

### Misty stopped responding

Quit Misty from the menu bar or system tray with **Quit Misty** and open it again.

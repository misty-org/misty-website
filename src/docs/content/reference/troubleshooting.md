---
title: Troubleshooting
order: 1
updated: 2026-12-01
description: Fixes for the problems people run into most with engines, sign-in, limits and the app itself.
---

# Troubleshooting

Find the message or problem you see, then follow the fix. If nothing here helps, ask on
[Discord](https://discord.gg/B5WgSw6uX) or email support@mistysys.com.

## Engines and agents

### An engine doesn't show Ready

1. Open **Settings › Engines** and go to **Installed**.
2. If the engine isn't installed, select **Install**.
3. Select **Sign in to** the engine and sign in on its maker's page.
4. Select **Check again**.

### A chat says "Connect an AI to start"

Misty has no default engine it can use yet. Select **Set up an AI** and install and sign in to an engine that can
run Misty's own work, such as Claude Code or Codex.

### An engine shows "Can't run Misty's own work"

That engine can't be your default engine, because the default needs to take images, use Misty's tools and search
the web. Agents can still run on it. Pick another engine as **Default engine** in **Settings › Engines**.

### A chat says the engine "isn't installed" or "isn't signed in"

The agent's engine isn't ready on this computer. Select **Install** or **Sign in to** the engine next to the
message. Engine sign-ins belong to each computer, so a new computer needs its own.

## Signing in

### I forgot my password

On Misty Cloud, select **Forgot your password?** on the sign-in form. It opens the Misty website, where you can
get a sign-in link. On your own server, ask whoever runs it for a sign-in link.

### "Misty couldn't reach a Misty server there"

Check the address you entered, and that the server is running. Addresses must be `https://` domains, such as
`misty.example.com`.

### "This server takes new accounts by invitation"

Ask someone who uses the server to invite you, then create your account with the email they invited.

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

### I want to run setup again

Open **Help** from your profile card or the bottom bar, then select **Run setup again**.

### Panes or tabs are in a mess

Open **Help** and select **Reset layout**. Only panes and tabs move, and nothing is deleted. **Recover closed
tab** brings back the last tab you closed.

### Misty stopped responding

Open **Help** and select **Reload Misty**. If Help won't open, quit Misty from the menu bar or system tray with
**Quit Misty** and open it again.

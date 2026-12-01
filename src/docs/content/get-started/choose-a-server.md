---
title: Choose a server
order: 4
updated: 2026-12-01
description: Pick Misty Cloud or your own server, sign in, and move between servers and accounts.
---

# Choose a server

Your account and your Spaces live on a Misty server. Pick Misty Cloud, which Misty runs, or a server you or your
team run yourselves.

## Misty Cloud or your own server

| | Misty Cloud | Your own server |
| --- | --- | --- |
| Set up | Nothing to set up | You run it on a machine that's always on, with your own domain |
| Features | Every feature | Every feature |
| Limits | Storage by plan, see [Plans](/docs/reference/plans) | None unless whoever runs it sets them |
| Who can read Space content | Misty, as the operator | Whoever runs the server |

Your agents and engines run on your computer either way. Only your account and your Spaces' content live on the
server. To run your own, see [Self-hosting](/docs/self-hosting/overview).

## Sign in to Misty Cloud

1. On **Welcome to Misty**, select **Get started**, or **Sign in** if you already have an account.
2. Choose **Misty Cloud** and select **Continue**.
3. Create your account with a username, email and password, or select **Continue with Google**.
4. If Misty sends you an email, open its link to finish creating your account.

Forgot your password? On the sign-in form, select **Forgot your password?** to get a sign-in link from the Misty
website.

## Sign in to your own server

1. On **Welcome to Misty**, select **Get started** or **Sign in**.
2. Choose **Custom Server**.
3. Enter the **Server address**, such as `misty.example.com`, and select **Continue**.
4. Sign in, or create an account.

The address must be an `https://` domain. Misty doesn't connect to plain `http://` addresses or IP addresses.

### The first account on a new server

A new server takes its first account without an invitation. After that, new accounts need an invitation from
someone who uses the server, unless whoever runs it opened sign-up or listed the emails it accepts.

The server's owner is whoever signs in with Google using the email set as `MISTY_OWNER_EMAIL` in the server's
settings. Signing up with a password at that address doesn't make you the owner. See
[misty.env](/docs/self-hosting/misty-env).

## Use a sign-in link

Whoever runs a server can send you a sign-in link instead of an invitation. Open the link and choose to open it
in Misty, or paste it where Misty asks for a **Sign-in link**. A link works once and lasts seven days, so keep it
private, like a password.

## Change servers or accounts

- **Change server:** open **Settings › Server** and select **Change** next to **Misty server**.
- **Add another account:** open your profile card and choose **Add another account**. Misty keeps the accounts
  you've signed in to on this computer, and you pick one under **Choose an account** when you sign in.
- **Another computer:** install Misty and sign in with the same account. Your Spaces are on the server, so they
  show up on every computer. Engine sign-ins stay on each computer, so set up your engines again there.

## Troubleshooting

- **"Misty couldn't reach a Misty server there."** Check the address, and that the server is up.
- **"This server takes new accounts by invitation."** Ask someone who uses the server to invite you.
- **"This email isn't on this server's list."** Ask whoever runs the server to add your email.

See [Troubleshooting](/docs/reference/troubleshooting) for more.

---
title: Choose a server
order: 4
updated: 2026-12-21
description: Use Misty Cloud, or point Misty at your own server.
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

## Use Misty Cloud

Misty Cloud is the default, so there is nothing to choose.

1. On **Welcome to Misty**, select **Get started**, or **Sign in** if you already have an account.
2. Use an email and password, or select **Continue with Google**.
3. If Misty sends you an email, open its link to finish creating your account.

Forgot your password? On the sign-in form, select **Forgot your password?** to get a sign-in link from the Misty
website.

## Use your own server

The address must be an `https://` domain, such as `misty.example.com`. Misty doesn't connect to plain `http://`
addresses or IP addresses.

**On a computer:**

1. Open `~/.misty/misty.conf` in a text editor. Misty makes this file the first time it runs.
2. Add your server under `[client]`:

   ```ini
   [client]
   MISTY_URL = misty.example.com
   ```

3. Quit Misty, open it again, and sign in or create an account.

To go back to Misty Cloud, remove the line and restart Misty.

**On a phone:** on the sign-in screen, open **Server**, choose **Custom server** and enter the address.

### Who can sign up

Anyone who can reach a self-hosted server's address can make an account on it. Share the address only with the people
who should have one.

The server's owner is whoever signs in with Google using the email set as `MISTY_OWNER_EMAIL` in the server's
settings. Signing up with a password at that address doesn't make you the owner. See
[Server settings](/docs/self-hosting/server-settings).

## Use a sign-in link

Whoever runs a server can send you a sign-in link. Open it and choose to open it in Misty. A link works once and lasts
seven days, so keep it private, like a password.

## More accounts and computers

- **Another account:** open your profile card and choose **Add another account**. Misty keeps the accounts you've
  signed in to on this computer, and you pick one under **Choose an account** when you sign in.
- **Another computer:** install Misty and sign in with the same account. Your Spaces show up on every computer.
  Engine sign-ins stay on each computer, so set up your engines again there.

**Settings › General › Connection** shows the server you're on.

See [Troubleshooting](/docs/reference/troubleshooting) if you can't connect.

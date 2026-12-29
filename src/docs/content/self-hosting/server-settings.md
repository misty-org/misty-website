---
title: Server settings
order: 3
updated: 2026-12-29
---

# Server settings

Set your server's hostname, its owner, email and the oldest app it accepts.

What Misty decides goes in the `[server]` section of `~/.misty/misty.conf` and holds no secrets. Everything about a
provider goes in that provider's own file in [the settings folder](/docs/self-hosting/set-up-a-server#the-settings-folder).
A missing or misspelled value stops the start with a message that names it.

## The [server] section

| Setting | What it is |
| --- | --- |
| `MISTY_URL` | The server's public hostname, such as `misty.example.com`, without `https://` or a path. It must be on a domain in your Cloudflare account. |
| `MISTY_OWNER_EMAIL` | Optional. The Google account that owns the server, if you let people sign in with Google. Without it, you become the owner with a one-time code. The owner sees the server's alerts in the app. |
| `MISTY_EMAIL` | `on` sends email through Mailjet. `off` sends none. |
| `MISTY_MIN_APP_VERSION` | The oldest Misty app the server accepts, such as `0.1.0`. An older app is asked to update. `0.0.0` accepts every app. |

```ini
# ~/.misty/misty.conf
[metadata]
MISTY_MANIFEST = v1
MISTY_ROOT = ~/.misty/rel/1.0.0

[server]
MISTY_URL=misty.example.com
MISTY_OWNER_EMAIL=you@gmail.com
MISTY_EMAIL=off
MISTY_MIN_APP_VERSION=0.1.0
```

## The provider files

Write one `NAME=value` per line, with no comment after a value.

| File | Holds |
| --- | --- |
| `oauth.env` | Optional, to let people sign in with Google: `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. Set both or none ([oauth.env](/docs/self-hosting/oauth-env)) |
| `cloudflare.env` | `CLOUDFLARE_API_TOKEN` ([cloudflare.env](/docs/self-hosting/cloudflare-env)) |
| `database.env` | `DB_NAME`, `DB_USER` and `DB_MIGRATION_USER`: the database, the API's role and the role that owns the schema, such as `misty`, `misty_app` and `misty`. Setup makes their passwords. |
| `mailjet.env` | Only while email is on, below. |
| `apns.env` | Optional, to send push notifications to iPhones with your own Apple key: `APNS_TEAM_ID`, `APNS_KEY_ID`, `APNS_BUNDLE_ID` and `APNS_PRIVATE_KEY` (the `.p8` key on one line). Set all four or none. |

Apply a change with `docker compose up -d --force-recreate`.

## Who may sign in

Anyone who can reach your server's address can sign up. The server doesn't gate sign-up, so keep the address to yourself and the people you share it with. New accounts start with no limits; you can set limits on an account with the operator API ([Advanced options](/docs/self-hosting/advanced)).

Registering first doesn't make an account the owner. You become the owner with a one-time code from the server, as [Set up a server](/docs/self-hosting/set-up-a-server) shows. The code works once and lasts 30 minutes, and a server that has an owner gives out no more. With `MISTY_OWNER_EMAIL` set and Google sign-in on, the owner is instead whoever signs in with Google at that address, and nobody can register it with a password.

## Email

With `MISTY_EMAIL=off`, the server sends nothing and you pass sign-in links on yourself. With `on`, it sends sign-in and setup links, Space invitations, email confirmations and notices before a closed account is deleted.

The server sends through Mailjet, as `Misty` from `MISTY_EMAIL_FROM` in `mailjet.env`. Turn it on in three steps:

1. In Mailjet, verify the address you send from, with its SPF and DKIM records.
2. Write `mailjet.env` in your settings folder:

   ```bash
   # <MISTY_ROOT>/.env/server/mailjet.env
   MAILJET_API_KEY=<your Mailjet API key>
   MAILJET_SECRET_KEY=<your Mailjet secret key>
   MISTY_EMAIL_FROM=hello@example.com
   ```

3. Set `MISTY_EMAIL=on` in `[server]`, then run `docker compose up -d --force-recreate`.

`mailjet.env` is read only while email is on. With `MISTY_EMAIL=off`, delete it: a server set to send no email refuses to start with Mailjet values in place.

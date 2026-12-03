---
title: Server settings
order: 3
updated: 2026-12-02
---

# Server settings

Set how your server runs: the images it runs, its hostname, its owner, email and the oldest app it accepts. Everything about a provider, such as its Google client, its database, its ports and Mailjet, lives in that provider's own file in your settings folder, covered below.

What Misty itself decides lives in the `[server]` section of `~/.misty/misty.conf`, and holds no secrets. Anyone who can reach your server's address can sign up, so keep the address to yourself and the people you share it with. Setup derives every key from the root secret in the stack's `secrets` volume ([Advanced options](/docs/self-hosting/advanced)), and each provider's values, secret or not, go in its file in your settings folder ([The settings folder](/docs/self-hosting/set-up-a-server)).

## Every value is required

The server reads each of these on every start and uses it, from `misty.conf` or the provider file named below. None has a default: a missing or misspelled value stops `docker compose up` with a message naming it.

| Variable | What it is |
| --- | --- |
| `MISTY_URL` | The API's public hostname, such as `misty.example.com`, written without `https://` or a path. It must be on a domain in your Cloudflare account. The API answers at `https://MISTY_URL/v1`. |
| `MISTY_PORT` | In `misty.env`. The port the API listens on inside Docker, such as `8080`. The tunnel reaches the API at `http://api:MISTY_PORT`, and anything else on the server's network that calls the API uses the same port. |
| `MISTY_OWNER_EMAIL` | The email of the server's owner, a Google account. The owner is the account that signs in with Google as this address. It sees the server's alerts in the app and is always let in. |
| `MISTY_EMAIL` | `on` sends email through Mailjet, `off` sends none. |
| `MISTY_MIN_APP_VERSION` | The oldest Misty app the server accepts, such as `0.1.0`. An older app is asked to update. `0.0.0` accepts every app. |
| `MISTY_API_IMAGE`, `MISTY_TOOLS_IMAGE` | The published images to run, `ghcr.io/misty-org/misty-server-api:<commit>` and `ghcr.io/misty-org/misty-server-tools:<commit>`, both of the same commit ([Updates and backups](/docs/self-hosting/updates-and-backups)). The stack builds nothing. |

## Example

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
MISTY_API_IMAGE=ghcr.io/misty-org/misty-server-api:<commit>
MISTY_TOOLS_IMAGE=ghcr.io/misty-org/misty-server-tools:<commit>
```

## The provider files

Each file in your settings folder (`$MISTY_ENV_DIR`) holds everything about one provider, required wherever it applies.

| File | Holds |
| --- | --- |
| `misty.env` | `MISTY_PORT`, the port the API listens on inside Docker |
| `oauth.env` | `GOOGLE_CLIENT_ID`, your Google OAuth client's ID, and `GOOGLE_CLIENT_SECRET` ([oauth.env](/docs/self-hosting/oauth-env)) |
| `cloudflare.env` | `CLOUDFLARE_API_TOKEN` ([cloudflare.env](/docs/self-hosting/cloudflare-env)) |
| `database.env` | `DB_NAME`, `DB_USER` and `DB_MIGRATION_USER`: the database, the API's role and the role that owns the schema, such as `misty`, `misty_app` and `misty`. Setup keeps their passwords in the `secrets` volume. |
| `livekit.env` | `MISTY_LIVEKIT_TCP_PORT`, `MISTY_LIVEKIT_UDP_PORT` and `MISTY_LIVEKIT_TURN_UDP_PORT`: the ports calls use, `7881`, `7882` and `3478` unless you need others. LiveKit tells the app which ones, so change them only together with your firewall ([Calls](/docs/self-hosting/calls)). |
| `mailjet.env` | Only while email is on, below. |

Write one `NAME=value` per line, with no comment after a value,.

Compose reads these from the environment, so load them into your shell before each `docker compose` command, as [Set up a server](/docs/self-hosting/set-up-a-server) shows. Apply a change with `docker compose up -d`, which recreates the services whose settings changed.

## Who may sign in

Anyone who can reach your server's address can sign up. The server doesn't gate sign-up, so keep the address to yourself and the people you share it with. New accounts start with no limits; you can set limits on an account with the operator API ([Advanced options](/docs/self-hosting/advanced)).

Registering first doesn't make an account the owner. Because Google proves the address, the owner's email can't register with a password, and a password account is never the owner.

## Email

With `MISTY_EMAIL=off`, the server sends nothing and you pass sign-in links on yourself. With `on`, it sends sign-in and setup links, Space invitations, email confirmations and notices before a closed account is deleted.

The server sends through Mailjet, as `Misty` from `MISTY_EMAIL_FROM` in `mailjet.env`. Turn it on in three steps:

1. In Mailjet, verify the address you send from, with its SPF and DKIM records.
2. Write `mailjet.env` in your settings folder:

   ```bash
   # $MISTY_ENV_DIR/mailjet.env
   MAILJET_API_KEY=<your Mailjet API key>
   MAILJET_SECRET_KEY=<your Mailjet secret key>
   MISTY_EMAIL_FROM=hello@example.com
   ```

3. Set `MISTY_EMAIL=on` in `[server]`, then run `docker compose up -d`.

`mailjet.env` is read only while email is on. With `MISTY_EMAIL=off`, delete it: a server set to send no email refuses to start with Mailjet values in place.

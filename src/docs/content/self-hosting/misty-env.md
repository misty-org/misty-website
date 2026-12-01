---
title: misty.env
order: 3
updated: 2026-12-01
---

# misty.env

Set the server's own settings: its hostname, who may sign in, who owns it, and whether calls and the relay are on. This page also covers `mailjet.env`, the optional file that lets the server send email.

`misty.env` lives in your settings folder, `$MISTY_ENV_DIR` ([The settings folder](/docs/self-hosting/set-up-a-server)). It holds no secrets: setup derives every key from the root secret in the stack's `secrets` volume ([Advanced options](/docs/self-hosting/advanced)).

## Required

| Variable | What it is |
| --- | --- |
| `MISTY_HOSTNAME` | The server's public hostname, such as `misty.example.com`, written without `https://` or a path. It must be on a domain in your Cloudflare account. The API answers at `https://MISTY_HOSTNAME/v1`, and setup points the tunnel and DNS at it. |

## Who may sign in

| Variable | What it is |
| --- | --- |
| `MISTY_OWNER_EMAIL` | The email of the server's owner. The owner is the account that signs in with Google as this address. It sees the server's alerts in the app and is always let in. Without it the server has no owner. |
| `MISTY_ALLOWED_EMAILS` | The only emails that may sign up or sign in, separated by commas. Leave it out to let in anyone with an account or an open Space invitation. The owner is always let in. |

Registering first doesn't make an account the owner. Because Google proves the address, the owner's email can't register with a password, and a password account is never the owner. For how accounts are made, see [Advanced options](/docs/self-hosting/advanced).

## Calls and the relay

| Variable | What it is |
| --- | --- |
| `MISTY_CALLS` | `1` turns on voice and video calls. Start the stack with the `calls` profile too. |
| `MISTY_RELAY` | `1` turns on the relay for a person's computers. Start the stack with the `relay` profile too. |
| `IROH_RELAY_URL` | The address of a relay you run elsewhere, used instead of the server's own. Leave it out otherwise. |

See [Calls and relay](/docs/self-hosting/calls-and-relay).

## Other optional values

| Variable | What it is |
| --- | --- |
| `MISTY_ALLOWED_ORIGINS` | The `https://` origins of websites you run against this API, separated by commas, with no paths or wildcards. The app is always allowed. |
| `MISTY_MIN_APP_VERSION` | The oldest Misty app the server accepts, such as `0.1.0`. An older app is asked to update. |
| `MISTY_EGRESS_MAX_BYTES_PER_IDENTITY_DAY` | How many bytes of a Space's files one person may download in a day. 25 GiB unless set. |
| `MISTY_EGRESS_MAX_BYTES_PER_DAY` | How many bytes of files the whole server serves in a day. 200 GiB unless set. |

## Example

```bash
# $MISTY_ENV_DIR/misty.env
MISTY_HOSTNAME=misty.example.com
MISTY_OWNER_EMAIL=you@example.com
MISTY_ALLOWED_EMAILS=you@example.com,ana@example.com
```

Apply a change with `docker compose up -d`, which recreates the services whose settings changed.

## Email

Without email, the server sends nothing and you pass sign-in links on yourself. With email, it sends sign-in and setup links, Space invitations, email confirmations and notices before a closed account is deleted.

The server sends through Mailjet. Create `mailjet.env` in your settings folder:

| Variable | What it is |
| --- | --- |
| `MAILJET_API_KEY` | Your Mailjet API key. |
| `MAILJET_SECRET_KEY` | Your Mailjet secret key. |
| `MAILJET_FROM_EMAIL` | The address mail comes from, as a plain address such as `hello@example.com`. |
| `MAILJET_FROM_NAME` | The sender's name. `Misty` unless set. Optional. |

Set all three required values. With only some of them, email stays off and the API logs `email is off` with the reason.

1. In Mailjet, verify the address you send from, with its SPF and DKIM records.
2. Write `mailjet.env` with the values above.
3. Restart the API with `docker compose up -d api`.

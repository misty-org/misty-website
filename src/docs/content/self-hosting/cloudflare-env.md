---
title: cloudflare.env
order: 4
updated: 2026-12-01
---

# cloudflare.env

Give the setup container a Cloudflare API token so it can publish your server over HTTPS and store its files and backups in R2.

Every Misty server runs on your own Cloudflare account. A Cloudflare Tunnel publishes the API at `https://MISTY_HOSTNAME` with no open ports, and R2 holds the Spaces' files and the nightly backups. Live co-editing and call signalling are paths on the same hostname, so they need nothing more on Cloudflare.

## The account you need

A Cloudflare account with your domain added as a zone and showing Active. R2 must be turned on for the account, which asks for a payment method even within the free allowance.

## Values

| Variable | What it is |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | An account API token with the permissions below. Required. Only the setup container gets it: every other service sees it blank. |
| `CLOUDFLARE_ZONE_ID` | The zone that holds `MISTY_HOSTNAME`, if you'd rather name it than let setup find it. Setup checks the hostname is in it. Optional. |
| `CLOUDFLARE_ACCOUNT_ID` | The account the zone belongs to. Set it only when the token can see the same domain in more than one account. Optional. |

Both IDs are 32 hexadecimal characters, shown in the API section of your domain's Overview page.

## Token permissions

Create an account API token limited to your account and to the one zone your server uses, with these permissions:

| Scope | Permission | Why |
| --- | --- | --- |
| Account | Cloudflare Tunnel: Edit | Creates the tunnel and sets its routes. |
| Account | Workers R2 Storage: Edit | Creates the two buckets and sets their CORS, lock and expiry rules. |
| Account | Account API Tokens: Edit | Creates the two access keys, one per bucket. |
| Zone | Zone: Read | Finds the zone that holds your hostname, and its account. |
| Zone | DNS: Edit | Points your hostname at the tunnel. |

## Get the values

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com), add your domain and change its nameservers to the ones Cloudflare shows. Wait until the domain says Active.
2. Open **R2 Object Storage** and turn it on.
3. Create an account API token with the permissions above. Copy it: Cloudflare shows it once.
4. Write it into `cloudflare.env` in your settings folder.

```bash
# $MISTY_ENV_DIR/cloudflare.env
CLOUDFLARE_API_TOKEN=<your API token>
```

## What setup creates

On each start setup creates whatever is missing and finds what it made before by name, so it never makes a second copy.

| Part | Name | What it does |
| --- | --- | --- |
| Tunnel | `misty-<host>` | Publishes the API. `cloudflared` in the stack connects it. |
| DNS record | `MISTY_HOSTNAME` | A proxied CNAME to the tunnel. |
| Files bucket | `misty-space-drive` | Artifacts and their versions, attachments and pictures. |
| Backup bucket | `misty-db-backups` | Encrypted nightly database backups, locked for 30 days. |
| Two access keys | `misty space drive`, `misty db backups` | One bucket each. The API holds only the files bucket's key. |

- `<host>` is `MISTY_HOSTNAME` with dots as dashes, cut to 40 characters.
- The buckets and keys have fixed names, so one Cloudflare account holds one Misty server.
- If your hostname already has a DNS record pointing somewhere else, setup stops without changing it. Remove the record and start again.
- If the tunnel name is taken by a tunnel managed from a computer's own config, setup stops. Delete that tunnel or let Misty manage it.

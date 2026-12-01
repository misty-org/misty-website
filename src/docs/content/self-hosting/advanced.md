---
title: Advanced options
order: 8
updated: 2026-12-01
---

# Advanced options

Manage the server's secrets, its accounts and the operator API, and the settings most servers never need: published images, extra hostnames and files without R2.

## Secrets

The server has one secret of its own, the root secret, in the stack's `secrets` volume. Setup derives every key from it: the database passwords, signing keys, the operator and metrics tokens, the LiveKit and relay secrets, and the backup key. The API gets only its own share. None of them are in the env files.

> [!WARNING]
> If you lose the `secrets` volume but keep the database, setup stops with `secrets lost`. New keys would sign everyone out and make encrypted data unreadable. Keep a copy off the server, such as in a password manager.

```bash
docker compose run --rm --no-deps --entrypoint tar setup -C /run/misty/secrets -czf - . > misty-secrets.tgz
```

To restore it, put the files back into the `secrets` volume before you start the stack.

### Rotate a key

Each key has a version. To rotate one, move it to its next version, apply it, then retire the old version once old sessions have expired:

```bash
docker compose run --rm setup rotate MISTY_AUTH_SIGNING_KEY
docker compose up -d --force-recreate
docker compose run --rm setup retire MISTY_AUTH_SIGNING_KEY
```

| Key | After rotating |
| --- | --- |
| `MISTY_AUTH_SIGNING_KEY`, `MISTY_OPERATOR_TOKEN` | The old value stays valid until you retire it. |
| `DB_MIGRATION_PASSWORD` | The next start moves the database onto the new password. Retire the old one after that. |
| `DB_PASSWORD`, `MISTY_METRICS_TOKEN`, `LIVEKIT_API_SECRET`, `IROH_RELAY_ACCESS_TOKEN`, `MISTY_BLOB_SIGNING_KEY` | Nothing more: the next start uses the new value everywhere. |

The two keys that protect stored data can't be rotated: the Space link key (`SPACE_LINK_ENCRYPTION_KEY`) and the backup key (`MISTY_BACKUP_AGE_IDENTITY`).

### Servers set up before the root secret

An older server keeps each key on its own, and keeps working after an upgrade with nobody signed out. Setup logs which keys are still stored that way. To move them onto the root secret:

```bash
docker compose run --rm setup adopt-root
docker compose up -d --force-recreate
```

Each moved key keeps its old value valid until you retire it. The two keys that protect stored data stay as they are. `adopt-root --discard-data` moves them too, which makes shared links and older backups unreadable, so use it only on a server with no data you need.

`MISTY_SERVER_VERSION` in `misty.env` is no longer read. `CLOUDFLARE_ZONE_ID` and `CLOUDFLARE_ACCOUNT_ID` can stay in `cloudflare.env`.

## Accounts

- The first account on a new server needs no invitation. It isn't the owner: the owner signs in with Google as `MISTY_OWNER_EMAIL` ([misty.env](/docs/self-hosting/misty-env)).
- After that, someone can sign up only with an open invitation to a Space, or when you create their account with the operator API.
- `MISTY_ALLOWED_EMAILS` limits sign-up and sign-in to the emails it lists, invitations or not. The owner is always let in.
- People sign in with an email and password kept on your server, or with Google through your `google.env`.

`MISTY_OPEN_SIGNUP=1` in `misty.env` lets anyone sign up and ignores `MISTY_ALLOWED_EMAILS`. Accounts made that way start with no storage and no computers allowed, unless `MISTY_SIGNUP_LIMITS` gives them limits as a JSON object, such as `{"storage_bytes":null,"devices":null}` for unlimited.

## The operator API

The operator API, under `/operator/v1`, manages accounts. It takes the operator token as a bearer token and is reachable on the server's loopback at `127.0.0.1:8081` (`MISTY_HOST_PORT` changes the port where Compose runs) as well as at your public address, so keep the token secret.

```bash
token=$(docker compose run --rm setup operator-token)
curl -s -H "Authorization: Bearer $token" "http://127.0.0.1:8081/operator/v1/accounts?email=ana@example.com"
curl -s -X POST -H "Authorization: Bearer $token" "http://127.0.0.1:8081/operator/v1/accounts/ACCOUNT_ID/setup-key"
```

- `POST /operator/v1/accounts` with an `email`, and optional `limits`, creates an account. Limits are `storage_bytes`, `devices`, `shared_spaces`, `space_members`, `spaces`, `upload_bytes`, `friend_requests_per_day`, `integrations_per_space` and `tasks_per_space`, each unlimited unless set.
- Creating an account, or `POST …/setup-key`, returns a single-use `setup_link`. Send it to the person: the same link sets a first password or resets a forgotten one. With [email](/docs/self-hosting/misty-env) set up, the server sends it for you.
- `PATCH …/accounts/ACCOUNT_ID` changes limits, and `…/suspend`, `…/resume` and `…/close` suspend, resume and close an account. A closed account is read-only, then deleted with its data after the given number of days unless it is resumed.

## Run published images

Compose builds the server from your checkout unless you name published images. Set `MISTY_API_IMAGE` and `MISTY_TOOLS_IMAGE` where Compose runs: in your shell, or in a `.env` file beside `compose.yml`, not in `misty.env`.

- Each push to `main` publishes `ghcr.io/misty-org/misty-server-api` and `ghcr.io/misty-org/misty-server-tools`, tagged with the full commit SHA.
- Each `v*` tag of the repository publishes them under its name, such as `v1.2.3`. Tags never move, and there is no `latest`.

Set both to the same tag, then run `docker compose up -d` without `--build`. Published images report their own commit in `/health`.

## Publish more hostnames

`MISTY_TUNNEL_EXTRA_INGRESS` publishes more hostnames through the server's tunnel, for services you run beside it on the stack's `edge` network. It's a comma-separated list of `host=service`, such as `billing.example.com=http://billing:8091`, set where Compose runs.

- Each host must be in the same Cloudflare zone as `MISTY_HOSTNAME`.
- Setup routes each one ahead of the tunnel's catch-all and gives it a proxied DNS record.
- Removing an entry stops routing it but leaves its DNS record for you to delete.

## Files without R2

In the Compose stack, files always go to R2: the API runs in production, where R2 is required. Only an API run outside production with none of `R2_ENDPOINT`, `R2_BUCKET`, `R2_ACCESS_KEY` and `R2_SECRET_KEY` set keeps files on its own disk, in `MISTY_BLOB_DIR` (`data/blobs` unless set), serving them itself at addresses built from `MISTY_PUBLIC_API_URL` and signed with `MISTY_BLOB_SIGNING_KEY`.

---
title: Advanced options
order: 8
updated: 2026-12-21
---

# Advanced options

Manage the server's secrets, its accounts and the operator API, and choose the published images it runs.

## Secrets

The server has one secret of its own, the root secret, in the stack's `secrets` volume. Setup derives every key from it: the database passwords, signing keys, the operator and metrics tokens, the LiveKit secret and the backup key. The API gets only its own share. None of them are in your settings.

> [!WARNING]
> If you lose the `secrets` volume but keep the database, setup stops with `secrets lost`. New keys would sign everyone out and make second factors, shared links, backups and any legacy agent channels in existing databases unreadable. Keep a copy off the server, such as in a password manager, and keep it as secret as the database: together they read everything the server keeps.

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
| `DB_PASSWORD`, `MISTY_METRICS_TOKEN`, `LIVEKIT_API_SECRET` | Nothing more: the next start uses the new value everywhere. |

The two keys that protect stored data can't be rotated: the Space link key (`SPACE_LINK_ENCRYPTION_KEY`), which encrypts Space links and people's second factors and, through a key derived from it, legacy agent channels kept in existing databases, and the backup key (`MISTY_BACKUP_AGE_IDENTITY`).

### Servers set up before the root secret

An older server keeps each key on its own, and keeps working after an upgrade with nobody signed out. Setup logs which keys are still stored that way. To move them onto the root secret:

```bash
docker compose run --rm setup adopt-root
docker compose up -d --force-recreate
```

Each moved key keeps its old value valid until you retire it. The two keys that protect stored data stay as they are. `adopt-root --discard-data` moves them too, which makes second factors, shared links, older backups and any legacy agent channels unreadable, so use it only on a server with no data you need.

To move an older server's settings out of `misty.env`, see [Updates and backups](/docs/self-hosting/updates-and-backups).

## Accounts

- Anyone who can reach your server's address can sign up. The first account isn't the owner: the owner signs in with Google as `MISTY_OWNER_EMAIL` ([Server settings](/docs/self-hosting/server-settings)).
- People sign in with an email and password kept on your server, or with Google through your `oauth.env`.

Accounts start with no limits. To limit one, set its limits with the operator API, as a JSON object such as `{"storage_bytes":5000000000,"devices":null}` (`null` for unlimited).

## The operator API

The operator API, under `/operator/v1`, manages accounts. It takes the operator token as a bearer token and is reachable on the server's loopback at `127.0.0.1:8081` as well as at your public address, so keep the token secret.

```bash
token=$(docker compose run --rm setup operator-token)
curl -s -H "Authorization: Bearer $token" "http://127.0.0.1:8081/operator/v1/accounts?email=ana@example.com"
curl -s -X POST -H "Authorization: Bearer $token" "http://127.0.0.1:8081/operator/v1/accounts/ACCOUNT_ID/setup-key"
```

- `POST /operator/v1/accounts` with an `email`, and optional `limits`, creates an account. Limits are `storage_bytes`, `devices`, `shared_spaces`, `space_members`, `spaces`, `upload_bytes`, `integrations_per_space` and `tasks_per_space`, each unlimited unless set.
- Creating an account, or `POST …/setup-key`, returns a single-use `setup_link`. Send it to the person: the same link sets a first password or resets a forgotten one. With [email](/docs/self-hosting/server-settings) on, the server sends it for you.
- `PATCH …/accounts/ACCOUNT_ID` changes limits, and `…/suspend`, `…/resume` and `…/close` suspend, resume and close an account. A closed account is read-only, then deleted with its data after the given number of days unless it is resumed.

## Published images

The stack only runs published images, named by `MISTY_API_IMAGE` and `MISTY_TOOLS_IMAGE` in `[server]` ([Server settings](/docs/self-hosting/server-settings)).

- Each push to `main` publishes `ghcr.io/misty-org/misty-server-api` and `ghcr.io/misty-org/misty-server-tools`, tagged with the full commit SHA.
- Each `v*` tag of the repository publishes them under its name, such as `v1.2.3`. Tags never move, and there is no `latest`.

Set both to the same tag, and run the `compose.yml` of that commit. Published images report their own commit in `/health`.

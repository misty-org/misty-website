---
title: Updates and backups
order: 7
updated: 2026-12-21
---

# Updates and backups

Keep your server up to date, check its backups, and restore one when you need to.

## Update your server

Point the stack at a newer commit's images and start it again. Database migrations run on every start.

1. Pick the commit: the newest on `main`, or a release tag such as `v1.2.3`.
2. Set `MISTY_API_IMAGE` and `MISTY_TOOLS_IMAGE` to that commit's images, where you set them during
   [setup](/docs/self-hosting/set-up-a-server).
3. Check out the same commit for its `compose.yml`, then pull and start:

```bash
cd misty-server
git fetch && git checkout <commit>
docker compose pull
docker compose up -d
```

The server reports the commit it runs at `/health`.

Update the Misty app on each computer too. A much older app may not work with a newer server. To turn away apps older than a version, raise `MISTY_MIN_APP_VERSION` ([Server settings](/docs/self-hosting/server-settings)).

## Backups

The server backs up its database every night at 03:00 UTC, with nothing to set up. A failed backup is tried again an hour later, and a missed one shows as an alert in the owner's app.

- Each backup is encrypted with the server's backup key, using [age](https://age-encryption.org).
- Backups go to the `misty-db-backups` bucket in R2. Nothing can delete them for 30 days, and they're removed after 31.
- The files in Spaces live in the separate `misty-space-drive` bucket and aren't part of the database backup.

```bash
docker compose exec backups misty-setup backup --now   # back up now
docker compose exec backups misty-setup backups        # list backups
docker compose run --rm setup backup-key               # print the backup key
```

> [!WARNING]
> Keep a copy of the backup key off the server, with your copy of the secrets. Without the key, no backup can be read.

## Restore a backup

Restore the newest backup, or a name from the list in place of `latest`:

```bash
docker compose stop api
docker compose exec backups misty-setup restore latest
docker compose up -d
```

The restore replaces what's in the database. Practise it on a spare server, so you know it works before you need it.

## Stop or remove your server

- `docker compose down` stops the server. Data and secrets are kept.
- `docker compose down --volumes` deletes the database and the secrets. This can't be undone.
- The tunnel, DNS records and R2 buckets stay in your Cloudflare account until you delete them there.

## Change the server's code

Misty is licensed under the [GNU AGPL-3.0-or-later](https://mistysys.com/license). Running it unchanged, or changing it only for yourself, needs nothing extra.

If you change the server and let other people use it:

- Offer those people the source code of your version, under the same license. A link on your sign-in page works.
- Give your version its own name and logo. You can say it's based on Misty.
- Keep the author attribution in the About screen.

Every service in the stack is required. Removing one, such as Cloudflare, means changing the code, and that version is yours to maintain.

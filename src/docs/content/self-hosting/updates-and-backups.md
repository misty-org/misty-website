---
title: Updates and backups
order: 7
updated: 2026-12-02
---

# Updates and backups

Keep your server up to date, check its backups, and restore one when you need to.

## Update your server

Point the stack at a newer commit's images and start it again. Database migrations run on every start.

1. Pick the commit: the newest on `main`, or a release tag such as `v1.2.3`. Each has published images, `ghcr.io/misty-org/misty-server-api:<commit>` and `ghcr.io/misty-org/misty-server-tools:<commit>`.
2. Set `MISTY_API_IMAGE` and `MISTY_TOOLS_IMAGE` in `[server]` to them.
3. Check out the same commit for its `compose.yml`, then pull and start:

```bash
cd misty-server
git fetch && git checkout <commit>
misty_env
docker compose pull
docker compose up -d
```

`misty_env` loads your settings into the shell ([Set up a server](/docs/self-hosting/set-up-a-server)). Published images report their own commit in `/health`.

Update the Misty app on each computer too. A much older app may not work with a newer server. To turn away apps older than a version, raise `MISTY_MIN_APP_VERSION` ([Server settings](/docs/self-hosting/server-settings)).

## Move an older server to the new settings

An older server kept its settings in `misty.env` and turned calls and a relay on with Compose profiles. The new version reads what Misty decides from `misty.conf`'s `[server]` and each provider's values from its own file, always runs calls, has no relay, and stops with a message naming anything missing. Before you update:

1. **Write the `[server]` section and the provider files.** Move `MISTY_URL`, and `MISTY_OWNER_EMAIL` if you set it, from `misty.env` into a `[server]` section of `~/.misty/misty.conf`, add the other values [Server settings](/docs/self-hosting/server-settings) lists there (the images), and write `database.env` (`DB_NAME=misty`, `DB_USER=misty_app`, `DB_MIGRATION_USER=misty`) and `livekit.env` (the three ports) in your settings folder. Keep `GOOGLE_CLIENT_ID` in `oauth.env`. If you used `MISTY_ALLOWED_EMAILS`, `MISTY_OPEN_SIGNUP` or `MISTY_SIGNUP_LIMITS`, they're gone: anyone who can reach the server can sign up, and accounts start with no limits.
2. **Tidy the secrets folder.** Delete `misty.env`. Remove `CLOUDFLARE_ZONE_ID` and `CLOUDFLARE_ACCOUNT_ID` from `cloudflare.env`. If you send email, set `MISTY_EMAIL=on` and move `MAILJET_FROM_EMAIL`'s address into `MISTY_EMAIL_FROM` in `mailjet.env`, and delete `MAILJET_FROM_NAME`. If you don't, delete `mailjet.env` and set `MISTY_EMAIL=off`. Drop `MISTY_TUNNEL_EXTRA_INGRESS` from wherever you set it.
3. **Open the ports.** Open TCP `7881` and UDP `3478` and `7882` for calls in your provider's firewall ([Calls](/docs/self-hosting/calls)), and close TCP `443` and UDP `7842` if you opened them for the relay.
4. **Update.** Add the `misty_env` function to your profile, then pull and start the stack as above, without `--profile` or `--build`. You can delete the old `relay.MISTY_URL` DNS records and the relay's certificate volume.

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
- The tunnel, DNS records and R2 buckets stay in your Cloudflare account until you delete them there. A server set up before live co-editing moved into the API may also have left a Worker named `misty-<host>-collab`, which you can delete.

## Change the server's code

Misty is licensed under the [GNU AGPL-3.0-or-later](https://mistysys.com/license). Running it unchanged, or changing it only for yourself, needs nothing extra.

If you change the server and let other people use it:

- Offer those people the source code of your version, under the same license. A link on your sign-in page works.
- Give your version its own name and logo. You can say it's based on Misty.
- Keep the author attribution in the About screen.

Every service in the stack is required. Removing one, such as Cloudflare, means changing the code, and that version is yours to maintain.

---
title: oauth.env
order: 5
updated: 2026-12-21
---

# oauth.env

Let people sign in to your server with their Google account, by giving it an OAuth client from your own Google Cloud project.

Google only confirms who someone is. The server keeps an ordinary Misty account for them and stores none of their Google tokens. An account made with a password is never joined to a Google sign-in because the email matches: that person keeps signing in with their password. The server's owner always signs in with Google ([Server settings](/docs/self-hosting/server-settings)).

## The account you need

A Google Cloud project with an OAuth client. It's free.

## Values

| Variable | What it is |
| --- | --- |
| `GOOGLE_CLIENT_ID` | Your OAuth client's ID. Required. |
| `GOOGLE_CLIENT_SECRET` | Your OAuth client's secret. It stays on the server. Required. |

## The redirect URI

Add this as an authorized redirect URI on the OAuth client:

```text
https://MISTY_URL/v1/auth/google/callback
```

For `MISTY_URL=misty.example.com` it's `https://misty.example.com/v1/auth/google/callback`. A missing `/v1` or a trailing slash makes Google refuse the sign-in.

## Get the values

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and create a project for your server.
2. Open **Google Auth Platform › Branding**. Give the app a name, a support email and your domain as an authorized domain.
3. Under **Audience**, choose **External**. While the app is in testing, only the test users you add can sign in. Publish it to let anyone sign in.
4. Under **Data Access**, add the `openid`, `email` and `profile` scopes.
5. Under **Clients**, create a client of type **Web application** and add your redirect URI under **Authorized redirect URIs**.
6. Copy the client ID and the secret into `oauth.env` in your settings folder.

```bash
# <MISTY_ROOT>/.env/server/oauth.env
GOOGLE_CLIENT_ID=<your client ID>.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=<your client secret>
```

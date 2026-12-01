---
title: Calls and relay
order: 6
updated: 2026-12-01
---

# Calls and relay

Turn on voice and video calls, and the relay that lets a person's computers reach each other when they can't connect directly. Both are off until you turn them on.

## Calls

Calls in direct messages and a Space's voice channels run through LiveKit on your server. They are end-to-end encrypted between people's computers with keys the server never sees, so neither the server nor LiveKit can hear or see them, and nothing of a call is kept.

- A call holds at most 8 people.
- A call left with one person in it ends after 5 minutes.
- The app offers calls once the server reports they are on.

### Turn calls on

1. Add `MISTY_CALLS=1` to `misty.env` in your settings folder.
2. Open these ports on the server to the internet: UDP `3478` and `7882`, and TCP `7881`. Sound and video go straight to the server, not through Cloudflare.
3. Start the stack with the `calls` profile:

   ```bash
   docker compose --profile calls up -d
   ```

Keep `--profile calls` on every later `up`, or LiveKit stops while the app still offers calls.

### How it fits together

- Call signalling reaches LiveKit through the API at `https://MISTY_HOSTNAME/v1/calls`, so calls need no hostname or certificate of their own. LiveKit's own port, 7880, listens only on the server's loopback.
- LiveKit finds the server's public address itself, and offers TURN over UDP `3478` for people behind strict networks.
- Setup derives LiveKit's secret from the root secret. You set no LiveKit keys.

## Relay for a person's computers

A person's computers signed in to the same account reach each other's files peer to peer. When two of them can't connect directly, they go through a relay. Misty only uses your server's own relay, never a public one.

The relay is n0's `iroh-relay`. It carries only end-to-end encrypted traffic between the computers, so it can't read what they send, and it lets in only computers signed in to an account on your server. Computers that reach each other directly skip it.

### Turn the relay on

1. Add `MISTY_RELAY=1` to `misty.env` in your settings folder.
2. Start the stack with the `relay` profile, and `calls` too if calls are on:

   ```bash
   docker compose --profile relay --profile calls up -d
   ```

The API forwards the relay from `https://MISTY_HOSTNAME/v1/relay/` behind its own TLS, so the relay opens no port and needs no hostname. Setup derives the token the relay uses to ask the API which computers may connect.

### Use a relay you run elsewhere

Set `IROH_RELAY_URL` in `misty.env` to its `https://` address, and leave `MISTY_RELAY` off. Without any relay, a person's computers connect only directly.

## Check it

```bash
docker compose ps
```

`livekit` and `iroh-relay` show as running when their profiles are on. A call that won't connect is usually a closed port: check UDP `3478` and `7882` and TCP `7881` in your firewall and your provider's.

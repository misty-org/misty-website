---
title: Calls
order: 6
updated: 2026-12-02
---

# Calls

How voice and video calls reach your server, and the ports they need. Calls always run: there is nothing to turn on.

## How calls work

Calls in direct messages and a Space's voice channels run through LiveKit on your server. They are end-to-end encrypted between people's computers with keys the server never sees, so neither the server nor LiveKit can hear or see them, and nothing of a call is kept.

- A call holds at most 8 people.
- A call left with one person in it ends after 5 minutes.
- Call signalling reaches LiveKit through the API at `https://MISTY_URL/v1/calls`, so calls need no hostname or certificate of their own. LiveKit's own port, 7880, listens only on the server's loopback.
- Sound and video go straight to the server, not through Cloudflare, on TCP `7881` and UDP `7882`. LiveKit finds the server's public address itself, and offers TURN over UDP `3478` for people behind strict networks.
- Setup derives LiveKit's secret from the root secret. You set no LiveKit keys.

## Open the ports

Open these in your provider's firewall, beside SSH. They are `livekit.env`'s `MISTY_LIVEKIT_TCP_PORT`, `MISTY_LIVEKIT_TURN_UDP_PORT` and `MISTY_LIVEKIT_UDP_PORT` ([Server settings](/docs/self-hosting/server-settings)).

| Port | Protocol | For |
| --- | --- | --- |
| `7881` | TCP | Calls |
| `3478` | UDP | Calls (TURN) |
| `7882` | UDP | Calls |

> [!WARNING]
> Ports Docker publishes bypass `ufw` and other firewalls on the server itself, so closing them there does nothing. Use the firewall your provider offers in front of the server.

## Check it

```bash
docker compose ps
```

`livekit` shows as running. A call that won't connect usually means a closed port: check the ones above in your provider's firewall.

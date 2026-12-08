---
title: Connectors and engines
order: 3
---

# Connectors and engines

Beside the apps, the registry lists connectors (MCP servers) and engines.

## Connectors

Connectors are the MCP servers that let an agent reach an app such as Gmail, Slack or Notion. A person adds one to an agent from the agent's **Activity** in Misty, picking from the registry's list; nobody browses a catalog of them.

Only big names are listed, by hand, in `mcps/<id>.json`. A server earns a place by being one a person would look for: roughly a repository with a thousand stars, or a hosted service of a known maker. Anyone can ask for one.

- `npm run add:mcp -- <registry name>` writes a server's file from the official MCP registry (`registry.modelcontextprotocol.io`) for review. A hosted address is kept only if it signs in the way Misty offers, found by asking it as Misty's own sign-in would. A package is pinned at the version listed.
- `npm run add:mcp -- --stars 1000` proposes every server whose repository has that many stars.

The MCP registry itself holds some 70,000 servers, mostly the same services listed again and again, so it is a place to look things up and is never mirrored.

## Engines

`engines/<id>.json` says how Misty installs an engine's CLI and where it comes from, and nothing else. A person sets engines up in **Settings › Agents**, never in Explore. An engine's models, modes, skills and plugins stay the engine's own: the registry lists none of them.

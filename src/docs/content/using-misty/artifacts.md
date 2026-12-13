---
title: Artifacts
order: 5
updated: 2026-12-11
---

# Artifacts

Share files with everyone in a project, keep every version, and work on them together in apps.

## Outputs and artifacts

What an agent makes and what a project shares are two different things:

- **Outputs** are what an agent makes for you: documents, pictures, video, audio, designs, data, reports, a script you asked for. The agent puts them in its thread's outputs, which travel with the thread. They show under **Outputs** in the thread's **Activity** and never become artifacts by themselves.
- **Artifacts** are the project's shared files. Every member of the project sees them, each with all its versions.

An output becomes an artifact only when someone means it to:

- You choose **Add to artifacts** in an output's ⋯ menu, or upload a file on the project's **Artifacts** page.
- The agent adds it when you ask, or when its memory in the channel says to. See [Agents and engines](/docs/using-misty/agents-and-engines#memory-and-recall).

An output you added remembers its artifact: adding it again makes a new version, not a copy. Removing an output never touches an artifact.

## Find an artifact

Open a project and select **Artifacts** in its rail.

- **Search artifacts** matches their names.
- The filter narrows them to **Every agent** or one agent.
- The sort orders them by **Last updated**, **Name** or **Size**.
- Switch between the grid and the list with the buttons in the bar.

Each artifact shows its kind, who made it, its size, how many versions it has and when it last changed. A task shows the artifacts its agent's thread added, and Search finds artifacts by name.

## Open, download and rename

Select an artifact to open its details beside the list: a preview, its facts, and its **Versions**. From its **⋯** menu or the details you can **Download** or **Rename** it.

To add an artifact to a message, choose **Add from artifacts** in the composer.

## Versions

Under **Versions**, each row shows when it was saved, who saved it and its size. The one in use is marked **Current**.

- **See an older version**: open its **⋯** menu and choose **Open**, or **Download** it.
- **Go back to it**: choose **Restore**. That version becomes current again, and the others stay.
- **Save your own version**: select **Save a new version** in the details and pick the file.
- **Delete one version**: choose **Delete** in its **⋯** menu. The current version can't be deleted; restore another one first.
- **Clear history**: deletes every version but the current one.

Deleting a version, clearing history or deleting an artifact asks first, and can't be undone. Agents never delete artifacts: only the person who made one, or someone whose role can **Manage artifacts**, can.

## Storage

Every version counts toward the Space's storage limit, at its full size. When the Space is full, saving stops with "This Space is out of storage". Delete artifacts you don't need, or clear their history, to make room. A Space with no limit set has no cap.

## How agents use artifacts

Agents read any artifact in their project, and can bring one into their outputs to work on it, so their next upload is a new version of it.

An agent never overwrites someone else's newer version. If an artifact has changed since the agent took it (someone edited it in an app, or another thread added a version), the agent's upload is refused and it takes in the newer version first.

Some files never upload: secrets (`.env` files, keys, credentials), installed dependencies, build output and system files. The upload says which and why.

If you rewind a thread, any artifact it added points back at the version from before.

## Work on an artifact together in an app

Apps open a project's artifacts. Pick an artifact from an app to open it there. While it's open, everyone in it, people and agents, edits the same document live, and the app saves it back as a new version.

An agent working on a document that's open in an app changes it through the app, where its edits show beside everyone else's as they happen.

## Privacy

Every version is kept in the Space's server's file store and counts toward the Space's storage. Only the project's members can open it: the server checks membership on every download. Artifacts aren't end-to-end encrypted, so whoever runs the server can read them. On Misty Cloud, that's Misty.

---
title: Artifacts
order: 5
updated: 2026-12-01
---

# Artifacts

Find, open and restore what a Space's agents make, with every version kept.

## What artifacts are

Artifacts are what agents make: images, video, audio, documents, data and reports. Code isn't an artifact; it lives in a project's repository (see [Projects](/docs/using-misty/projects)).

Each Space keeps its artifacts on its server, on the server's own disk or in an S3-compatible bucket. Every save is a new version, as Google Drive keeps them, and earlier versions stay until someone deletes them.

## Find an artifact

Open **Artifacts** in the sidebar while a Space is open.

- **Search artifacts** matches their names.
- The filter narrows them to **Every agent** or one agent, and **Every project** or one project.
- The sort orders them by **Last updated**, **Name** or **Size**.
- Switch between the grid and the list with the buttons in the bar.

Each artifact shows its kind, who made it, its size, how many versions it has, its project and when it last changed.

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

Deleting a version, clearing history or deleting an artifact asks first, and can't be undone. Only the person who made the artifact, or someone whose role can **Manage artifacts**, can delete.

## Storage

Every version counts toward the Space's storage limit, at its full size. When the Space is full, saving stops with "This Space is out of storage". Delete artifacts you don't need, or clear their history, to make room. A Space with no limit set has no cap.

## How agents save artifacts

An agent saves only its own work. Saving a file from its thread makes a new artifact, and saving the same file again from that thread makes a new version of it. Agents can read any artifact in their Space, so one agent can build on another's work.

Agents need nothing extra to save: the Space is where they already work. The artifact's **Made by** shows which agent saved it, and the **Agent** filter lists an agent's work.

## Artifacts in apps

[Apps](/docs/using-misty/explore-and-apps) open and save a Space's artifacts too. From an app, pick an artifact to open in it. Each save from the app is a new version, and the newest save wins: nothing is merged.

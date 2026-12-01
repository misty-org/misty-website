---
title: Files
order: 6
updated: 2026-12-01
---

# Files

Browse and search every place your files live, from this computer's folders to cloud storage and your other computers, and keep them safe with versions, copies and backups.

## Places

Open **Files** in the sidebar. Its sidebar lists your places:

- **Devices**: this computer's drives, plus any mounted drive or network share (SMB, NFS, AFP, WebDAV or SSHFS). Select **Eject** to unmount one.
- **Locations**: folders you added.
- **Cloud**: cloud storage and servers you added.
- **Computers**: places your other computers share with this one.

Misty indexes each place on this computer, so you can still search a place while it's away, such as a drive that's unplugged.

## Add a place

Select **Add location** beside **Locations**, then choose a kind:

- **This computer**: enter a **Folder or network share** by its full path.
- **Cloud or NAS**: pick the **Storage**: **S3 or S3-compatible**, **Google Cloud Storage**, **Azure Blob Storage**, **WebDAV (a NAS or server)**, **SFTP (a NAS or server)**, **Google Drive**, **OneDrive** or **Dropbox**. Fill in its fields and select **Add**. For Google Drive, OneDrive and Dropbox, select **Sign in** and finish in your browser.
- **Another computer**: pick a place one of your other computers shares.

The first time you connect to an SFTP server, Misty shows its fingerprint and asks you to **Trust** it. Misty connects only to a server whose key this computer knows, and won't connect if that key changes.

Keys, passwords and sign-ins for cloud storage stay in your system's keychain. They're never synced and are sent only to that storage.

## Search by content

Turn on **Search what's inside** for a place, when you add it or from its right-click menu. Misty then reads what its documents and code say, so search finds files by their words. Folders you lend to agents are always searched this way.

In the search filter, **Search by** › **Meaning** finds files by what they mean once a search-by-meaning model is installed (see [Explore and apps](/docs/using-misty/explore-and-apps)). To make a video or recording searchable by what's said in it, right-click it and choose **Transcribe**.

## Versions

Before a file is replaced, by an agent, a sync or a copy, Misty keeps the earlier version. For any other place, turn on **Keep versions** in its right-click menu.

To bring one back, select the file and look under **Versions** in the inspector. Choose **Open a copy** or **Restore**.

Misty keeps every version from the last day, the newest of each hour for a week, and the newest of each day for 30 days. Set how much room they may take in **Settings** › **Files** › **Versions** › **Keep earlier versions up to** (10 GB unless you change it). The oldest go first.

## Copies and duplicates

From a place's right-click menu:

- **Check copies**: shows how many of its files are **Kept somewhere else too** and which are **Only here**.
- **Find duplicates everywhere**: lists files kept more than once across all your places, with **Move to Trash**.

To find duplicates in one folder, right-click it and choose **Find duplicates**.

## Keep one place copied into another

Right-click a place and choose **Keep a copy**. Pick the place it goes **Into** and a **Folder there**. Misty keeps the copy up to date one way and never deletes from the place the files came from. Select **Copy now** to copy at once, or **Stop keeping a copy** to end it.

## Albums and the map

Albums gather pictures and videos from any place under one name. Select **New album** under **Albums**, then right-click files and choose **Add to album**. Deleting an album leaves its pictures and videos where they are.

**Map**, under **Quick Access**, shows where your pictures and videos were taken, for places that record it. The map's tiles come from OpenFreeMap, which learns only the area shown.

## Export as archive

Right-click a folder and choose **Export as archive**. Misty writes it as one `.zip` with a list of its files' names, tags and times.

## Your other computers

Your computers signed in to the same account reach each other directly, through your own Misty server's relay when they must. Nothing is shared until you turn it on.

- **Share a place**: right-click it and choose **Show on my other computers**.
- **Let them change it**: also turn on **Let my other computers change this**. Otherwise they can only read it. Deletes from another computer go to this computer's Trash.
- **Send files**: right-click files and choose **Send to**, then a computer. They land in its Downloads folder.

## Back up Misty's own data

**Settings** › **Files** › **Backups** backs up your places, albums, versions and settings, never your files or sign-ins.

1. Under **Back up to**, select **Choose folder**.
2. Turn on **Back up every day**, or select **Back up** under **Back up now**.

Misty keeps the 7 newest backups. To restore one, select **Restore** and pick the backup. It's put back the next time Misty starts.

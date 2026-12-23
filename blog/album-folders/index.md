---
date: 2026-12-10
summary: 'The Album folders module keeps every album as a folder on disk, with real files made from hard links. It is for file managers, shared folders and other photo programs.'
cover: ../../assets/shots/albums@2x.webp
---

# The Archive: the albums as folders on disk

The Archive is EiN's family archive. It keeps photos, videos and recordings in **albums** under `/archive/albums`. An album is a node in EiN's tree, and the tree lives in PostgreSQL. A file manager on the machine cannot see the tree. The **Album folders** module keeps a second view of the albums: ordinary folders of real files on the disk. [The first post](../meet-ein/index.md) explains nodes, the VFS and modules. Earlier parts of this series cover the Archive's [files, albums, people and places](https://einhq.eu/blog/the-archive/), [what EiN derives from each file](https://einhq.eu/blog/what-ein-derives/) and [search and the Assistant](https://einhq.eu/blog/archive-search/). This part covers what is in the folders, how they follow the albums, and who can read them.

## What the disk holds without it

EiN stores a file's bytes under the file's node id, in the `files` folder of the data folder. The path ends in the id. The file is in one of many folders with two-character names:

```ts
// Last 2 chars are from ULID's random suffix, giving uniform distribution
const bucket = id.slice(-2);
return normalize(join(this.config.rootPath as string, bucket, id));
```

Every original is there. But the path does not say which album a file belongs to, or even what kind of file it is. Names and albums are in the database.

## Folders of hard links

When the module is installed, `files/albums` holds one folder for each album. The folders are laid out like the albums under `/archive/albums`. A folder of albums is also a folder there:

```text
~/ein/data/files/albums/
├── cornwall-1968/
│   └── beach.jpg
├── sailing-2025/
│   └── IMG_0660.HEIC
└── summers/
    └── cornwall-1975/
        └── garden.jpg
```

Each file in a folder is a **hard link** to the stored original. A hard link is a second name for the same file on disk, not a copy.

- The folders take almost no room. A thousand photos cost a thousand names.
- Each file has the bytes, the size and the dates of the original, because it is the original.
- A photo in two albums has one name in each folder, but it is still stored only once.

A folder has the same name as the album in the tree. That is the name in the album's address, not the title on its card. Each file also has the same name as in the album. A photo can be [added to an album as a link](../../docs/archive/albums.md), and in that album's folder it is a real file, like the others. When EiN stacks similar photos into one, the folder still holds all of them.

![The Albums page in the demo. Each album has a card with a cover, a title, the years and the number of pictures](../../assets/shots/albums.webp "The albums of the demo's invented family. On disk, each album would be a folder named after its address.")

## What is left out

The folders hold **originals and nothing else**.

- Faces, people, places, descriptions and comments are nodes and attributes in EiN's database. Thumbnails and video renditions are files on another tier.
- A hard link cannot cross from one filesystem to another. Some files do not have their bytes on the **disk tier**, beside the originals. Such a file is left out and counted.
- Staging can suggest albums. Such an album is not there until someone files it.
- **Hidden** pictures and albums are never on disk. When you hide something in EiN, every sign-in leaves it out, yours too. A sign-in shows hidden things only after you turn them on there with its password. A folder has no way to do that.

## How the folders follow the albums

The module consists of one command, `album-folders`, and a **service** that runs `album-folders watch`. It uses no pipeline, and it writes nothing back to EiN.

The service makes a **queue** node at `/var/queues/album-folders`. It binds the queue to the events that can change a folder:

```ts
export const ALBUM_FOLDERS_ROUTING_KEYS = [
  'system.vfs.album.created',
  'system.vfs.album.deleted',
  'system.vfs.album.moved',
  'system.vfs.album.child-attached',
  'system.vfs.album.child-detached',
  'system.vfs.directory.moved',
  'system.vfs.directory.child-detached',
  'system.vfs.file.created',
  'system.vfs.file.moved',
  'system.vfs.file.deleted',
];
```

An event only says **where to look again**. The service collects the albums that the events concern. It waits until two seconds pass without a change, and then it compares each folder with its album:

1. It asks the Archive's `members-album` which files the album holds. This keeps the rules for that in one place.
2. It finds where each file's bytes are on disk.
3. It compares by **inode**, the number that identifies a file on disk. A name that already points to the right file is left alone.
4. It makes the links that are missing and removes what no member wants. It makes a new link under a temporary name and then renames it into place, so a reader sees either the old file or the new one.

Try it on a small archive:

<figure class="demo" id="folders"><p class="demo-fallback">There are two albums, and each one is a folder of hard links. When you add a photo to a second album, the same file gets a second name. When you move an album, its folder moves too. Making an album private changes nothing on disk. A hidden photo leaves the folders, and a deleted photo loses every name it had.</p></figure>

Events alone are not enough. While the service is stopped, it misses some of them. It also deliberately does not follow a change of one file's permissions, because every processing step updates files too. So the service compares **everything** when it starts, and again **every hour**. At the latest, a hidden photo leaves the folders then.

A full comparison removes files, so it has two guards. First, the module only uses a folder that is empty or that it has marked as its own. Second, it stops when it would remove more than half the files because their albums are gone. An archive that is not yet in place looks like that.

In EiN's terminal, the administrator can run a comparison by hand with `sync`. With `--dry-run`, the command only counts:

```console
$ album-folders sync --dry-run
5 albums: 1 linked, 2 removed, 4 in place (dry run)
```

## Who can read the folders

**Albums' permissions do not carry over.** A folder on disk knows nothing about EiN's users. Anyone who can read the folders sees every album in them, including a **private** one. In EiN, only the owner of a private album and the administrator see it. To keep something out of the folders, hide it.

The folders are **read-only**, mode `0555`, so a file manager cannot add, rename or remove anything in them. The files in them are different:

> [!WARNING]
> A file in a folder is the original. If a program saves an edit into it, the picture in EiN changes, and EiN does not know about it. Give every person and every program read-only access to the folders.

Uploaded photos, videos and recordings are **frozen**, and a frozen file is read-only on disk. But not every file in an archive is frozen, so do not rely on this.

The data folder belongs to one user on the machine and is closed to all others. A shared folder is one way to let the rest of the household in. This Samba share reads the files as the owner and writes nothing:

```ini
[albums]
path = /home/helen/ein/data/files/albums
read only = yes
force user = helen
```

A file manager, a media player or a television can then browse the albums, if it can open such a share. For a program on the machine itself, a bind mount that is remounted read-only does the same. [The documentation](../../docs/album-folders/index.md#share-them-read-only) has the commands.

## Backups

EiN's own [backup](../../docs/admin/data.md#back-up-ein) leaves `files/albums` out. The backup already holds the originals, and the module makes the folders again after a restore. When a tool such as `rsync -a` copies the data folder, it writes each hard link as a separate file. Every picture in an album would then be stored twice, so exclude `/files/albums`.

When a picture is deleted for good, it leaves every folder it was in. Its space is not freed until then.

## Folders or SFTP

The folders are not the only way to get in from outside. EiN has its own SSH server, and [SFTP](../../docs/shell/ssh-sftp.md) shows the whole tree, including the albums.

|                             | Album folders                         | SFTP                                              |
| --------------------------- | ------------------------------------- | ------------------------------------------------- |
| Reached through             | the machine's disk, or a share        | EiN's SSH server                                  |
| Who sees what               | everyone with read access sees it all | each person signs in, and EiN's permissions apply |
| Writing                     | none                                  | what your permissions allow                       |
| A photo added to an album   | a real file                           | a symbolic link to where the photo is             |
| What EiN knows of a picture | not there                             | in a hidden folder beside it, `beach.jpg_`        |
| While EiN is stopped        | still there                           | not available                                     |

Use the folders for a program that only reads files and should see all the albums. Use SFTP to copy files in, or when each person should see only what they are allowed to see.

## Installing it

The module needs the Archive. Install it from **Settings → Modules**, or in EiN's terminal:

```bash
mod install album-folders
```

The service starts and makes the folders. `album-folders status` says where the folders are and what the last full comparison found. Two settings choose the location of the folders and how often everything is compared. The location must stay on the same filesystem as `files`.

[The documentation](../../docs/album-folders/index.md) covers the module from the user's side, and the source is on [GitHub](https://github.com/einhq/module-album-folders).

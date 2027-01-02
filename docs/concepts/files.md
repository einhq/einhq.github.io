# Files and storage

This page explains how EiN keeps the content of files: what a file node records about its bytes,
where the bytes are kept on the machine, and what copying, moving and deleting do to them. It is for
anyone who wants to know where their photos are, and for the administrator who looks after the disk.

Files and their storage are core's. The examples use a photo in an album,
`/archive/albums/Christmas_2019`, a path that exists with the [Archive](../archive/index.md)
installed, and what the Archive makes from a file is marked as such.

## A file is a node with bytes

A photo, a video, a recording, a scanned letter and a text you write in the editor are all nodes of
type `file`. Like every node, a file has a name in its folder, an owner, a group, permissions and an
id. What sets it apart is that it holds bytes, and its attributes describe them:

| Attribute     | What it is                                                                                                                                                     |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | The file's name.                                                                                                                                               |
| `mimetype`    | What kind of file it is, such as `image/jpeg` or `video/mp4`. [Supported files](../archive/file-types.md#how-ein-tells-what-a-file-is) explains how EiN tells. |
| `size`        | The size of the content in bytes.                                                                                                                              |
| `sha256`      | The SHA-256 checksum of the content.                                                                                                                           |
| `writtenAt`   | When the content last changed.                                                                                                                                 |
| `description` | A description, when someone wrote one.                                                                                                                         |
| `sourceId`    | On a file EiN made from another one, such as a thumbnail, the id of the file it was made from.                                                                 |
| `frozen`      | When `true`, the content cannot be written, in EiN or on the disk. See [Frozen files](#frozen-files).                                                          |

A media file carries more once the Archive has read it, such as the time it was taken and its
orientation; [Nodes and node types](nodes.md) describes a node part by part.

The bytes are kept apart from the node and are found by the node's id, not by its name or path.
Renaming a file or moving it to another folder changes the tree and leaves the bytes where they are,
however large the file is.

To see a file's attributes, ask for the node in JSON and pick them out:

```bash
# in EiN's terminal
JSON_OUTPUT=1 stat /archive/albums/Christmas_2019/20191225_155434.jpg | jq '.attrs | {name, mimetype, size, sha256, writtenAt}'
```

```json
{
  "name": "20191225_155434.jpg",
  "mimetype": "image/jpeg",
  "size": 4182311,
  "sha256": "9f2c41d07a6e3b58c1d4e2f09a7b36c5d18e4f20b9a63c7d5e1f08a2b4c69d3e",
  "writtenAt": "2025-12-27T18:04:11.402Z"
}
```

## What a file keeps beneath it

Any node can have children, and a file uses this to keep what EiN works out about it. With the
Archive, a photo holds:

| Child         | What it is                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------ |
| `metadata/`   | What was read from the file, such as its EXIF in `metadata/exif` and the text read from it |
| `thumbnails/` | The sizes the Web UI shows, and for a video or recording the versions a browser plays      |
| `regions/`    | The faces found on it and the boxes people drew                                            |
| `position`    | Where it was taken, when that is known                                                     |
| `comments/`   | The comments people wrote on it                                                            |

These are nodes like any other, and many of them are files with bytes of their own. The original's
bytes are never changed: when you turn a picture or correct its date, EiN changes what it keeps
beside the file, not the file. Deleting the file deletes everything beneath it.

Over SFTP these children are in a hidden folder named after the file with `_` added, as
[SSH and SFTP](../shell/ssh-sftp.md#what-the-tree-looks-like-over-sftp) describes.

## Where the bytes are kept

EiN keeps the bytes of files in three places, called tiers. Each file's bytes are on exactly one:

| Tier       | What goes there                                                                                                                                                                                                                                                                                                         | Where it is in a standard install                      |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `safe`     | Your originals: every file you upload or write, unless it belongs to another tier                                                                                                                                                                                                                                       | `files` in the data folder                             |
| `volatile` | What EiN makes from another file and can make again: with the Archive, thumbnails, playable videos and recordings, face crops. Also the modules' pages as built for the browser, and the output of detached jobs                                                                                                        | `files-volatile` in the data folder                    |
| `db`       | Small content that belongs with the database: what is in `/etc`, such as the settings, comments, SSH keys and `known_hosts`, password hashes, and with the Archive the events in a person's story, the text read from pictures and documents, where a face is as a video plays, and staging's record of what you sorted | Large objects in PostgreSQL, in the data folder's `db` |

EiN decides the tier when the file is made:

- A file that names the file it was made from in `sourceId` goes on `volatile`, unless it is frozen.
  A copy you make of one without the file it was made from goes on `safe`, since nothing makes it again.
- Content that belongs with the database is put on `db` by the command that writes it, and so is every
  file made in `/etc`, by EiN or by you. Keep large files out of that folder: the database is slow with
  them, and they make each backup of it larger.
- Everything else goes on `safe`, the tier whose files must not be lost.

A file stays on its tier while you edit, move and rename it. EiN moves one by itself only to `safe`,
when nothing would make it again:

- [`tier-repair`](../reference/commands-core.md#tier-repair), for one you copied or moved away from
  the file it was made from.
- Freezing a file that was made from another, or removing its `sourceId`. It is then kept with your
  originals, and stays there when you lift the mark.

To have a file on a tier of your choosing from the start, give it when you make the file:

```bash
# in EiN's terminal
mknode -t file /home/anna/notes/recipes.txt --as mimetype=text/plain --tier db
```

`--tier` takes `safe`, `volatile` or `db`, and the name `safe` had in EiN 0.3.23 and earlier, `disk`; see [mknode](../reference/commands-core.md#mknode).

Because the volatile tier holds only what EiN can make again, it can sit on a faster or cheaper disk
than your originals. The deployment sets the two places with `FILE_ROOT_PATH` and
`VOLATILE_FILE_ROOT_PATH`; when the second is not set, both tiers share the first.
[Environment variables](../reference/environment.md) lists both.

### Move files to another tier

An administrator moves files that exist already with
[`tier-move`](../reference/commands-core.md#tier-move). See first what it would do:

```bash
# in EiN's terminal
tier-move --to safe -n -r /home/anna/boats
tier-move --to safe -r /home/anna/boats
```

`-r` takes everything in and below a folder, and `-n` only says what would be moved. Each file keeps
its id, links, history, dates and content, and nothing that follows new files starts for it. The
bytes are copied, compared and only then removed from the tier they were on, so a file can be read
all the time. If EiN stops in the middle, the file is whole on one of the tiers, and EiN removes what
is left on the other when it starts again. You can also stop the command with Ctrl+C and run it again.

It names each file it leaves where it is:

- One that is being written, by EiN or by the media service, which has a file it makes until its request is done.
  Run the command again later.
- One whose bytes have other names on the disk, such as in an [album folder](../album-folders/index.md),
  or are kept elsewhere and only linked to. `--shared` moves those too; the other names then keep
  bytes of their own, which take room of their own.
- A comment, which is one only while it is in the database.

Before you move originals, know what each tier means for them:

- Keep on `volatile` only what can be made again: a [backup](../admin/data.md) may leave that tier out.
- After a move, take a new backup. A dump of the database from before it still says the files are
  where they were. After a restore of such a dump alone,
  [`restore-check --apply`](../admin/data.md#restore-the-database-alone) finds those moved between
  `safe` and `volatile`. Nothing finds those moved to `db` since: they are not in the dump.
- Keep large files off `db`. Every dump of the database holds them.

## On the machine's disk

In a standard install, the data folder is `~/ein/data` unless you chose another place at the
install. EiN sees its folders at fixed paths inside its container:

| Folder in the data folder | Path inside EiN   | What it holds                                                                                               |
| ------------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------- |
| `files`                   | `/files`          | the `safe` tier: your originals                                                                             |
| `files-volatile`          | `/files-volatile` | the `volatile` tier: thumbnails and other renditions; `setup.sh --volatile-dir` puts them in another folder |
| `old`                     | `/old`            | files kept from an older installation, which EiN reads but never writes; empty unless you put files there   |

The media service, which the Archive needs, mounts none of these folders: it reaches the files of each request through EiN,
which serves it those files alone, by names of their own, while the request runs. A tool there reads only the part of a file it
needs, so the files on the `safe` and `volatile` tiers are not copied before it starts. It may read your originals but never write them.
[Installing in detail](../admin/install.md#the-data-folder) has the whole layout, and
[The media service](../ems/index.md) how the two share it.

Inside `files` and `files-volatile`, each file's bytes are stored under its node id, in a folder named
after the id's last two characters:

```text
files/
├── 1C/
│   └── 01JFX7Q2M8K4T6V9B3N5R0WD1C
├── 7H/
│   ├── 01JFX7Q3A2P9S4D8F6G1J5K07H
│   └── 01JG2B8E5C7X1Z3V6N9M4Q2R7H
…
```

There are no file names, albums or folders here; they are in the database. To find where one file's
bytes are, ask `file-stat` for its path:

```bash
# in EiN's terminal
JSON_OUTPUT=1 file-stat /archive/albums/Christmas_2019/20191225_155434.jpg | jq -r .path
```

```text
/files/1C/01JFX7Q2M8K4T6V9B3N5R0WD1C
```

The path is the one inside EiN's container; on the machine it is the same file under the data
folder, here `~/ein/data/files/1C/01JFX7Q2M8K4T6V9B3N5R0WD1C`. A file on the `db` tier has no path.

> [!WARNING]
> Leave the folders in the data folder to EiN. A file changed there by hand no longer matches the
> size and checksum its node records, and a file deleted there leaves a node whose content is
> gone. Copy files in through the Web UI, SFTP or the terminal instead.

The data folder and the database belong together: the folders hold bytes named by ids, and only
the database knows which id is which photo, in which album, owned by whom. Neither is any use
without the other. [Your data](../admin/data.md) says what to back up and how to move EiN to another
machine.

## Size, checksum and when the content changed

EiN keeps a file's `size`, `sha256` and `writtenAt` up to date as the bytes are written, whichever
way they come in: an upload, SFTP, the editor or a shell redirect such as `>`. You never run anything
to bring them up to date.

| Attribute   | What depends on it                                                                                                                                                                                                                        |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `size`      | Listings, `du`, and a download's length                                                                                                                                                                                                   |
| `sha256`    | With the Archive, finding exact copies of a file ([Duplicates](../archive/duplicates.md)), noticing that a file arriving in staging is already in the archive, and telling the Archive that a file's content changed so it reads it again |
| `writtenAt` | The modification time SFTP reports, so a backup tool or `rsync` sees a photo as unchanged while EiN is still working out its faces and description                                                                                        |

`writtenAt` is when the bytes last changed. A node also has a modification time of its own, which
moves whenever any attribute changes; that is why SFTP reports `writtenAt` instead. A client that
sets the time, such as `put -p` in `sftp` or `rsync -t`, sets `writtenAt`.

While content is being written somewhere other than from the start in order, the checksum is
cleared, and EiN reads the finished file back once to measure it. A file whose writing stopped
part-way has no checksum rather than a wrong one.

Adding to the end of a file that already has content, such as `echo line >> notes.txt`, clears the
checksum and leaves it cleared: measuring it would read the whole file every time a line is added.
`size` and `writtenAt` still follow, and the next write that replaces the content, or `file-sync`,
gives the file a checksum again.

Three commands look at the bytes themselves rather than at what the node records:

| Command            | What it does                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `file-stat <path>` | The size, times, permissions and path of the bytes as they are stored. `-f` also measures the checksum and the type, which reads the whole file. |
| `file-sync <path>` | Measures the size, checksum and type of the bytes and writes them onto the node. For a file whose bytes changed without EiN seeing it.           |
| `mime <path>`      | The type the node records, the type its name suggests and the type its first bytes say.                                                          |

See [file-stat](../reference/commands-core.md#file-stat), [file-sync](../reference/commands-core.md#file-sync)
and [mime](../reference/commands-core.md#mime).

## How bytes come in and go out

Every way in writes through the same place, so each one records size, checksum and time, and checks
your permissions the same way.

| Way                                    | What happens to the bytes                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| An upload in the Web UI                | Sent in pieces, which resume where they stopped when the connection drops, and stored as a new file once the last one is in. An upload never replaces a file: when the name is taken, it is stored as `IMG_0001 (2).jpg`, then `IMG_0001 (3).jpg`, and so on. A picture, video or recording is [frozen](#frozen-files) once it has arrived. With the Archive, [Getting your photos in](../archive/importing.md) has the ways to upload. |
| Saving in the editor                   | Replaces the content of the file you opened. See [The editor](../shell/editor.md).                                                                                                                                                                                                                                                                                                                                                      |
| SFTP, `scp` and sshfs                  | Written as on any SFTP server, and frozen as an upload is. See [SSH and SFTP](../shell/ssh-sftp.md).                                                                                                                                                                                                                                                                                                                                    |
| A program over WebDAV                  | Written as on any WebDAV server, such as by a phone's backup app, and frozen as an upload is; a frozen file is not written over. See [WebDAV](../guide/webdav.md).                                                                                                                                                                                                                                                                      |
| A shell redirect, `cp`, `unzip`, `tar` | Written by the command, in EiN's terminal or over SSH. `unzip` and `tar` refuse an archive whose files would not leave a tenth of their size free, and follow no softlink below the folder they expand into.                                                                                                                                                                                                                            |
| **Download** in the Web UI             | The original's bytes, exactly as they were uploaded.                                                                                                                                                                                                                                                                                                                                                                                    |
| Downloading several files at once      | One zip of at most 5000 files, made while it downloads. The files are stored in it, not compressed, since photos and videos are compressed already.                                                                                                                                                                                                                                                                                     |

An upload is answered as stored only once the disk itself has the file, so a power cut right after does
not take it: you can delete your own copy then. That holds for the Web UI, the EiN app, WebDAV, the
Nextcloud apps, SFTP, `scp` and sshfs. When the disk does not take the file, the upload fails. In a folder
mounted from another machine over SFTP, that machine decides when its disk has it. What a command in the
shell writes is not waited for: the system puts it on the disk within about half a minute. `unzip`, `tar`,
`gzip` and `gunzip` do wait for the files they write themselves, not for what they send through a redirect, so
the archive can be removed once they have succeeded. On a spinning disk that takes up to a tenth of a second
for each file.

## Frozen files

A frozen file keeps the content it arrived with. EiN refuses to write it, and its bytes on the disk
are read-only as well, so a program on the machine that reaches them cannot change them either: a
photo editor saving into one of the [album folders](../album-folders/index.md), say. Everything
else about the file can still change: its name and folder, its attributes, what EiN keeps beneath
it, and it can be deleted.

What is frozen:

- **An upload** in the Web UI, with `POST` or `PUT` on `/file/…`, or over SFTP, `scp` and
  sshfs, whose type `/etc/frozen-uploads` lists. As EiN comes, that is every picture, video and
  recording except an SVG; text, documents, scripts and settings files stay writable. The file is
  frozen once the whole of it has arrived, so an upload that stopped part-way can be sent again.
- **A file taken out of an uploaded zip**, with `unzip --as-upload`, whose type
  `/etc/frozen-uploads` lists, as if it had been uploaded on its own. With the Archive, a zip or a
  Google Takeout export uploaded into staging is taken apart this way.
- **A copy of a frozen file**, made with `cp`.
- **A file marked by hand**, with `attrs -J frozen=true <file>`.

What EiN writes itself is not frozen by `/etc/frozen-uploads`: a file made in the terminal or with a
redirect, the files `unzip` takes out of a zip without `--as-upload`, and everything EiN makes from
a file, such as its thumbnails.

`/etc/frozen-uploads` lists one type per line. `image/*` stands for every type of picture, and a `!`
in front leaves a type out:

```text
# /etc/frozen-uploads, as EiN comes
image/*
video/*
audio/*
!image/svg+xml
```

The administrator may change it with [`edit`](../shell/editor.md); it applies to the next upload.
An empty file freezes no upload. [Configuration files](../reference/config-files.md#etcfrozen-uploads)
says more.

To change a frozen file, lift the mark first. Only someone who may change the file can:

```bash
# in EiN's terminal
attrs -d frozen /archive/albums/Christmas_2019/20191225_155434.jpg
```

That also goes for a version kept beneath a picture, such as its RAW file or a restored picture.

On the disk, a frozen file's bytes lose their write permissions, `0644` becoming `0444`, and
lifting the mark gives the owner's back. A file whose bytes are kept elsewhere, behind a link, such
as files kept from an older installation in `old`, is left as it is.

## Copying, moving, linking and deleting

What happens to the bytes depends on the command:

| What you do                                                                              | What happens to the bytes                                                                                   |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Rename or move a file, `mv`                                                              | Nothing. The node keeps its id, and its bytes stay where they are.                                          |
| Move a file into or out of a mount (see below)                                           | The file is copied to the other side and then removed, so it gets a new id and its bytes are written again. |
| Copy a file, `cp`                                                                        | A new node with a copy of the bytes. The copy takes as much space again, and has the same checksum.         |
| Make a hard link, `ln`                                                                   | The same node under a second name. There is one copy of the bytes.                                          |
| Make a softlink, `ln -s`, or, with the Archive, add a picture to an album from elsewhere | A link that points at the file by its path. It has no bytes of its own.                                     |
| Put a file in the trash                                                                  | The file moves into your trash with its bytes, and comes back whole when you restore it.                    |
| Delete a file, `rm`, or empty the trash                                                  | The node goes, with everything beneath it. Its bytes are removed once the last name the node has is gone.   |

What is in your trash keeps its room on the disk. It is removed for good once it has been there
longer than **Days in the trash**,
[`CFG_TRASH_RETENTION_DAYS`](../reference/settings.md#cfg_trash_retention_days), 30 days unless the
administrator changes it. `rm`, a file removed over SFTP and **Empty trash** do not wait; what they
delete is gone at once. [Links](links.md#deleting-the-trash-and-links) explains what deleting does to
the links to a file, and [Your profile, favourites and trash](../guide/profile.md#the-trash) shows the
trash in the Web UI.

## Mounts: parts of the tree kept elsewhere

Most of the tree is stored in PostgreSQL, with its files' bytes on the tiers above. A few parts of
it are kept elsewhere, each mounted at a path the way a disk is mounted on Linux. `mount` with no
arguments lists them, with `rw` or `r` for whether they can be written:

```bash
# in EiN's terminal
mount
```

The mounts every EiN makes at its start:

| Path               | Kind         | What it is                                                                      |
| ------------------ | ------------ | ------------------------------------------------------------------------------- |
| `/`                | `pg`         | The tree itself, in PostgreSQL, with the three tiers                            |
| `/usr/bin`         | `command`    | EiN's built-in commands, one node each                                          |
| `/usr/lib`         | `filesystem` | Core's own files, read-only                                                     |
| `/etc/files`       | `filesystem` | The scripts EiN runs at its start, read-only                                    |
| `/tmp`             | `memory`     | Scratch space, held in memory. It is empty again after every restart.           |
| `/tmp/dev-modules` | `filesystem` | Modules that come with the deployment itself, read-only                         |
| `/var/lib/modules` | `filesystem` | The modules installed with `mod install`, in the data folder's `modules` folder |
| `/usr/docs/guide`  | `filesystem` | This guide, as EiN was built with it, read-only                                 |

A `filesystem` mount shows a folder of the machine, and an `sftp` mount shows a folder of another
machine. Both are mirrors: their files are the other side's files, and nothing is stored about them
in EiN. A file in a mirror cannot have children, so EiN makes no thumbnails, reads no dates and
finds no faces in them, and changes in an `sftp` mount start no pipelines at all. With the Archive, to
bring files from a mount into the archive, copy them into staging.

A file you move into or out of a mount is copied, and the original goes only once the disk itself has the
copy, so a power cut on the way does not take both. When the disk does not take the copy, the move fails and
the original stays where it was. Many small files therefore take longer to move than to copy: on a hard disk
some 25 seconds for a thousand. In an `sftp` mount, the other machine decides when its disk has the copy.

When the other side is away, as when a disk was taken out, a folder was removed or a machine is turned
off, the mount is listed as an empty folder. Everything beside it shows as before, and opening the
mount gives the error.

Only the administrator mounts and unmounts. [Reaching other machines](../shell/remote.md#mount-a-folder-of-another-machine)
shows how to mount a folder of another machine and keep the mount across restarts, and
[The tree](tree.md) describes every standard path.

## See how much space is used

`df` shows how full the disk under each tier is, how fast it is filling and when it will be full,
and the size of the database:

```bash
# in EiN's terminal
df
```

```text
tier    safe       12% used  801 GB free  full in ~912d
tier    volatile   12% used  801 GB free  full in ~912d
database  3.4 GB
```

In a standard install the two folders are on one disk, so they show the same figures, and `full in` appears once EiN has measured the disk for a day, if it is filling. The **Storage** card on the **Status** shows the same;
see [Health and status](../admin/monitoring.md).

`du` adds up the sizes of the files under a path, including what each file keeps beneath it, such
as its thumbnails. It counts a file reached by two names once and does not follow softlinks, so a
picture added to an album from elsewhere is counted where it lives. It counts only what you may
read.

```bash
# in EiN's terminal
du -sh /archive/albums/Christmas_2019
```

```text
1.8 GB	/archive/albums/Christmas_2019
```

[Your data](../admin/data.md#see-what-takes-room) shows how to measure the data folder from the
machine itself, and [Delete things and free space](../admin/data.md#delete-things-and-free-space)
how to make room.

## When something goes differently

| What you see                                                                                                                                      | Why                                                                                                                                   | What to do                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| With the Archive, a picture's thumbnail is missing although the picture was read long ago                                                         | Its rendition was never finished, or its bytes on the `volatile` tier are gone.                                                       | EiN finds the ones that are gone once a week and makes them again: [`volatile-check`](../reference/commands-core.md#volatile-check) looks now. For one picture, run `regenerate --force` on it or its album. See [regenerate](../media/commands.md#regenerate). |
| A file's size or checksum is wrong                                                                                                                | The bytes changed without passing through EiN, or core 0.3.16 or older was stopped while it saved the file, so the node was not told. | Run `file-sync` on the file.                                                                                                                                                                                                                                    |
| `file is frozen and cannot be modified`, an upload refused with 403, or `Permission denied` over SFTP                                             | The file is marked `frozen`, so its content cannot be written.                                                                        | Leave its content as it is, or upload the new version under another name. Someone who may change the file can lift the mark with `attrs -d frozen <file>`; see [Frozen files](#frozen-files).                                                                   |
| `an update cannot change a file's storage tier, tier-move can`, or `storage tier is set once at creation and cannot be changed` from an older EiN | A command tried to change the tier of a file as if it were one of its properties.                                                     | Move the file with [`tier-move`](#move-files-to-another-tier).                                                                                                                                                                                                  |
| `a filesystem is mounted at /mnt/nas` when removing or moving a folder                                                                            | A mount stands on that folder or below it.                                                                                            | Unmount it first with `unmount`, or `unmount --save` to keep it from coming back at the next start.                                                                                                                                                             |
| `mount: permission denied, only admin is allowed to mount`                                                                                        | Only the administrator mounts.                                                                                                        | Ask the administrator.                                                                                                                                                                                                                                          |
| `df` says `no disk sample yet — is metrics-sampler running?`                                                                                      | The service that measures the disk has not taken a sample yet, or is not running.                                                     | It takes its first sample as it starts, so wait a minute. If it stays, see [Services and logs](../admin/services-logs.md).                                                                                                                                      |
| `unzip` or `tar` says `not enough space`                                                                                                          | The files in the archive would not leave a tenth of their size free.                                                                  | Free space on the disk, or expand the archive on a machine with room and copy the files in.                                                                                                                                                                     |

[Troubleshooting](../admin/troubleshooting.md) covers a disk that has filled up and other problems
of the whole installation.

## Related pages

- [Nodes and node types](nodes.md): what a node is, part by part.
- [Links](links.md): hard links, softlinks, and what deleting and the trash do.
- [Supported files](../archive/file-types.md): which files EiN works with and what it makes from them.
- [Installing in detail](../admin/install.md#the-data-folder): the data folder and the database's folder.
- [Your data: backup, moving and removing](../admin/data.md): what to back up, and why the files and the database go together.
- [Reaching other machines](../shell/remote.md): mounting a folder of another machine.
- [Environment variables](../reference/environment.md): `FILE_ROOT_PATH` and `VOLATILE_FILE_ROOT_PATH`.

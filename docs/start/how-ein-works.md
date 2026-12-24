# How EiN works

This page explains the few ideas EiN is built on: one tree of nodes, one set of commands that works
on it from every interface, pipelines that act on every change, and modules that decide what it is for.
Read it first, whether you are going to use EiN, run it or build on it. It also says how these
pages are divided: **Core** for what every EiN has, and a section under **Modules** for each module.

## Everything is a node

EiN keeps everything in one tree, the way a computer keeps files in folders. A photo is a node, and
so are the album that holds it, a person in the family tree, a place on the map, an account, the
system log, a queue of work waiting to be done, each of EiN's own commands and the file that holds
the system's settings. Each has a path from `/`, as a file does:

| What                                       | Path                                                 | Type       |
| ------------------------------------------ | ---------------------------------------------------- | ---------- |
| A photo                                    | `/archive/albums/Christmas_2019/20191225_155434.jpg` | `file`     |
| The album it is in                         | `/archive/albums/Christmas_2019`                     | `album`    |
| A person                                   | `/archive/people/Peggy_Wrenfield`                    | `person`   |
| A place she lived                          | `/archive/locations/Highbury`                        | `location` |
| An account                                 | `/etc/users/admin`                                   | `user`     |
| The group everyone who signs in belongs to | `/etc/groups/users`                                  | `group`    |
| The system's settings                      | `/etc/config`                                        | `file`     |
| The system log                             | `/var/logs/system`                                   | `log`      |
| The pipeline engine's queue                | `/var/queues/pipeline-engine`                        | `queue`    |
| A command                                  | `/usr/bin/ls`                                        | `command`  |

The photo, the album, the person and the place come with the [Archive](../archive/index.md) and are
there once it is installed; the rest is in every EiN.

A node has a type, a name in its folder, an owner, a group and permission bits, and the attributes
its type needs: a photo's name, size, checksum and the time it was taken; a person's names and
dates. Some types hold content as well: a file its bytes, a log its lines, a queue its messages.

Any node can have children, a file included. With the Archive, a photo keeps what EiN works out
about it beneath itself: its EXIF in `metadata/exif`, its thumbnails in `thumbnails/`, the faces found on it in
`regions/`. Delete the photo and they go with it.

![The Nodes page open on /archive/people/Peggy_Wrenfield: her cameras, children, events, homes and partners folders and a link to her cover picture, with her type, mode, owner, group and id in the panel beside](../../assets/shots/nodes.webp "A person is a node like any other. The Nodes page, in an administrator's sidebar, browses the whole tree.")

The type decides what a node is and how EiN treats it. Core has 20 types of its own, and modules add
theirs, such as the archive's `album`, `person` and `location`. [Nodes and node types](../concepts/nodes.md)
describes a node part by part, and [Node types](../reference/node-types.md) lists every type.

The top of the tree is divided by what each part is for. [The tree](../concepts/tree.md) has every
standard path.

| Folder         | What it holds                                                                                                                     |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `/archive`     | The content EiN is for: the labels folder `tags`, and with the Archive its albums, people, locations and cameras                  |
| `/home/<you>`  | Your own space: your settings, shell history, favourites and trash, and with the Archive the uploads waiting for you to sort them |
| `/etc`         | Accounts and groups, settings, and the services EiN runs                                                                          |
| `/var`         | What the system writes as it runs: logs, sessions, queues, pools and pipeline runs                                                |
| `/usr`         | Commands, modules and the built-in guide                                                                                          |
| `/dev`, `/tmp` | The devices EiN hears and switches, such as sensors, plugs and phones; event channels; and scratch space                          |

## Owners and permissions, as with files

Every node has an owner, a group and permission bits that say who may read it, change it, and go
into it or run it, written the way `chmod` writes them: `0750`, or `rwxr-x---`. A node may also give
access to more users or groups through an access list. A node belongs to whoever made it and
takes its group from the folder it is made in. The administrator bypasses every permission check.

Two things work differently from a computer's files:

- **What you may not read is not listed at all**: not in a folder, not in search, not in `ls`. Two people can see the same folder or album differently, and it
  can look emptier to you than to its owner.
- **You can share anonymous links**: A link can be created that opens it without an account. It works
  on any node from the **Nodes** explorer, and with the Archive installed its pages offer it on an
  album, a picture, a person, a location or a camera.

Someone who has not signed in is the guest. The guest can sign in or open a share link and nothing
more, unless an administrator turns on **Visitors may browse**, and the guest never changes
anything. [Access](../guide/access.md) shows the dialog, and [Permissions in depth](../admin/permissions.md)
has the exact rules.

## Links put one thing in many places

A **softlink** is a node that points at another node by its path; opening it opens what it points
at. EiN uses softlinks wherever one thing belongs in several places:

- being in a group is a link under `/etc/groups/<group>/users/`;
- your favourites are links in `/home/<you>/stars`;
- with the Archive, an album's cover is a link to one of its pictures, and a picture added to an
  album from somewhere else is a link to where it lives;
- with the Archive, a label is a folder under `/archive/tags/` holding a link to everything that
  carries it, and how two people are related is a pair of links, one on each person.

Moving or renaming a node re-points every softlink to it, so an album can change its name without
losing its cover or its labels. A **hard link** is the other kind: the same node under a second name
in another folder, as on Unix. [Links](../concepts/links.md) covers both, and what deleting and the
trash do to them.

## One set of commands

At the heart of EiN is a shell that speaks bash. Core brings more than 200 commands, and each module adds its own. All data access, from the web or over SSH, runs these
commands, except SFTP and WebDAV, which move files and nothing else:

| Interface     | How you get there                                                                          | What happens                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| The web UI    | A browser at `http://ein.local:8080`                                                       | Each page runs commands as you and shows what they answer                                           |
| The terminal  | The terminal button in the top bar, or <kbd>Alt</kbd>+<kbd>T</kbd>, once you are signed in | A shell of your own in each tab                                                                     |
| SSH           | `ssh -p 2222 helen@ein.local` from your own computer, with your EiN username and password  | The same shell, or one command at a time                                                            |
| SFTP          | `sftp -P 2222 helen@ein.local`, sshfs, or a file manager that speaks SFTP                  | Files and folders without a shell, with the same permissions                                        |
| WebDAV        | `https://ein.wrenfield.example/dav/` in a phone's backup app or a file manager             | Files and folders over the web, with the same permissions; see [WebDAV](../guide/webdav.md)         |
| The assistant | **Chat** in the sidebar, with the [assistant module](../assistant/index.md)                | It runs commands as tools, as you; a command that would change something waits for you to accept it |

![Four interfaces, the web UI, the terminal, an SSH login and the assistant, leading into one shell that runs commands as the signed-in person over the tree of nodes, and SFTP and WebDAV reaching the tree's files directly](../diagrams/interfaces.svg "Every interface upholds the same permission checks, and all but SFTP and WebDAV go through the same commands.")

The Web UI is no exception. Each page gets what it shows by running commands over one
connection to the server, as you, with `JSON_OUTPUT=1` so that they answer in JSON; renaming a
folder on the Nodes page runs `mv`. Only the bytes of files, uploaded or downloaded, take a way of
their own, through the same permission check. You can run the same commands yourself; these two
list the root:

```bash
# in EiN's terminal
ls /
JSON_OUTPUT=1 ls -l / | jq '.[].name'
```

Because every interface acts as the same person under the same check, the rules are the same everywhere.
What you cannot see in the browser you cannot see in the shell, over SFTP or WebDAV, or through the assistant
either, and a command only an administrator may run is refused to anyone else whichever interface they
use.

![The terminal panel filling the window: ls /archive, a find that counts the people, person-info printing Peggy Wrenfield's relations, homes and events, and cat drawing a photo from the Christmas_2019 album](../../assets/shots/terminal.webp "The terminal works on the tree the pages show: people, albums and photos are paths.")

[The terminal](../shell/terminal.md), [SSH and SFTP](../shell/ssh-sftp.md) and
[Chatting with the assistant](../assistant/chat.md) describe each interface, and
[Commands](../reference/commands.md) lists every command.

## Changes start pipelines

Every change to the tree, a node made, changed, moved or deleted, is announced as an event once it
is saved. **Pipelines** act on these events: a pipeline is a definition of the change it waits for
and the steps, each a command, that it then runs on the node that changed. A module brings its
pipelines with it. Core brings none, so without a module EiN keeps what you give it and works
nothing out.

With the [Archive](../archive/index.md) installed, uploading a photo sets off a chain:

1. The Media module notices the uploaded photo, video or recording and announces it.
2. `media-ingest` reads the file's metadata, such as the camera, its clocks and its GPS fix,
   through the media service.
3. Its result starts the rest, each a pipeline of its own: when and where it was taken, thumbnails
   and display sizes, video and audio the browser can play, the faces on it, a picture vector for
   searching by meaning, text read from the picture, a transcript of what is said in a video or
   recording, a fingerprint that finds copies, the address of its GPS position, and a link to the
   location that contains it.
4. What these write are changes too, and they start what depends on them, such as matching the
   faces to the people they show.

Work waits in queues and pools, which are nodes like everything else, so nothing is lost when EiN
restarts, and a node that changes ten times while it waits is worked on once. When the media service is busy or
down, its steps wait for it rather than fail. Work that fails anyway is tried again after an hour,
six hours and a day, and then marked as needing a person; a file that no decoder can open is not
tried again.

The **Status**, an administrator's page, sums all this up in one word: **Healthy**,
**Catching up**, **Stuck** or **Needs a person**. After a large upload it reads Catching up for a
while, which is expected. [Changes and pipelines](../concepts/pipelines.md) follows a change from
event to finished work, [Processing and pipelines](../admin/processing.md) is the administrator's
side, and [Health and status](../admin/monitoring.md) explains the four words.

## Modules decide what EiN is for

Core is the tree, the shell and its commands, the pipeline engine, accounts and sharing, devices,
and the frame of the Web UI. On its own, its sidebar holds **Home**, **Search**, **Devices**,
**Settings**, **Statistics** and **Documentation**, and for an administrator **Nodes** and
**Status**.
Everything else comes from modules.

A module is a folder with a manifest, `mod.json`, kept in a repository of its own. What it adds is
what its folders hold: commands, services that run in the background, pipelines, pages and sidebar
entries, settings, node types and its own documentation. It also joins core features by the names
of its commands: every command whose name starts with `search-` is asked when you search.

The published modules are in the einhq organisation on GitHub, each named `module-<name>`:

| Module                               | What it is for                                                                                                                                                                                           | What it needs                                                    |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [`archive`](../archive/index.md)     | The Archive: albums of photos, videos, recordings and documents, people and their family tree, locations, cameras, the trips of the devices that travel, and staging, where uploads wait to be sorted    | The `ems` module, installed along with it, and the media service |
| [`assistant`](../assistant/index.md) | The chat that answers questions about EiN by running its commands for you                                                                                                                                | A language model                                                 |
| [`ems`](../ems/index.md)             | EiN's side of the media service: the client the Archive calls it through, the media service's health and graphics card readings on the Status page, and the text vectors that search by meaning compares | The media service                                                |

An administrator installs, updates and removes modules on **Settings → Modules**, with
`mod install`, or with the installer's `--module` option. [Modules](../admin/modules.md) explains all
three.

These pages are divided the same way. The **Core** part of the sidebar holds for every EiN, with or
without modules; where a core page shows something a module adds, it says so and links to that
module's pages. Under **Modules**, each module has a section of its own that opens with its overview,
linked in the table above. Read a module's section once it is installed on your EiN, and leave it
aside otherwise.

## What runs beside EiN

EiN itself is one process: the Web UI, the shell, SSH and SFTP, the pipelines and the
modules' services all run in it. The installer sets it up on one machine with podman or Docker and
compose, each part in a container of its own: EiN, PostgreSQL and, if you choose them, the media
service and the language model.

![One machine running four containers on a private network: core with the Web UI, shell, SSH and SFTP, pipelines and modules; db, PostgreSQL; and the optional ems, the media service, and llm, the language model, sharing a graphics card. Only core's ports 8080 and 2222 reach the outside, and the data folder below holds the files](../diagrams/system.svg "Only EiN is reached from outside; the database, the media service and the language model answer EiN alone.")

| Container   | What it is                                                                                                                                                                                                                                                                                                                                             | When you need it                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `core`      | EiN itself, the only container with ports open to other machines                                                                                                                                                                                                                                                                                       | Always                                                                                     |
| `db`        | PostgreSQL 18 with TimescaleDB, pgvector and PostGIS. It holds every node, link and permission, the logs, the vectors that search by meaning compares, the shapes on the map and GPS tracks.                                                                                                                                                           | Always                                                                                     |
| `ems`       | The media service: every media tool and model, for thumbnails and video renditions, faces, voices, text in pictures, transcripts, search vectors and fingerprints. It keeps no data of its own and knows nothing of the tree: it reads the files EiN stores and answers EiN. It uses an NVIDIA graphics card when there is one, and the CPU otherwise. | With the Archive: the installer's `--ems`                                                  |
| `llm`       | The language model the assistant asks: Qwen3.5-4B in llama.cpp, on the graphics card or the CPU. A hosted provider with an OpenAI-compatible API can take its place.                                                                                                                                                                                   | With the assistant: the installer's `--llm`, unless you use a provider                     |
| `devices`   | The Devices module's sidecar: Mosquitto, the MQTT broker the house's sensors, plugs and buttons talk to, and EiN through them; a listener that finds devices on the network; and go2rtc, which keeps one connection to each camera.                                                                                                                    | With [Devices](../devices/index.md): the installer's `--devices`, unless you have a broker |
| `nominatim` | An address lookup server, OpenStreetMap's Nominatim, with the map of one region: it turns the coordinates of the pictures taken there into street addresses without asking the public server.                                                                                                                                                          | For a large Archive: the installer's `--nominatim`, or **Settings → Modules**              |

Only EiN is reachable from other machines: port 8080 for the Web UI and 2222 for SSH and
SFTP, and with `--devices` the broker's 1883 and the restreamer's 1984, for the devices on your network. The database, the media service, the language model and the address lookup server answer only EiN, on the network
compose makes for them.

Your files are on the machine's disk, in the data folder (`~/ein/data` unless you chose another):
the originals in `files`, the thumbnails and renditions EiN makes from them in `files-volatile`. The
database is in it too, in `db`; either of these two can be [on another disk](../admin/data.md#put-the-renditions-on-a-faster-disk). The two belong together, as
[Files and storage](../concepts/files.md) and [Your data](../admin/data.md) explain.

Without the media service, EiN still takes in, keeps and shares what you upload, but the files you add get
no metadata, thumbnails, faces or transcripts: that work waits until the media service answers.
Without a language model, everything except the chat works, though the search box then reads what
you type by its own rules alone, without picking out the people and places you name.
[The media service](../ems/index.md)
and [The language model](../assistant/language-model.md) say more about each.

## Where to read on

- [Install EiN](install.md) puts EiN on a machine of your own, and [First steps](first-steps.md)
  takes you from the first sign-in to a family using it.
- [Finding your way around](../guide/interface.md) is a tour of the Web UI.
- [The Archive](../archive/index.md), [The Assistant](../assistant/index.md) and
  [The media service](../ems/index.md) open each module's section, for the modules installed on
  your EiN.
- The Concepts pages take each idea above further: [Nodes and node types](../concepts/nodes.md),
  [The tree](../concepts/tree.md), [Links](../concepts/links.md),
  [Files and storage](../concepts/files.md) and [Changes and pipelines](../concepts/pipelines.md).
- [The terminal](../shell/terminal.md) is the place to start with the shell.
- [Writing a module](../develop/modules.md) is for building a module of your own.
- [Glossary](../reference/glossary.md) defines the words these pages use.

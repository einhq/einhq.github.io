---
date: 2026-12-01
summary: "A technical introduction to EiN's core: a Unix-like tree of typed nodes, a VFS over several stores, a bash shell behind every interface, and pipelines that react to every change."
cover: ../../assets/shots/nodes@2x.webp
---

# EiN's core: nodes, the VFS, the shell and pipelines

EiN is a self-hosted platform for a household. It is one process, written in TypeScript on Deno, with PostgreSQL beside it. It is **loosely modelled on a Unix system**. There is a single tree rooted at `/`, with users, groups and permission bits. There are mounts, `/etc`, `/var`, `/tmp` and `/dev`, and a bash shell over all of it. Unix says that everything is a file. EiN says that **everything is a node**, and a node's type decides what reading and writing it mean. **Modules** build on this core and decide what EiN is for. The family archive is the first of them. This post walks through the core, and its figures are live: type into them and click.

## Nodes and node types

Every node has a **path**, a **type**, an **owner**, a **group** and **mode bits**. It also has the attributes its type defines. Unlike a Unix file, **any node can have children**, a file included. With the Archive, a photo keeps its EXIF in `metadata/exif`, and its thumbnails and faces live beneath it too. They are deleted with it.

The core defines **24 node types**, and modules register their own, such as the Archive's `album`, `person` and `location`. The core's types fall into three groups:

- **Content:** `file`, `directory`, `softlink`, `position`, `track` and `embedding`.
- **Identity:** `user`, `group`, `session`, `tty` and `share-link`.
- **Live endpoints**, which are written and read rather than stored: `queue`, `log`, `router`, `stream`, `socket`, `pool`, `device`, `control` and `null`.

A node type is **not a class**. It is just a name and an attribute type:

```ts
/**
 * Queue nodes are persistent FIFO buffers connected to a stream.
 * Reads are destructive (entry removed from queue on read).
 */
export type QueueAttrs = NodeAttrs & QueueResourceOptions;
export const NODE_TYPE_QUEUE: NodeType = 'queue';
```

The behaviour lives in a **registry**, one per type. A registry holds the content of every node of its type: a file's bytes, a queue's entries or a log's lines. Every registry opens a node through the same **handle interface**, with `read`, `write`, `seek` and `close`. The handles also offer Web streams. This is why `cat`, `echo … >` and `tail -f` work on every type.

## The VFS: stores, mounts and path resolution

A **store** holds nodes and the parent–child edges between them. Nothing else. Mounts, path resolution, access control and events belong to the **VFS** above it. A VFS is one store plus its registries. There are five kinds of store:

| Store        | Holds                                                                    |
| ------------ | ------------------------------------------------------------------------ |
| `pg`         | The tree in PostgreSQL, one row per node, with registries in PostgreSQL  |
| `memory`     | Nodes in process memory, gone after a restart                            |
| `filesystem` | A mirror of a host directory, with directories, files and softlinks only |
| `sftp`       | A mirror of a directory on another machine, over SFTP                    |
| `command`    | The built-in commands, as read-only nodes of type `command`              |

At start, EiN mounts `pg` on `/`, `command` on `/usr/bin` and `memory` on `/tmp`. Further `filesystem` mounts hold the installed modules and the built-in guide. An administrator can add more, such as a NAS over SFTP. `/etc/fstab` keeps them across restarts.

```text
/                pg         rw
/etc/files       filesystem r
/tmp             memory     rw
/usr/bin         command    r
/usr/docs/guide  filesystem r
/usr/lib         filesystem r
/var/lib/modules filesystem rw
```

A path is **not matched against this table** by its longest prefix. Instead, it is **walked one segment at a time**. The VFS needs **x** on every directory it passes. When the next node is a mount point, it hands the rest of the path to the mounted VFS. That VFS may have mounts of its own. The `pg` store returns all of a path's ancestors in **one query**, and the checks then run level by level. Try a path:

<figure class="demo" id="mounts"><p class="demo-fallback">A path is walked a folder at a time. <code>/archive/albums/Summer_2019/IMG_0412.jpg</code> goes from the root to the pg VFS mounted on <code>/</code>, which checks x on <code>/archive</code>, <code>/archive/albums</code> and the album, and r on the photo. <code>/tmp/scratch.txt</code> is handed on at <code>/tmp</code> to the memory VFS.</p></figure>

The file registry keeps each file's bytes on one of three **tiers**:

- **`disk`** holds originals.
- **`volatile`** holds what was derived from another file, such as a thumbnail. It can live on cheaper or faster storage.
- **`db`** holds small content that belongs with the database, such as the settings file.

The tier is chosen when the file is created, and **it never changes**.

## Live node types: queue, log, router, stream, socket

The same `write` means something different for each type. It appends a line to a **log**. It adds an entry to a **queue**. It reaches every current reader of a **router** at once. Try them below. Write, open and close readers, and watch what is kept and what is lost.

<figure class="demo" id="types"><p class="demo-fallback">A queue keeps each entry until one reader takes it. A log keeps every line, and each reader gets them all. A router and a stream keep nothing: a write reaches whoever reads at that moment. A socket connects each client to its one listener. <code>/dev/null</code> takes everything and gives nothing.</p></figure>

The rest of the system is built from these types:

- The system log is a **log** under `/var/logs`.
- The pipeline engine reads its work from a **queue**. Readers compete for entries with `FOR UPDATE SKIP LOCKED`, and each entry is acknowledged.
- Pipeline jobs wait in **pools** until a worker with the right resources claims one under a lease.
- Events are published on **routers**.
- A camera's video is a **stream**, written by its driver.
- A module's service talks to its pages over a **socket**. A page opens it as a WebSocket at the socket's `/file/` address.

The same commands work on all of them:

```bash
tail -f /var/logs/system                 # follow the system log
cat /dev/front-door/main.ts > door.ts    # record a camera stream until stopped
ls -l /var/queues /var/pools             # queues and pools are nodes too
```

## Access control

Every VFS call carries an **identity**. Every path goes through **the same check**, in this order:

1. The administrator always passes.
2. A visitor who has not signed in never writes.
3. The **owner**, **group** and **other** bits are checked, as on Unix.
4. The **access list** is checked last. A grant to a share link ends when the link expires.

In a **sticky** directory, such as `/tmp`, write access to the directory is not enough to remove someone else's node. As on Unix, reaching a node needs **x on every directory above it**.

One rule goes further than Unix: **a node you may not read is never listed**. It is left out of directories, counts and search results. A private album in a shared folder simply does not exist for anyone else. Every interface ends in this one check. So the browser, the shell, SFTP and the assistant all see exactly the same tree.

## The shell: parser, executor and command lookup

The shell is a bash implementation in two parts, and both are open source. A [parser](https://github.com/einhq/bash-parser) turns source into an AST, and an [executor](https://github.com/einhq/bash-executor) runs it. Both are tested against **GNU bash 5.2's own test suite**. They cover pipes, quoting, every expansion, arrays, here-documents, process substitution, functions and job control. The figure below runs that same parser, bundled into this page:

<figure class="demo" id="parse"><p class="demo-fallback"><code>find /archive/people -type person | wc -l</code> parses into a Script holding one Pipeline of two Commands, <code>find</code> with three words after it and <code>wc</code> with one.</p></figure>

Command names resolve as in bash. The shell looks for an alias, a function and a builtin first. Then it tries the core's **more than 200 built-in commands**, written in TypeScript. Last comes `PATH`, which holds each module's `bin` directory. Module commands can be written in bash or TypeScript.

The stages of a pipeline **run concurrently**. They are connected by byte pipes with **backpressure**, which break as Unix pipes do. Each command runs **as the user who started it**, and that identity goes into every VFS call it makes.

## The Web UI: routes, navigation and pages

The Web UI is a React app, built with Mantine. It is **a shell client**. Each page opens one WebSocket to EiN, which gives it a non-interactive shell with `JSON_OUTPUT=1`. Pages get all their data by running commands and parsing the JSON. Renaming a folder on the Nodes page, for example, runs `mv`. So anything the UI can do can also be scripted, over SSH or in the terminal that <kbd>Alt</kbd>+<kbd>T</kbd> opens on any page.

A module extends the UI with exactly two things: **routes** and **navigation entries**. A route maps a path to a page, in `mod.json`. A path can have parameters:

```json
"ui": {
  "routes": {
    "/recipes": "ui/pages/recipes.tsx",
    "/recipes/:name": "ui/pages/recipe.tsx"
  }
}
```

A page is a React component. It reads and changes the tree **only through commands**, so everything a page shows has a command behind it:

```tsx
const { data, loading } = useCommand<Recipe[]>('recipe-list');
```

Navigation entries live in `ui/nav.json`. There are three kinds:

- A **sidebar** entry goes in one of the sidebar's sections, such as **Browse** or **System**.
- A **top bar** entry is a button, or a row in a menu such as **Create**.
- A **panel** is placed inside another page, at a named slot. Examples are a tab on the Status page or on a device's page.

A top bar entry opens its route as a **page**, a **dialog**, a **drawer** or **full screen**, or it runs a command. Entries can be limited to administrators, to signed-in users or to one group. Each person can move, rename and hide the entries in their own sidebar and top bar.

```json
{
  "sidebar": [
    { "id": "recipes.list", "section": "browse", "label": "Recipes", "icon": "tools-kitchen-2", "to": "/recipes" }
  ]
}
```

A module can also map a node type to a route. Nodes of that type then become links everywhere EiN shows them: in search results, in completions and in the node explorer.

EiN **bundles the module pages itself** when modules are set up. A module has no build step of its own, and nothing is fetched from the network. A page may only import what the UI lends it: React, Mantine, the router, and EiN's own components and hooks.

## Services

A **service** is a long-running job inside the EiN process. Each one is a bash script, `start.sh`, which EiN runs in a shell of its own as the administrator. A small `config.json` beside it sets its restart policy, its environment and the status line it shows. Services are registered under `/etc/services` and started when EiN starts. Their output is logged under `/var/logs/services/<name>/`.

The core brings its own services:

- **`http-server`** serves the Web UI and its WebSocket API.
- **`ssh-server`** serves the shell and SFTP over SSH.
- **`pipeline-engine`** matches events to pipelines and queues their steps.
- **Housekeeping loops** reap expired sessions, sweep `/tmp`, empty old trash and retry failed pipeline work.

Modules add two common kinds. A **bridge** turns changes in the tree into the facts that pipelines start on, such as the Archive's `archive-bridge` and the Media module's `media-bridge`. A **worker** claims jobs from a pool and runs them, such as `media-worker` and `models`.

A service that fails is restarted a second later. If it fails three times within a minute, it stays failed until someone starts it. Services are handled with commands, like everything else:

```bash
service-list --detail             # every service, with its status line
service-status pipeline-engine    # one service, and where its logs are
service-restart media-worker
```

Some functionality needs software that does not belong inside EiN's process, such as machine-learning models. That runs in **containers beside EiN**, and a module can ask for one. [Running EiN](#running-ein) below has the details.

## Events and pipelines

A change to the tree runs in **one transaction**. It takes its locks in a fixed order. It writes the store's rows and the content, plus an **audit record** of who made the change. Its events are held back and **delivered after the commit**, so only saved state is ever announced.

Each event is published on a routing key such as `system.vfs.file.created`. The pattern is `system.vfs.<type>.<event>`. A subscriber only hears about nodes it may read. Modules also publish domain events of their own on `/dev/events`, usually from a bridge.

A **pipeline** names the event it starts on, and a list of steps. Each step is a command, run on the node the event is about. It runs in a pool, on a worker with the resources the step requires. This is the Media module's first pipeline. Every other media pipeline depends on it:

```yaml
name: media-ingest
trigger:
  on: media.file.discovered
  skipIfExists: $NODE_PATH/metadata/exif
steps:
  exif-extract:
    command: exif-extract $NODE_PATH
    pool: media
    requires:
      cpu: 1
```

Follow one photo from `cp` to the pipelines it starts. Step through it, or choose a part:

<figure class="demo" id="change"><p class="demo-fallback"><code>cp</code> runs as you. The VFS walks the path and checks it. In one transaction the photo becomes a row in the pg store and bytes on the disk tier, with an audit record. After the commit its event goes out. The media-bridge service announces a photo without EXIF. The pipeline engine's queue holds that fact until the engine starts <code>media-ingest</code>. Its step waits in the media pool for the media-worker service. <code>exif-extract</code> then writes the photo's EXIF, which is a new change that starts the next pipelines.</p></figure>

Queues and pools are **nodes in PostgreSQL**, so a restart loses no work. A node that changes ten times while it waits is processed **once**. A failed step is retried later. After the last attempt, it is marked as needing a person.

## Modules

The core ships the pipeline engine but **no pipelines of its own**. Without modules, EiN stores what it is given and derives nothing.

A **module** is a directory with a manifest, `mod.json`, in its own repository. Its layout says what it adds:

- commands in `bin/`
- services in `services/`
- pipelines in `pipelines/`
- pages and navigation in `ui/`
- settings and node types in the manifest

**The core knows no module by name.** The official modules are built exactly like your own would be. [Writing a module](../../docs/develop/modules.md) walks through one, from its first file to publishing it. These are the official modules:

| Module                                             | What it does                                                                                       | Source                                                                |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| [Archive](../../docs/archive/index.md)             | Photos, videos, recordings and documents, with people and the family tree, places and cameras      | [module-archive](https://github.com/einhq/module-archive)             |
| [Assistant](../../docs/assistant/index.md)         | A chat that answers questions by running EiN's commands for you                                    | [module-assistant](https://github.com/einhq/module-assistant)         |
| [Media](../../docs/media/index.md)                 | Metadata, renditions, picture vectors, fingerprints, text and transcripts, for any module          | [module-media](https://github.com/einhq/module-media)                 |
| [EMS](../../docs/ems/index.md)                     | The client for the media service, which holds the models and media tools                           | [module-ems](https://github.com/einhq/module-ems)                     |
| [Album folders](../../docs/album-folders/index.md) | The Archive's albums as folders of real files on disk, for browsing outside EiN                    | [module-album-folders](https://github.com/einhq/module-album-folders) |
| [Devices](../../docs/devices/index.md)             | Drivers for sensors, plugs, lights, printers, screens and cameras, over MQTT, the network and RTSP | [module-devices](https://github.com/einhq/module-devices)             |
| [Automation](../../docs/automation/index.md)       | Rules that act on devices when a reading, a press, a new file or the clock says so                 | [module-automation](https://github.com/einhq/module-automation)       |
| [Dashboard](../../docs/dashboard/index.md)         | Pages of cards from the installed modules, for a screen on the wall                                | [module-dashboard](https://github.com/einhq/module-dashboard)         |
| [Documents](../../docs/documents/index.md)         | The household's paperwork, filed by sender, kind and date, with its text read for search           | [module-documents](https://github.com/einhq/module-documents)         |
| [Recipes](../../docs/recipes/index.md)             | Recipes with ingredients, steps and pictures, scaled to the servings wanted                        | [module-recipes](https://github.com/einhq/module-recipes)             |
| [Todo](../../docs/todo/index.md)                   | Todo lists, personal or shared within a group, with due dates                                      | [module-todo](https://github.com/einhq/module-todo)                   |
| [Games](../../docs/games/index.md)                 | A card for each game the game modules provide, with saves, sound and multiplayer                   | [module-games](https://github.com/einhq/module-games)                 |

## Running EiN

EiN runs on **one Linux machine**, as a few containers under podman or Docker with compose:

- **`core`** is EiN itself.
- **`db`** is PostgreSQL with TimescaleDB, pgvector and PostGIS. It holds the tree, the logs and queues, the search vectors and the shapes on the map.
- **Containers that modules need.** The Archive needs the **media service**, which holds the media tools and models for thumbnails, faces, text, transcripts and search vectors. It uses an NVIDIA card if there is one. The Assistant needs a **language model**, which can also be a hosted one with an OpenAI-compatible API. Devices needs a **sidecar** with an MQTT broker and a camera restreamer.

Only EiN is reached from other machines, on port 8080 for the Web UI and 2222 for SSH and SFTP. The device sidecar also opens ports for the devices on the network. The database, the media service and the language model answer EiN alone. Your files and the database live in one data folder on the machine's disk.

**EiN never talks to the container engine.** The engine's socket is root on the machine under Docker, and the whole user account under rootless podman. EiN faces the network and runs the code of the modules you install, so it does not get that power. Instead, a small **supervisor** container is the only one allowed to use the engine. EiN asks it to install or update a container, and it only does what it already knows how to do. It never takes an image name or a mount from EiN. It also checks for new releases every hour. When a module needs a newer media service, the supervisor installs it.

Installing is one command, and it checks the machine before it installs anything:

```bash
curl -fsSL https://einhq.eu/install.sh | bash
```

## Status

EiN runs, but **nothing is released yet**, and interfaces may still change. [The demo](https://demo.einhq.eu) is an EiN with the Archive that anyone can browse without signing in. It holds the archive of an invented family. [How EiN works](../../docs/start/how-ein-works.md) covers the same ground from the user's side. [Install EiN](../../docs/start/install.md) has the details of the install. The source of the core, the shell and every module is on [GitHub](https://github.com/einhq).

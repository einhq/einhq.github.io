# Configuration files

Every file that configures EiN, where it lives, what writes it and what reads it: the installation's files on the machine EiN runs on, and the files in EiN's own tree. This page is for administrators, and for anyone who wants to know which file a setting or a habit of the shell comes from.

There are two places to look:

- **On the machine EiN runs on**, in the folder EiN was installed in (`~/ein` with the installer): `.env`, the compose files and `setup.sh`. They decide what runs and with which environment, and change only when you edit them or run `setup.sh`.
- **In EiN's tree**, under `/etc` and in each home: ordinary files kept in the database, which you read with `cat` and change with `edit` in EiN's terminal. They survive a restart and an update like the rest of the tree.

How the settings in these files combine, and how to change a setting without touching a file, is on [Configuration](../admin/configuration.md). Every setting is listed on [Settings](settings.md), and every other variable on [Environment variables](environment.md).

## The installation folder

The installer fetches the deployment into `~/ein` and runs `setup.sh` there. After the first run the folder holds:

| Path                     | Made by                   | What it is                                                                                                                                                            |
| ------------------------ | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.env`                   | `setup.sh`, the first run | The settings and passwords of this installation, and the environment of EiN and the media service. Yours to edit.                                                     |
| `compose.yaml`           | the deployment            | EiN and its database, the base of every installation.                                                                                                                 |
| `compose.ems.yaml`       | the deployment            | The media service, which the Archive needs, added with `--ems`.                                                                                                       |
| `compose.llm.yaml`       | the deployment            | The language model the Assistant uses, added with `--llm`.                                                                                                            |
| `compose.nominatim.yaml` | the deployment            | The address lookup server, added with `--nominatim`.                                                                                                                  |
| `llm/`                   | the deployment            | The language model's chat template.                                                                                                                                   |
| `compose.override.yaml`  | `setup.sh`, every run     | The options chosen in `.env`, as compose services. Written again on every run; do not edit it.                                                                        |
| `setup.sh`               | the deployment            | Brings this folder up to date, fetches the sources, writes `.env` and `compose.override.yaml`, pulls the images or builds them from your own source, and starts them. |
| `src/`                   | `setup.sh`                | The sources it fetches: `ems` when that option is on, and `core` and `db` from any source but GitHub's `einhq`, which it builds with `ems`.                           |
| `data/`                  | `setup.sh`                | Your files and the database, unless `EIN_DATA` named another folder at the install. See [The data folder](#the-data-folder).                                          |

The files from the deployment are replaced when `setup.sh` brings the folder up to date at the start of every run, so changes belong in `.env`, not in `compose.yaml`. `setup.sh --help` lists its options, and [Installing in detail](../admin/install.md) explains each.

The database is in `data/db`, or in the folder `setup.sh --db-dir` named, and the renditions in `data/files-volatile`, or in the folder `setup.sh --volatile-dir` named. [Your data: backup, moving and removing](../admin/data.md) says how to keep it.

### .env

`.env` is read in two ways. Compose reads it to fill in `compose.yaml`, EiN's container gets every line of it as its environment, and the media service's its `EMS_` lines and `TZ` alone, which `setup.sh` names to it in `compose.override.yaml`. `setup.sh` writes it once, with mode `0600`, and from then on changes only the lines its options set: `EIN_EMS`, `EIN_LLM`, `EIN_MODULES`, `EIN_SOURCE`, `EIN_SOURCE_KEY`, `EIN_SOURCE_INSECURE`, `EIN_DB_DIR` and `EIN_VOLATILE_DIR`, and adds `EIN_ENGINE` to a `.env` written before it had that line. It also moves `EIN_HTTP_PORT` or `EIN_SSH_PORT` to the next free port when another program holds it, and with a Forgejo or Gitea source keeps `CFG_MODULE_SOURCES`, `CFG_MODULE_SOURCES_KEY` and, for a plain HTTP source, `CFG_MODULE_SOURCES_INSECURE` in step with `EIN_SOURCE`.

The file the installer writes looks like this, with your own values:

```ini
# ~/ein/.env, on the machine EiN runs on
COMPOSE_PROJECT_NAME=ein
EIN_ENGINE=podman

EIN_EMS=0
EIN_LLM=0
EIN_GPU=0

EIN_MODULES=""

EIN_DATA=/home/helen/ein/data
POSTGRES_PASSWORD=…
EMS_KEY=…
TZ=Europe/London

INITIAL_ADMIN_PASSWORD=…

EIN_BIND=0.0.0.0
EIN_HTTP_PORT=8080
EIN_SSH_PORT=2222

# CFG_LLM_URL=https://api.openai.com
# CFG_LLM_KEY=
# CFG_LLM_PROVIDER=OpenAI
# CFG_LLM_MODEL=

EIN_SOURCE=https://github.com/einhq
EIN_SOURCE_KEY=

EIN_DB_DIR=/home/anna/ein/data/db
EIN_VOLATILE_DIR=
```

| Line                                    | What it does                                                                                                                                                                                                 | Explained on                                                                            |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `COMPOSE_PROJECT_NAME`                  | `ein` unless `setup.sh --name` gave another, the name of the containers, network and volumes.                                                                                                                |                                                                                         |
| `EIN_ENGINE`                            | `podman` or `docker`, the engine `setup.sh` picked at the install and keeps to.                                                                                                                              | [Installing in detail](../admin/install.md)                                             |
| `EIN_EMS`                               | `1` runs the media service. `--ems` and `--no-ems` set it.                                                                                                                                                   | [The media service](../ems/index.md)                                                    |
| `EIN_LLM`                               | `1` runs the language model. `--llm` and `--no-llm` set it.                                                                                                                                                  | [The language model](../assistant/language-model.md)                                    |
| `EIN_NOMINATIM`, `EIN_NOMINATIM_REGION` | `1` runs the address lookup server, with the map of that region. `--nominatim` and `--no-nominatim` set them.                                                                                                | [Locations and the map](../archive/places.md#look-addresses-up-on-a-server-of-your-own) |
| `EIN_GPU`                               | `1` gives the graphics card to the media service and the language model. The first run sets it when it finds a card with its CDI file.                                                                       | [The graphics card](../ems/gpu.md)                                                      |
| `EIN_MODULES`                           | The modules EiN installs at its start when they are missing, separated by spaces. `--module` adds a name.                                                                                                    | [Modules](../admin/modules.md)                                                          |
| `EIN_DATA`                              | The data folder, as an absolute path.                                                                                                                                                                        | [Installing in detail](../admin/install.md)                                             |
| `POSTGRES_PASSWORD`                     | The database's password, made at the install.                                                                                                                                                                |                                                                                         |
| `EMS_KEY`                               | The media service's key, made at the install. Both EiN and the media service get it.                                                                                                                         | [The media service](../ems/index.md)                                                    |
| `TZ`                                    | The time zone, taken from the machine at the install. `setup.sh --timezone` changes it.                                                                                                                      | [Environment variables](environment.md#set-by-the-deployment)                           |
| `INITIAL_ADMIN_PASSWORD`                | The `admin` account's first password, made at the install. EiN takes it at its first start only; `setup.sh` prints it at the end of every run until you delete the line, once you have changed the password. | [Install EiN](../start/install.md#change-the-admin-password-straight-away)              |
| `EIN_BIND`                              | The address the ports are published on. `127.0.0.1` keeps them to the machine.                                                                                                                               | [Ports, HTTPS and remote access](../admin/network.md)                                   |
| `EIN_HTTP_PORT`                         | The machine's port for the Web UI.                                                                                                                                                                           | [Ports, HTTPS and remote access](../admin/network.md)                                   |
| `EIN_SSH_PORT`                          | The machine's port for SSH and SFTP.                                                                                                                                                                         | [Ports, HTTPS and remote access](../admin/network.md)                                   |
| `CFG_LLM_…`                             | The Assistant's settings for a hosted language model in place of `--llm`, commented out until you use it.                                                                                                    | [The language model](../assistant/language-model.md)                                    |
| `EIN_SOURCE`                            | The organisation the sources are cloned from. `--source` sets it.                                                                                                                                            | [Installing in detail](../admin/install.md)                                             |
| `EIN_SOURCE_KEY`                        | The token that reads the source's repositories when they are private. A `--source` on another host empties it, unless `EIN_SOURCE_KEY` in the environment gives a new one.                                   | [Installing in detail](../admin/install.md)                                             |
| `EIN_DB_DIR`                            | The database's folder, `db` in the data folder; `--db-dir` sets another. Empty keeps it in the engine's volume `ein_db`.                                                                                     | [Installing in detail](../admin/install.md)                                             |
| `EIN_VOLATILE_DIR`                      | The renditions' folder when it is another than `files-volatile` in the data folder. `--volatile-dir` sets it.                                                                                                | [Your data](../admin/data.md#put-the-renditions-on-a-faster-disk)                       |

Lines you can add:

| Line                                                                 | Read by             | What it does                                                                                                                                                                                   |
| -------------------------------------------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CFG_…`                                                              | EiN                 | Gives a setting its value, shown as **From deployment**. See the exceptions below.                                                                                                             |
| `EMS_…`                                                              | the media service   | Configures the media service.                                                                                                                                                                  |
| `EIN_MEMORY`, `EMS_MEMORY`, `LLM_MEMORY`                             | compose             | The most memory each container may use: `6g`, `16g` and `10g` unless set.                                                                                                                      |
| `LLM_GGUF_REPO`, `LLM_GGUF_FILE`, `LLM_IMAGE`, `LLM_CARD_RESERVE_MB` | compose             | The language model's file, image and share of the card.                                                                                                                                        |
| `EIN_NOMINATIM_DIR`, `NOMINATIM_MEMORY`                              | `setup.sh`, compose | The folder of the address lookup server's map, instead of `nominatim` in the data folder, and the most memory it may use, `4g` unless set.                                                     |
| `EIN_NOMINATIM_BIND`                                                 | `setup.sh`          | Publishes the address lookup server on this address of the machine, at `EIN_NOMINATIM_PORT` (18280), for an EiN on another machine. See [Ports, HTTPS and remote access](../admin/network.md). |
| `TRUSTED_PROXIES`                                                    | EiN                 | The addresses of proxies whose forwarding headers name the visitor, by commas. See [Ports, HTTPS and remote access](../admin/network.md).                                                      |

Four settings are fixed by `compose.yaml`, which wins over `.env`: `CFG_HTTP_PORT` (`8080`), `CFG_SSH_PORT` (`2222`), and the `ems` module's `CFG_EMS_URL` (`http://ems:8181`) and `CFG_EMS_KEY` (the value of `EMS_KEY`). A line for them in `.env` changes nothing. The Assistant's `CFG_LLM_URL` is read from `.env` and is `http://llm:8190` when the line is missing. With `--llm`, `compose.override.yaml` also sets `CFG_LLM_CARD` to `card` or `cpu` after `EIN_GPU`.

To apply a change to `.env`:

```bash
# on the machine EiN runs on, in ~/ein
podman compose up -d    # or: docker compose up -d
```

Under podman-compose, a container that `podman compose up -d` makes again has no swap limit, which `setup.sh` gives each one: the media service's idle models then go to swap, and a search waits for them. Running `./setup.sh` makes the containers again with it, and applies `.env` too, but also fetches and builds the newest sources; [Updating](../admin/updating.md) explains it. After a change to `EIN_EMS`, `EIN_LLM` or `EIN_GPU`, run `setup.sh`, since only it writes them into `compose.override.yaml`.

> [!WARNING]
> `.env` holds the database password and the media service's key, and no other file keeps them. Keep a copy of it with your backups.

### compose.override.yaml

`setup.sh` writes this file from `.env` on every run, and every compose reads it beside `compose.yaml` on its own, so `podman compose up -d` starts the same services as `setup.sh` does. Under podman, with the media service, the language model and a card, it reads:

```yaml
# Written by setup.sh from the options in .env and the container engine; edit those and run
# setup.sh again.
services:
  db:
    restart: always
  ein:
    environment:
      CFG_LLM_CARD: card
    restart: always
  ems:
    extends: { file: compose.ems.yaml, service: ems }
    devices: [nvidia.com/gpu=all]
    restart: always
  llm:
    extends: { file: compose.llm.yaml, service: llm }
    devices: [nvidia.com/gpu=all]
    restart: always
```

Under podman every service gets `restart: always`, the policy podman starts again at boot; under Docker those lines are left out. A change made by hand is gone at the next run of `setup.sh`.

### The data folder

`EIN_DATA` is the folder for what is yours outside the database. `setup.sh` makes its subfolders, and the containers mount them:

| Folder           | Mounted in EiN at                          | What it holds                                                                                                 |
| ---------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `files`          | `/files`                                   | The originals.                                                                                                |
| `old`            | `/old`                                     | Older originals.                                                                                              |
| `files-volatile` | `/files-volatile`                          | Renditions EiN can make again: thumbnails, crops, transcodes. `EIN_VOLATILE_DIR` puts them in another folder. |
| `modules`        | `/modules-installed`                       | The modules EiN installed, which it sees in its tree at `/var/lib/modules`.                                   |
| `llm`            | not in EiN; the language model's `/models` | The downloaded model.                                                                                         |

The media service, when installed, mounts none of these folders: it reaches the files of each request through EiN's `ems-files` service. [Files and storage](../concepts/files.md) explains how the tree's files map to these folders.

## Files in EiN's tree

These files are nodes in the tree, so they live in the database and survive a restart, an update and a new container. Read them in EiN's terminal with `cat`, and change them with [`edit`](../shell/editor.md) or the code editor on the **Nodes** page, as far as your rights allow.

| Path                                      | Written by                                                                  | Read by                                                      | Mode   |
| ----------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------ | ------ |
| `/etc/bashrc`                             | core at the first start, then the administrator                             | every shell, when it opens                                   | `0644` |
| `/etc/bashrc.d/<group>`                   | the administrator, `mod setup`                                              | the group's members' shells, when they open                  | `0644` |
| `/etc/layout`                             | boot, at every start                                                        | `/etc/bashrc`                                                |        |
| `/etc/environment`                        | boot, at every start                                                        | `/etc/bashrc`                                                | `0644` |
| `/etc/config.d/<module>`                  | `mod setup`, as a link to the module's file                                 | `/etc/bashrc`                                                |        |
| `/etc/config`                             | **Settings → System**, `config set`                                         | `/etc/bashrc`                                                | `0644` |
| `/etc/keys`                               | **Settings → System**, `config set`, for keys                               | EiN itself, never a shell                                    | `0600` |
| `~/.config`                               | **Profile → Preferences**, `config set`                                     | `/etc/bashrc`                                                | `0600` |
| `~/.bashrc`                               | you                                                                         | your terminal and SSH logins                                 |        |
| `~/.bash_history`                         | your shell                                                                  | your shell                                                   |        |
| `/etc/ui/nav.d/<module>.json`             | `mod setup`, as a link to the module's file                                 | the sidebar and top bar                                      |        |
| `/etc/ui/nav.json`                        | the administrator                                                           | the sidebar and top bar                                      |        |
| `/etc/ui/notice.md`                       | the administrator                                                           | the sign-in page and Home, for everyone                      |        |
| `/groups/<group>/.ui/nav.json`            | the group's members                                                         | the group's members' sidebar and top bar                     |        |
| `/groups/<group>/.ui/nav.d/<module>.json` | `mod setup`, as a link to the module's file, for a module kept to the group | the group's members' sidebar and top bar                     |        |
| `/etc/modules/<module>.groups`            | `mod groups`, `mod install --groups`, **Settings → Modules**                | `mod setup` and the shell, for who has the module            | `0644` |
| `/etc/modules/<module>.etc`               | `mod setup`                                                                 | `mod setup`, to know a file it installed that nobody changed | `0644` |
| `~/.ui/nav.json`                          | you                                                                         | your sidebar and top bar                                     |        |
| `/etc/fstab`                              | `mount --save`, `unmount --save`                                            | boot, with `mount -a`                                        | `0600` |
| `/etc/frozen-uploads`                     | core at the first start, then the administrator                             | an upload over the web or SFTP, `unzip --as-upload`          | `0644` |
| `/etc/ssh_host_key`, `.pub`               | the SSH server, at the first start                                          | the SSH server                                               | `0700` |
| `~/.ssh/…`                                | you, `ssh-keygen`, `ssh`                                                    | the SSH server, `ssh`, `scp`, `mount`                        | `0700` |
| `/etc/users/`, `/etc/groups/`             | the account and group commands                                              | every sign-in and access check                               |        |
| `/etc/services/`                          | `service add`, `service enable`, `mod setup`                                | `service start-all` at boot                                  |        |
| `/etc/files/`, `/etc/init/`               | boot                                                                        | boot                                                         |        |
| `/etc/assistant-prompt.md`                | `mod setup`, until the administrator changes it                             | the Assistant, when installed                                |        |
| `/etc/assistant.d/<module>/`              | `mod setup`, as a link to the module's folder                               | the Assistant, when installed                                |        |

A blank mode is the default the folder gives a new file. `~` is your home, `/home/<your username>`.

### The settings files

Five files hold the values of settings, each an ordinary shell file of `export` lines:

```bash
# /etc/config
export CFG_TRASH_RETENTION_DAYS='14'
export CFG_MODULE_SOURCES='https://github.com/einhq https://forge.example:3000/family'
```

| File                     | Holds                                                                                                                                                                                                                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/etc/environment`       | The `CFG_…` variables EiN's container was started with, written whole at every start. A value the deployment stops passing is gone from it. A key is never written here.                                                                                                                        |
| `/etc/config.d/<module>` | A module's own choice of values: a link to the module's `etc/config`, made by `mod setup` and removed with the module. The Archive's names `CFG_SEARCH_PARSER` and `CFG_PHONE_UPLOADS`, the assistant's `CFG_LANGUAGE_MODEL` and `CFG_COMMAND_FINDER`, the media service's `CFG_TEXT_EMBEDDER`. |
| `/etc/config`            | The administrator's values for system settings. Made by the first `config set`; until then it does not exist.                                                                                                                                                                                   |
| `~/.config`              | One person's values for personal settings, the `CFG_USER_…` ones and `HISTSIZE`. Made by the first `config set` of that person.                                                                                                                                                                 |
| `/etc/keys`              | The keys to other services saved on the Settings page or with `config set`: `CFG_MODULE_SOURCES_KEY`, and with their modules `CFG_EMS_KEY` and `CFG_LLM_KEY`. Owned by `admin`, and sourced by no shell. A key from `.env` is never written to any file.                                        |

`/etc/bashrc` sources the first four in that order, so the last one wins: a person's own value, then the administrator's, then a module's, then the deployment's. [How the layers combine](../admin/configuration.md#how-the-layers-combine) shows the whole order with the badges of the Settings page.

`config set` rewrites a line in place and keeps the rest of the file as it was. When you edit `/etc/config` or `~/.config` by hand, nothing checks your values and nothing is restarted; [Edit the settings file by hand](../admin/configuration.md#edit-the-settings-file-by-hand) says what that means.

### /etc/bashrc and /etc/layout

`/etc/bashrc` is sourced by every shell EiN opens: a terminal tab, an SSH login, a command sent over SSH, a service, a pipeline step. It is copied from core's own file at the first start, and from then on it is the administrator's: an update does not replace it. With the Archive installed it reads, in this order:

```bash
#!bash

alias la='ls -A'
alias ll='ls -al'
alias whoami='user whoami'
alias id='user id'

export HISTSIZE=1000

# Configuration layers: the deployment's first, then the modules', the system's, and personal last,
# so a personal setting wins. 10_config.sh adds these to an existing /etc/bashrc, which boot
# never replaces.
case ":$PATH:" in *:/usr/modules/archive/bin:*) ;; *) export PATH="$PATH:/usr/modules/archive/bin";; esac
[ -r /etc/layout ] && source /etc/layout
[ -r /etc/environment ] && source /etc/environment
for f in /etc/config.d/*; do [ -r "$f" ] && source "$f"; done
[ -r /etc/config ] && source /etc/config
[ -n "$HOME" ] && [ -r "$HOME/.config" ] && source "$HOME/.config"
```

Each other module with a `bin/` folder, such as the `ems` module, has a `PATH` line of its own beside the Archive's.

Boot and `mod setup` keep some lines in it, whatever else you change:

- `mod setup` adds a `PATH` line for each module that has a `bin/` folder, once.
- Boot adds the line that sources `/etc/layout`, once.
- At every start, boot moves the four lines that source the settings files to the end, so they come after anything you add.

`/etc/layout` exports where each folder of the tree is, such as `ETC_PATH` and `LOGS_PATH`, and where the data folders are on the machine (`EIN_FILE_ROOT_PATH`, `EIN_VOLATILE_FILE_ROOT_PATH`). Boot writes it whole at every start; leave it alone. [Folders in the tree](environment.md#folders-in-the-tree) lists the variables.

A change to `/etc/bashrc` reaches every shell before its next command, an open terminal tab included; a command already running keeps what it started with. Put aliases and settings of your own in `~/.bashrc` instead, which is yours alone.

### Your shell files

| File              | What it is                                                                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `~/.bashrc`       | Your own aliases, functions and variables, read after `/etc/bashrc` by a terminal tab and an SSH login, not by a command sent with `ssh host 'command'`. A line that fails does not stop the shell from opening. |
| `~/.bash_history` | Your command history, the file `HISTFILE` names. `HISTSIZE` sets how many commands are kept.                                                                                                                     |
| `~/.config`       | Your personal settings; see [The settings files](#the-settings-files).                                                                                                                                           |

EiN reads no `~/.bash_profile` or `~/.profile`. [Keep your settings in ~/.bashrc](../shell/bash.md#keep-your-settings-in-bashrc) shows what to put in it.

### The navigation files

The sidebar and the top bar are put together from four layers of JSON, each changing only what it names:

| File                           | Who writes it                                                            | Who it is for       |
| ------------------------------ | ------------------------------------------------------------------------ | ------------------- |
| `/etc/ui/nav.d/<module>.json`  | each module, linked by `mod setup`; EiN's own is `/etc/ui/nav.d/ui.json` | everyone            |
| `/etc/ui/nav.json`             | an administrator                                                         | everyone            |
| `/groups/<group>/.ui/nav.json` | the group's members                                                      | the group's members |
| `~/.ui/nav.json`               | you                                                                      | you only            |

A module [kept to some groups](../admin/modules.md#keep-a-module-to-some-groups) has its file linked in `/groups/<group>/.ui/nav.d/<module>.json` in each of its groups' homes instead, read for the group's members, and for an administrator, alongside `/etc/ui/nav.d`. The files in `/etc/ui/nav.d` are links to the modules' files, and an update replaces them; put changes in `/etc/ui/nav.json`, a group's `/groups/<group>/.ui/nav.json` or `~/.ui/nav.json`, which exist only once someone writes them. [Your sidebar and top bar](../guide/customizing.md) describes the format and its fields.

### /etc/fstab

`/etc/fstab` lists the mounts EiN makes again at every start, one per line: the mount point, the type and the options, separated by spaces. A field with a space in it is in double quotes, and a line starting with `#` is a comment.

```text
/mnt/nas sftp host=nas.local,user=anna,path=/srv/photos,key=/home/admin/.ssh/nas
```

`mount --save` adds or replaces the line for its mount point, and `unmount --save` removes it, keeping every other line and comment. The file is made with mode `0600`, since it names other machines and their users. When it is missing, boot mounts nothing. [Mount a folder of another machine](../shell/remote.md#mount-a-folder-of-another-machine) explains the options.

### /etc/frozen-uploads

`/etc/frozen-uploads` says which uploads are [frozen](../concepts/files.md#frozen-files) as they arrive: a file uploaded in the Web UI or copied in over SFTP whose type it lists can no longer be written, in EiN or on the disk, and so can one `unzip --as-upload` takes out of an uploaded zip, as the Archive's staging does. One type per line; `image/*` stands for every subtype, a `!` in front leaves a type out that another line takes in, and `#` starts a comment. It is copied from core's own file at the first start, and from then on it is the administrator's:

```text
# /etc/frozen-uploads
image/*
video/*
audio/*

# An SVG is a text file that can hold a script.
!image/svg+xml
```

An upload reads the file as it is then, so a change applies to the next one and freezes or thaws nothing already there. An empty file freezes no upload; a missing one is copied again at the next start. What EiN writes itself is never frozen by it.

### The SSH files

| File                                         | What it is                                                                                                                                    |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `/etc/ssh_host_key`, `/etc/ssh_host_key.pub` | The SSH server's host key, an ed25519 pair made at the first start. Kept in the tree, so it stays the same across updates and new containers. |
| `~/.ssh/authorized_keys`                     | The public keys that may sign in as you over SSH and SFTP, one a line. [SSH and SFTP](../shell/ssh-sftp.md) explains the modes it needs.      |
| `~/.ssh/id_ed25519`, `id_ecdsa`, `id_rsa`    | Your own keys, for `ssh`, `scp` and `ssh-copy-id` to other machines, made with `ssh-keygen`.                                                  |
| `~/.ssh/config`                              | Settings per machine for `ssh` and `scp`, in OpenSSH's format.                                                                                |
| `~/.ssh/known_hosts`                         | The host keys of the machines you have accepted. Lines written by OpenSSH work as they are.                                                   |

`~/.ssh` is made with mode `0700` the first time a command needs it. [Reaching other machines](../shell/remote.md) covers the client files.

### Accounts, groups and services

These are kept by commands, not edited as text:

- `/etc/users/<name>` is an account, with its password in `.password` and, with the Archive, a link to the person it is. `/etc/groups/<group>` is a group, with links to its members in `users`. [Accounts and groups](../admin/accounts.md) and the `user` and `group` commands change them; [Permissions in depth](../admin/permissions.md) gives their modes.
- `/etc/services/available/<name>` is a link to a service's folder, which holds its `start.sh`, and `/etc/services/enabled/<name>` marks it to start at boot. A module's service that is a single script gets a folder of its own in `/etc/service-scripts/<name>`. Each service writes its output to `/var/logs/services/<name>/stdout.log` and `stderr.log`. [Services and logs](../admin/services-logs.md) explains the `service` commands.

### Boot files

`/etc/files` is the folder of boot scripts that ships with EiN, mounted read-only, and `/etc/init` holds a link to each script boot runs, in name order. They are EiN's own; to change what happens at start-up, use the settings, `/etc/fstab` or a service instead.

### The assistant's files

With the [Assistant](../assistant/index.md) installed:

| File                                   | What it is                                                                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/etc/assistant-prompt.md`             | The instructions the language model is given at the start of every chat. Copied from the assistant module and updated with it until you edit it. |
| `/etc/assistant.d/<module>/prompt.md`  | What a module tells the model about its part.                                                                                                    |
| `/etc/assistant.d/<module>/tools`      | The commands the module offers the model as tools, one a line; `#` starts a comment.                                                             |
| `/etc/assistant.d/<module>/examples`   | Questions the chat suggests asking, one a line.                                                                                                  |
| `/etc/assistant.d/<module>/cards.json` | The cards an answer may carry under it, drawn from the module's own pages.                                                                       |
| `/etc/assistant.d/<module>/eval.json`  | The questions `agent-eval` asks to test the assistant.                                                                                           |

Each `/etc/assistant.d/<module>` is a link to the module's `etc/assistant.d`, so an update of the module replaces it; only `/etc/assistant-prompt.md` is yours to change. An update replaces that file too for as long as you have not changed it; once you have, yours is kept. [Teaching the assistant](../assistant/teaching.md) describes these files for module authors.

## What a module adds to /etc

When a module is set up, at every start and after `mod install`, `mod setup` puts the module's files in place:

| From the module       | In the tree                          | How                                                           |
| --------------------- | ------------------------------------ | ------------------------------------------------------------- |
| `etc/config`          | `/etc/config.d/<module>`             | Linked, and removed with the module.                          |
| `etc/<name>.d`        | `/etc/<name>.d/<module>`             | Linked, and removed with the module.                          |
| `ui/nav.json`         | `/etc/ui/nav.d/<module>.json`        | Linked, and removed with the module.                          |
| any other `etc/` file | `/etc/<file>`                        | Copied, and updated with the module until someone changes it. |
| `bin/`                | a `PATH` line in `/etc/bashrc`       | Added once.                                                   |
| `services/`           | `/etc/services/available`, `enabled` | Registered; enabled when new.                                 |

The linked files always show the module's current version. A copied file is yours to change. `mod setup` records the checksum of what it copied in `/etc/modules/<module>.etc`, and a file that still has it is replaced when the module brings a new version. A file you have changed is left as it is, and when the module has a newer version than the one you changed, `mod setup` warns in EiN's log at every start:

```text
mod setup: assistant: /etc/assistant-prompt.md has been changed here and is left as it is; this version of the module has another, /usr/modules/assistant/etc/assistant-prompt.md
```

To take the module's version, move your file aside and run `mod setup <module>`. [The module manifest](../develop/manifest.md) and [Writing a module](../develop/modules.md) describe a module's folders.

## Back up and restore

The files in EiN's tree are in the database, so a backup of the database keeps them all: `/etc/config`, `/etc/fstab`, the host key, everyone's `~/.ssh` and `~/.bashrc`. `setup.sh --backup` takes the database with `.env` and the data folder beside it; [Your data: backup, moving and removing](../admin/data.md) says how. EiN has no command that exports its configuration files on their own; copy one with `cat` or over SFTP when you want it apart.

## When a file does not do what you expect

| What you see                                                                          | Why, and what to do                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A `CFG_…` line in `.env` has no effect                                                | The setting is set on the Settings page or chosen by a module, both of which win; it is one of the four `compose.yaml` fixes; or the container was not made again with `podman compose up -d`.        |
| A change to `compose.override.yaml` is gone                                           | `setup.sh` writes it on every run. Change the options in `.env`, or with `setup.sh`, instead.                                                                                                         |
| A change to `/etc/config`, `~/.config` or `/etc/bashrc` does not show in the terminal | A command that was already running keeps the environment it started with; the next command reads the change. A service's own loop keeps it too until the service restarts.                            |
| A service still uses the old value after a hand edit                                  | A hand edit restarts nothing. Restart the service from [Services and logs](../admin/services-logs.md), or save the setting on the Settings page, which does.                                          |
| `could not write …` when you save                                                     | You may read the file but not change it. `/etc` is the administrator's; a member of the `sudo` group becomes the administrator with `admin`, as [Accounts and groups](../admin/accounts.md) explains. |
| A photo uploaded again over an earlier one is refused                                 | The earlier one is frozen, as `/etc/frozen-uploads` says. Upload it under another name, or lift the mark with `attrs -d frozen <file>` first; see [Frozen files](../concepts/files.md#frozen-files).  |
| A line you added to `/etc/environment` or `/etc/layout` is gone                       | Boot writes both files whole at every start. Put the value in `/etc/config`, or the `CFG_…` line in `.env`.                                                                                           |
| A saved mount is not there after a start                                              | Run `cat /etc/fstab` to check its line and `mount -a` to try again. An SFTP mount whose host key is neither in `known_hosts` nor pinned with `hostkey=` is not connected at start-up.                 |

## Related pages

- [Configuration](../admin/configuration.md): the Settings page, `config set` and how the layers combine.
- [Settings](settings.md) and [Environment variables](environment.md): every setting and variable.
- [Installing in detail](../admin/install.md): `setup.sh`, its options and variables.
- [The editor](../shell/editor.md): `edit`, for the files in the tree.
- [Your sidebar and top bar](../guide/customizing.md): the navigation files.
- [Reaching other machines](../shell/remote.md) and [SSH and SFTP](../shell/ssh-sftp.md): the SSH files and `/etc/fstab`.

# Installing in detail

This page is for whoever installs and runs EiN on a machine: every option and variable the installer takes, what its checks measure, podman and Docker, what runs where once EiN is up, and how to run it day to day. [Install EiN](../start/install.md) is the short path; read it first if you have not installed EiN yet.

## Two scripts do the install

The install is two scripts, run one after the other:

| Script       | Where it is                                                                                                                                              | What it does                                                                                                                                                                                                                                                                                       |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `install.sh` | [einhq.eu/install.sh](https://einhq.eu/install.sh), from the [einhq.github.io](https://github.com/einhq/einhq.github.io/blob/main/install.sh) repository | At a first install, asks how EiN is to be installed. Checks the machine. When nothing is missing, clones [ein/deploy](https://github.com/einhq/deploy) into `~/ein`, or updates it there with `git pull --ff-only`, and runs `~/ein/setup.sh` with your options.                                   |
| `setup.sh`   | `~/ein/setup.sh`, from ein/deploy                                                                                                                        | Asks nothing. Brings `~/ein` up to date from ein/deploy, writes `~/ein/.env` the first time, downloads the images (or, from another source, fetches the sources into `~/ein/src` and builds them), starts them with compose, waits for EiN to answer and lists its modules. Run again, it updates. |

Both run as your own user and need no root. The installer takes the names of EiN's official modules besides the options, and makes each name the options it stands for:

| Name            | Options                        |
| --------------- | ------------------------------ |
| `archive`       | `--ems --module archive`       |
| `assistant`     | `--llm --module assistant`     |
| `devices`       | `--devices --module devices`   |
| `automation`    | `--module automation`          |
| `album-folders` | `--ems --module album-folders` |
| `recipes`       | `--ems --module recipes`       |
| `todo`          | `--module todo`                |

A name given to an option, as in `--module archive`, stays a name. The installer keeps `--home`, `--yes` and `--check` to itself and passes every other option on to `setup.sh`, the names made options; `setup.sh` takes options only, not the names. It reads some of them on the way: `--ems`, `--no-ems`, `--llm`, `--no-llm` and `--module` to choose which checks to run, `--source` to fetch ein/deploy from there, and `--data`, `--http-port`, `--ssh-port` and `--bind` to answer their questions.

```bash
# on the machine that will run EiN, as your own user
curl -fsSL https://einhq.eu/install.sh | bash -s -- archive
```

The installer's code runs from a function called on its last line, so a download cut short runs nothing. `curl -fsSL https://einhq.eu/install.sh | bash -s -- --help` says where its help is: the head of the script.

## The questions

The installer asks at a first install, which is a run where the folder EiN goes in has no `.env`, and only at a terminal. Its input is the script `curl` pipes to it, so it reads the answers from the terminal itself. It asks nothing:

- with `--yes` or `-y`, or with `--check`;
- without a terminal, such as from a script, over `ssh` without `-t`, or in a container. It then says `No terminal to ask on: installing with the defaults and the options given, as --yes does.`;
- where EiN is installed. At a terminal it says `EiN is installed in /home/anna/ein: updating it, with the settings it has.` and updates it.

Before any question, it stops on anything but Linux on x86-64: `EiN runs on Linux on x86-64; this is Darwin on arm64, so nothing was installed.`

Each question shows its default in brackets, and <kbd>Enter</kbd> takes it. An option answers its question, and the installer leaves that question out:

| Question                                                                                      | Default                          | Answered by                                  | What else                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Where EiN goes`                                                                              | `~/ein`                          | `--home`                                     | Asked only while `~/ein` has no `.env`. A folder you name that has EiN in it is updated, with no more questions.                                                                                                                       |
| `The folder for your files, the database among them`                                          | `data` in the folder EiN goes in | `--data`                                     | `~` and a relative folder are made whole paths, from the folder you run the installer in.                                                                                                                                              |
| `The admin account's password, 8 characters or more`                                          | one made for you                 | `INITIAL_ADMIN_PASSWORD`, in the environment | Not shown as you type, and asked again: `The same password again`. A shorter one, one with `'` or `\`, or two that differ are refused with a line saying why, and it asks again. <kbd>Enter</kbd> alone leaves `setup.sh` to make one. |
| `EiN's official modules`                                                                      | none                             | a module's name, or `--module`               | A line for each, its name and what it brings, ending `[y/N]`: `y` installs it. A name given on the command line leaves out the whole question, so the modules you name are the modules you get.                                        |
| `Your time zone, such as Europe/Stockholm, for the times EiN shows and your pictures' order`  | the machine's                    | `--timezone`                                 | Asked only when the machine's own time zone is UTC, as a server's often is. A name the time zone database does not have is asked for again.                                                                                            |
| `The web interface's port`                                                                    | `8080`, or the next free port    | `--http-port`                                | When something on the machine listens on 8080, the default is the next free port, and the question says so: `The web interface's port [8081] (8080 is taken):`. Anything but a number from 1 to 65535 is asked again.                  |
| `SSH and SFTP's port`                                                                         | `2222`, or the next free port    | `--ssh-port`                                 | As for the web interface's port.                                                                                                                                                                                                       |
| `Can other machines reach EiN? n keeps it to this machine, behind an HTTPS proxy of your own` | yes                              | `--bind`                                     | Yes is `--bind 0.0.0.0`, every address of the machine; `n` is `--bind 127.0.0.1`, the machine alone. See [Ports, HTTPS and remote access](network.md).                                                                                 |

The answers become options for `setup.sh`, and a password you typed goes to it as `INITIAL_ADMIN_PASSWORD`, never on its command line. Then the installer shows what they add up to, and asks before it does anything:

```text
EiN is to be installed with:
  folder          /home/anna/ein
  your files      /home/anna/ein/data
  admin password  the one you chose
  modules         archive assistant, with the media service, the language model
  time zone       Europe/London
  web interface   port 8080, every address of this machine
  SSH and SFTP    port 2222
Install? [Y/n]
```

<kbd>Enter</kbd> or `y` goes on to the checks; `n` stops with `Nothing was installed.`, and nothing has been written. Without questions, the defaults hold: `~/ein`, `~/ein/data`, a password made for the admin, ports 8080 and 2222 on every address, the machine's time zone, and the modules the options name.

## The options

These are `setup.sh`'s options, and so the installer's too. `~/ein/setup.sh --help` lists them. The installer has three of its own besides, which it does not pass on:

| Option            | What it does                                                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--home <folder>` | Installs EiN in this folder instead of `~/ein`, or updates the EiN there. Later, run `setup.sh` from there, or the installer with the same `--home`. |
| `--yes`, `-y`     | Asks nothing: the defaults, and what the other options say.                                                                                          |
| `--check`         | Checks the machine against what the options ask for, and stops, installing nothing and asking nothing.                                               |

| Option                    | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--ems`                   | Adds the media service, which the [Archive](../archive/index.md) needs: every media tool and model, in an image of about 30 GB. Sets `EIN_EMS=1` in `.env`. See [The media service](../ems/index.md).                                                                                                                                                                                                                                                                                                                                                                 |
| `--no-ems`                | Takes the media service out again: its container stops and is removed. Sets `EIN_EMS=0`. Its data stays.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `--llm`                   | Adds the language model the [Assistant](../assistant/index.md) answers with, Qwen3.5-4B in llama.cpp. Sets `EIN_LLM=1`.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `--no-llm`                | Takes the language model out again. Sets `EIN_LLM=0`. The downloaded model stays in the data folder.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `--devices`               | Adds the Devices module's sidecar: an MQTT broker, Mosquitto, which the [Devices](../devices/index.md) module's devices talk to, on port 1883 (`MQTT_PORT`); a listener for devices on the network; and a restreamer for cameras, go2rtc. Sets `EIN_DEVICES=1`, and gives EiN the broker's and the restreamer's addresses and accounts. See [The installer's sidecar](../devices/index.md#the-installers-sidecar).                                                                                                                                                    |
| `--no-devices`            | Takes the sidecar out again. Sets `EIN_DEVICES=0`. What it kept stays in the data folder.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `--nominatim <region>`    | Adds an address lookup server, OpenStreetMap's Nominatim, with the map of one region of [download.geofabrik.de](https://download.geofabrik.de), such as `europe/sweden`, which EiN asks for its pictures' street addresses before the public one. Given again with another region, it imports that one. Sets `EIN_NOMINATIM=1` and `EIN_NOMINATIM_REGION`. See [Look addresses up on a server of your own](../archive/places.md#look-addresses-up-on-a-server-of-your-own).                                                                                           |
| `--no-nominatim`          | Takes the address lookup server out again. Sets `EIN_NOMINATIM=0`. Its map stays in the data folder.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `--supervisor`            | Adds the [supervisor](supervisor.md), which installs, updates and removes the services when you ask in EiN, with their modules and each night. A new install from GitHub has it already. Sets `EIN_SUPERVISOR=1`.                                                                                                                                                                                                                                                                                                                                                     |
| `--no-supervisor`         | Leaves the supervisor out, or takes it out again: `setup.sh` on the machine installs and updates the services. Sets `EIN_SUPERVISOR=0`.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `--module <name>`         | Adds a module's name to `EIN_MODULES` in `.env`, such as `archive` or `assistant`. EiN installs it at its start, with the modules it needs. Give it once for each module. A name is lower case letters, digits and hyphens, starting with a letter.                                                                                                                                                                                                                                                                                                                   |
| `--http-port <port>`      | The port of the machine the Web UI is reached on, 1 to 65535, instead of 8080. Sets `EIN_HTTP_PORT`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `--ssh-port <port>`       | The port of the machine SSH and SFTP are reached on, instead of 2222. Sets `EIN_SSH_PORT`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `--bind <address>`        | The address of the machine the two ports listen on: `0.0.0.0`, every address (the default), or `127.0.0.1`, the machine alone, behind an HTTPS proxy of your own. Sets `EIN_BIND`; see [Ports, HTTPS and remote access](network.md).                                                                                                                                                                                                                                                                                                                                  |
| `--timezone <zone>`       | The time zone EiN runs in, by its name, such as `Europe/Stockholm`: it shows times in it, and reads the clock of a camera that writes no zone in it. Without it, an install takes the machine's. Sets `TZ`; on an installation with pictures, see [Change the time zone](configuration.md#change-the-time-zone).                                                                                                                                                                                                                                                      |
| `--data <folder>`         | The first run only: the folder for your files, instead of `data` in `~/ein`. A relative folder is taken from `~/ein`. Sets `EIN_DATA`. A later run with another folder stops `setup.sh`; [Your data](data.md#move-the-data-folder-to-another-disk) says how to move it.                                                                                                                                                                                                                                                                                               |
| `--engine podman\|docker` | The first run only: the container engine, instead of podman when it is installed, else Docker. Sets `EIN_ENGINE`, and later runs use that engine; given later with the other one, it stops `setup.sh`. See [Podman or Docker](#podman-or-docker).                                                                                                                                                                                                                                                                                                                     |
| `--name <name>`           | The installation's name, instead of `ein`: lower-case letters, digits, `-` and `_`. It names the installation's containers, networks and volumes, so a second installation on the same machine, in a folder of its own (the installer's `--home`), takes a name of its own and is never confused with the first. Given to an installation, it renames it: its containers stop and start again under the new name. An installation whose database is the engine's volume (`EIN_DB_DIR` empty) moves it to a folder with `--db-dir` first. Sets `COMPOSE_PROJECT_NAME`. |
| `--only <service>`        | Updates one service, `core`, `ems`, `db`, `llm`, `devices`, `nominatim` or `supervisor`, or several separated by commas, such as `core,db`, one after another: downloads its newest image, or builds it from another source, and restarts it alone, leaving the others running (`db` restarts EiN with it). A service whose new image does not come up is put back on the image it ran, and `setup.sh` fails, saying so. It updates an installation, so it needs `.env`, and takes no other option.                                                                   |
| `--core-version <x.y.z>`  | Updates EiN to this release instead of the newest, as EiN asks when it cannot update from the one installed at once. Beside `--only core`, or in a full run. The release must be published (from another source, a tag `v<x.y.z>` of `core`), and not older than the one that runs: going back is restoring a backup. The next run without it updates EiN to the newest again. See [Update through a release](updating.md#update-through-a-release).                                                                                                                  |
| `--source <address>`      | Fetches the sources from this organisation instead of `https://github.com/einhq`, such as `https://forge.example:3000/ein` on a Forgejo or a Gitea. Sets `EIN_SOURCE`. See [Where the sources come from](#where-the-sources-come-from).                                                                                                                                                                                                                                                                                                                               |
| `--insecure-source`       | Lets `--source` be a plain `http://` address on another machine, which is otherwise refused. Sets `EIN_SOURCE_INSECURE`. See [Where the sources come from](#where-the-sources-come-from).                                                                                                                                                                                                                                                                                                                                                                             |
| `--db-dir <folder>`       | Keeps the database in this folder, an absolute path, instead of `db` in the data folder, such as on a faster disk. Sets `EIN_DB_DIR`. The folder must be empty or hold a database.                                                                                                                                                                                                                                                                                                                                                                                    |
| `--volatile-dir <folder>` | Keeps the renditions, the thumbnails and playable videos EiN makes from your originals, in this folder, an absolute path, instead of `files-volatile` in the data folder, such as on a faster disk than the originals'. Sets `EIN_VOLATILE_DIR`. The folder is one of their own, outside the data folder, empty or with a copy of the renditions there are: see [Put the renditions on a faster disk](data.md#put-the-renditions-on-a-faster-disk).                                                                                                                   |
| `--backup <folder>`       | Backs up EiN into a new folder in this one, named by the time it began: the database as a dump, `.env`, and the data folder's files, older files and modules. EiN is paused for a few seconds of it. A file the backup before holds unchanged is shared with it. Takes `--keep` and `--with-renditions` or `--without-files` beside it, and no other option. See [Back up EiN](data.md#back-up-ein).                                                                                                                                                                  |
| `--keep <n>`              | With `--backup`: removes all but the newest `n` backups in the folder.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `--with-renditions`       | With `--backup`: takes the renditions along too, which EiN otherwise makes again after a restore.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `--without-files`         | With `--backup`: takes the database, `.env` and the modules alone, while EiN runs, for a database on another disk than the originals. See [Back up the database alone](data.md#back-up-the-database-alone).                                                                                                                                                                                                                                                                                                                                                           |
| `--restore <folder>`      | Puts back the newest backup in this folder, or the backup the folder is, and starts EiN on it, replacing what the installation here holds; on a new machine it installs EiN from it, with `--data`, `--db-dir`, `--volatile-dir` and `--engine` as at an install. See [Restore a backup](data.md#restore-a-backup).                                                                                                                                                                                                                                                   |
| `-h`, `--help`            | Prints the help and stops.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

An option other than `--only`, `--core-version`, `--backup`, `--keep` and `--restore` is kept in `.env` once given, so a run without it keeps it: `~/ein/setup.sh` alone runs with the options you chose before. Anything else stops `setup.sh` with `setup.sh: unknown option <option> (--help lists them)`.

With no module installed, EiN is core alone: the tree, the shell, accounts and the frame of the Web UI. `--module` only adds names; there is no option that takes one out. To stop EiN installing a module at its start, remove its name from `EIN_MODULES` in `~/ein/.env`. [Modules](modules.md) explains installing, updating and removing modules, which EiN does itself, not `setup.sh`.

## The variables

Every setting is an option. Only the secrets come in the environment, so they stay off the command line, which others on the machine can see:

| Variable                 | Read by              | What it does                                                                                                                                                                                                                          |
| ------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `INITIAL_ADMIN_PASSWORD` | both, the first time | The `admin` account's first password, instead of the question or one made for you: 8 characters or more, without `'` or `\`. `setup.sh` writes it into `.env` for EiN's first start, and removes it from there once EiN has answered. |
| `EIN_SOURCE_KEY`         | both                 | The token that reads `--source`'s repositories when they are private. Kept in `.env` with the source; a `--source` on another host without one drops it.                                                                              |

A variable goes in front of the command it is for, for the installer in front of `bash`, not in front of `curl`, which only downloads it. To keep a password out of your shell's history too, read it into the variable first:

```bash
# on the machine that will run EiN, as your own user
read -rsp 'Password: ' INITIAL_ADMIN_PASSWORD && export INITIAL_ADMIN_PASSWORD
curl -fsSL https://einhq.eu/install.sh | bash -s -- --yes archive
```

### Where the sources come from

`--source` names an organisation on GitHub, Forgejo or Gitea, not a repository: it must hold `deploy`, `core`, `db`, and `ems` when you use that option, under those names. The installer fetches ein/deploy from there, and `setup.sh` keeps the address in `.env` as `EIN_SOURCE`, so later runs fetch from there too. EiN's, the database's and the media service's images are downloaded ready-made only from `https://github.com/einhq`, which publishes them; from any other organisation `setup.sh` builds them on the machine from its `core`, `db` and `ems`, since the published images have none of its own commits, and the media service's build takes about an hour. On GitHub the modules do not come from there: EiN looks for them in the places the setting [`CFG_MODULE_SOURCES`](../reference/settings.md#cfg_module_sources) names, `https://github.com/einhq` unless you change it. On a Forgejo or a Gitea, `setup.sh` sets `CFG_MODULE_SOURCES` in `.env` to the same organisation, and `CFG_MODULE_SOURCES_KEY` to its token, so EiN installs its modules from there too.

The sources are fetched over HTTPS. Over plain HTTP anyone on the network between your machine and the forge could read the token and send code of their own, which `setup.sh` would build and run, so an `http://` source is refused unless it is on the machine itself (`localhost`, `127.0.0.1`). If the forge answers only HTTP on a network that is yours alone, add `--insecure-source`: `.env` keeps it as `EIN_SOURCE_INSECURE=1` for that source's host, a `--source` on another host drops it, and `setup.sh` names the host in [`CFG_MODULE_SOURCES_INSECURE`](../reference/settings.md#cfg_module_sources_insecure), so EiN fetches its modules from there over HTTP too. A token that only reads repositories is enough.

## What the checks measure

The installer checks the machine before it touches anything. Each check prints one line: `ok`, `low` (the install goes on) or `missing` (nothing is installed). The thresholds depend on whether `--ems` is among the options, or a module that brings it, named or chosen at the questions, or `EIN_EMS=1` is already in `~/ein/.env` from an earlier install and `--no-ems` is not given; the same goes for `--llm`.

| Check           | `ok`                                                                                                                                               | `low`                                                                                                                               | `missing`                                                            |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `system`        | Linux on x86-64                                                                                                                                    |                                                                                                                                     | anything else; the installer stops at once, before its questions     |
| `podman`        | podman installed and rootless                                                                                                                      | podman run as root, or `podman info` fails                                                                                          | neither podman nor Docker installed                                  |
| `docker`        | Docker installed, when podman is not                                                                                                               |                                                                                                                                     |                                                                      |
| `compose`       | `podman compose version` or `docker compose version` runs; under podman, with podman-compose, or with docker-compose and podman's socket answering |                                                                                                                                     | it does not, or docker-compose under podman finds no socket          |
| `network`       | podman's older network backend, CNI, with its `dnsname` plugin; the line appears only under CNI                                                    |                                                                                                                                     | CNI without `dnsname`: the containers cannot find each other by name |
| `git`, `curl`   | installed                                                                                                                                          |                                                                                                                                     | not installed                                                        |
| `time zone`     | the machine's, or the one `--timezone` or `.env` names                                                                                             | it is UTC, which a server is often left on: give yours with `--timezone`, unless UTC is yours                                       |                                                                      |
| `processor`     | 2 physical cores; with `--ems`, 6                                                                                                                  | with `--ems`, 4 or 5                                                                                                                | fewer than 2; with `--ems`, fewer than 4                             |
| `memory`        | 4 GB; with `--llm`, 10 GB; with `--ems`, 30 GB                                                                                                     | with `--llm`, 4 to 9 GB, enough with the model on the card; with `--ems`, 15 to 29 GB                                               | less than 4 GB; with `--ems`, less than 15 GB                        |
| `disk`          | 10 GB free; with `--ems`, 100 GB; `--llm` adds 6 GB for the model's file                                                                           |                                                                                                                                     | less                                                                 |
| `graphics`      | an NVIDIA card with driver 610 or newer                                                                                                            | no NVIDIA card, `nvidia-smi` cannot reach the driver, or an older driver                                                            |                                                                      |
| `card memory`   | 15000 MB or more; the line is left out then                                                                                                        | less                                                                                                                                |                                                                      |
| `container GPU` | nvidia-container-toolkit 1.18 or newer, with its spec in `/var/run/cdi/nvidia.yaml`                                                                | no toolkit, an older one, no spec, or a spec made by hand in `/etc/cdi`; podman before 5 with a spec it rejects; Docker before 28.2 |                                                                      |
| `archive`       |                                                                                                                                                    | the Archive module named, by `--module archive` or in `.env`, without the media service; the line appears only then                 |                                                                      |

The three before `archive` appear only with `--ems` or `--llm`, and none of them can stop the install: without a usable card the media service and the model run on the processor. With several cards, the line names the one with the most memory. [The graphics card](../ems/gpu.md) explains what each `low` line asks of you.

A few details of how the checks count:

- **Cores** are physical cores, counted with `lscpu` across every socket, not threads. When `lscpu` gives nothing, the thread count stands in.
- **Memory** is the machine's total, rounded to whole GB. That is why the full threshold is 30 GB: a machine sold with 32 GB reports a little less.
- **Disk** is measured where your files go: on a later run the data folder `.env` names, which `setup.sh` keeps to, else the folder you chose or gave with `--data`. When that folder does not exist yet, the check measures the nearest folder above it that does, and says so: `(not made yet; measured on /home/anna)`.
- **The container engine** is the one `setup.sh` will use: the one `--engine` names, or on a later run the one `.env` keeps in `EIN_ENGINE`, else podman when it is installed and Docker otherwise. An engine named that is not installed is a `missing` line.

The images and a download's or build's scratch files live in the container engine's own storage, not in the data folder. For rootless podman that is usually `~/.local/share/containers`, for Docker `/var/lib/docker`. When that is another disk than your data folder, it needs room too: the disk check does not measure it.

To run only the checks:

```bash
# on the machine that will run EiN
curl -fsSL https://einhq.eu/install.sh | bash -s -- --check --ems --llm
```

## Install without the installer

You can do what the installer does yourself, for example to read `setup.sh` before it runs or to put EiN in another folder. This skips the machine checks.

1. Clone ein/deploy into the folder EiN should live in:

   ```bash
   # on the machine that will run EiN, as your own user
   git clone https://github.com/einhq/deploy.git ~/ein
   ```

2. Run `setup.sh` from it with your options:

   ```bash
   # on the machine that will run EiN, as your own user
   ~/ein/setup.sh --data /srv/ein-data --ems --llm --module archive --module assistant
   ```

`setup.sh` asks nothing: what the installer would ask are its options, and it makes the admin's password unless `INITIAL_ADMIN_PASSWORD` in its environment gives one.

`setup.sh` changes to its own folder first, so you can run it from anywhere. Each later run brings the folder up to date itself, with `git pull --ff-only` from the source, and runs the new `setup.sh` when that changed it; the installer with `--home` naming the folder does the same.

## Podman or Docker

EiN runs under either. At the install, `setup.sh` takes podman when the `podman` command exists, Docker when only `docker` does, and Docker when it is given `--engine docker`. It keeps the engine in `.env` as `EIN_ENGINE`, and every later run uses it, whichever else is installed. It then needs `podman compose` or `docker compose` to run, or stops with `setup.sh: 'podman compose' does not run: install podman-compose (or docker-compose) for podman, or the compose plugin for Docker`.

The compose files are plain Compose Spec, so both read them alike. What differs:

|                                        | Rootless podman                                                                                                                                                     | Docker                                                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Who runs the containers                | your user                                                                                                                                                           | the Docker daemon; your user needs access to it, usually by being in the `docker` group, which nothing checks |
| Who owns what EiN writes in `EIN_DATA` | your user                                                                                                                                                           | your user, or the user 65532 of EiN's images when root ran `setup.sh`                                         |
| Where images and the database are      | `~/.local/share/containers`, usually                                                                                                                                | `/var/lib/docker`, usually                                                                                    |
| The graphics card                      | through the CDI spec; podman before 5 needs a fix first, see [The graphics card](../ems/gpu.md)                                                                     | through the CDI spec, from Docker Engine 28.2                                                                 |
| After the machine restarts             | `podman-restart.service` starts the containers, once `setup.sh` or you have turned it on; see [Start EiN when the machine boots](#start-ein-when-the-machine-boots) | Docker starts the containers again with its daemon, unless you stopped them                                   |
| A download's or build's scratch files  | `setup.sh` puts them in a `tmp` folder in podman's storage, as `/tmp` is often too small for the media service                                                      | in Docker's own storage                                                                                       |

All data folders are mounted with `z`, which labels them for sharing between containers under SELinux and is ignored where SELinux is not on.

### Keep to one engine

Each engine has its own images and containers. Install with one and keep to it: the database's folder is made for the engine that runs it.

`setup.sh` keeps the engine it installed with in `.env` as `EIN_ENGINE`, and every later run uses it, whichever else is installed. Run with an `--engine` that names the other one, it stops before building anything:

```text
setup.sh: EiN here runs under docker (EIN_ENGINE in .env); under podman it would be a second, empty EiN beside it. Run ./setup.sh without --engine podman
```

An installation whose `.env` has no `EIN_ENGINE` line yet gets one at its next run, for the engine that run picks: podman when it is installed, unless `--engine docker` is given. On a machine with both, run that first update of an installation made under Docker as `./setup.sh --engine docker`.

Otherwise it is built again under podman, and `.env` then keeps podman. While Docker's containers hold ports 8080 and 2222, `setup.sh` moves podman's EiN to the next free ports and writes them into `.env`; with Docker's stopped, it takes 8080 and 2222. The database's folder in the data folder belongs to Docker's postgres user, which podman cannot use, so EiN does not come up under podman.

If that has happened, remove podman's containers, put `EIN_ENGINE=docker` in `.env`, put `EIN_HTTP_PORT` and `EIN_SSH_PORT` back if `setup.sh` moved them, and run `setup.sh` again:

```bash
# on the machine EiN runs on, in ~/ein
podman compose down
./setup.sh
```

If `EIN_DB_DIR` in `.env` is empty, the database is a volume of the engine instead, and podman made an empty one of its own: `podman compose down` keeps it. Remove it with `podman volume rm ein_db` once you are sure your EiN runs under Docker, as removing it under the engine your EiN actually uses deletes its database.

## What runs where

compose runs EiN as the project `ein`, from the files in `~/ein`. Each service is a container of its own, and only `core` is reached from other machines, and with `--devices` the sidecar, which the devices on your network talk to and the cameras are watched through.

![One machine running four containers on a private network: core with the Web UI, shell, SSH and SFTP, pipelines and modules; db, PostgreSQL; and the optional ems, the media service, and llm, the language model, sharing a graphics card. Only core's ports 8080 and 2222 reach the outside, and the data folder below holds the files](../diagrams/system.svg "Only EiN is reached from outside; the database, the media service and the language model answer EiN alone.")

| Service      | Image                                                                                                                                                                            | Reached at                                                                                                         | Memory limit             | When                     |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------ | ------------------------ |
| `core`       | `ghcr.io/einhq/core`, ready-made with the Web UI; built from the core sources as `localhost/ein-core` from any other source                                                      | ports 8080 (web) and 2222 (SSH and SFTP) on the machine                                                            | `EIN_MEMORY`, `6g`       | always                   |
| `db`         | `ghcr.io/einhq/db`, PostgreSQL with TimescaleDB, pgvector and PostGIS, ready-made; built from the db sources as `localhost/ein-db` from any other source                         | `db:5432`, on a network of its own that EiN alone joins                                                            | none                     | always                   |
| `ems`        | `ghcr.io/einhq/ems`, ready-made with every model; built from the ems sources as `localhost/ein-ems` from any other source                                                        | `ems:8181`, on the compose network only                                                                            | `EMS_MEMORY`, `16g`      | with `--ems`             |
| `llm`        | llama.cpp's server, downloaded ready-made from `ghcr.io`                                                                                                                         | `llm:8190`, on the compose network only                                                                            | `LLM_MEMORY`, `10g`      | with `--llm`             |
| `devices`    | `ghcr.io/einhq/devices`, the broker, the network listener and the restreamer, ready-made; built from module-devices' `sidecar/` as `localhost/ein-devices` from any other source | the machine's own network: port 1883 (`MQTT_PORT`) for the devices; 1984 (`STREAMS_PORT`) for the cameras' streams | `512m`                   | with `--devices`         |
| `nominatim`  | mediagis/nominatim, downloaded ready-made from Docker Hub                                                                                                                        | `nominatim:8080`, on the compose network only                                                                      | `NOMINATIM_MEMORY`, `4g` | with `--nominatim`       |
| `supervisor` | `ghcr.io/einhq/supervisor`, with the installation from GitHub only                                                                                                               | `supervisor:8199`, on the compose network, for EiN alone                                                           | `256m`                   | unless `--no-supervisor` |

Every service restarts by itself if it stops on its own: `compose.yaml` gives each `restart: unless-stopped`, and under podman `compose.override.yaml` makes it `always`, the policy podman starts again at boot. EiN starts once the database answers a query, and waits up to 60 seconds to stop cleanly, as does the media service. [How EiN works](../start/how-ein-works.md#what-runs-beside-ein) says what each part is for; [The media service](../ems/index.md), which the Archive needs, and [The language model](../assistant/language-model.md), which the Assistant uses, cover the two optional ones.

### The files in `~/ein`

| Path                     | What it is                                                                                                                      | From               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `setup.sh`               | the install and update script                                                                                                   | ein/deploy         |
| `compose.yaml`           | EiN and its database: what every install runs                                                                                   | ein/deploy         |
| `compose.ems.yaml`       | the media service                                                                                                               | ein/deploy         |
| `compose.llm.yaml`       | the language model                                                                                                              | ein/deploy         |
| `compose.devices.yaml`   | the Devices module's sidecar                                                                                                    | ein/deploy         |
| `compose.nominatim.yaml` | the address lookup server                                                                                                       | ein/deploy         |
| `llm/`                   | the language model's chat template                                                                                              | ein/deploy         |
| `.env`                   | your options, settings and the passwords made at the install                                                                    | made by `setup.sh` |
| `compose.override.yaml`  | the options in `.env` as services                                                                                               | made by `setup.sh` |
| `src/`                   | the sources: `ems` with its option, and `core`, `db` and `module-devices` from any source but GitHub's `einhq`, which are built | made by `setup.sh` |
| `data/`                  | the data folder, when you kept the default                                                                                      | made by `setup.sh` |

Leave the files from ein/deploy as they are: the installer and every run of `setup.sh` update the folder with `git pull --ff-only`, which stops when a file you changed is in its way. What you want to change goes in `.env`, which git ignores.

### The data folder

`setup.sh` makes these folders in `EIN_DATA` on every run. EiN mounts the first four; the media service mounts none of them, and reaches the files of each request through EiN ([The media service](../ems/index.md#how-the-media-service-reaches-your-files)).

| Folder           | Mounted at                                                                    | What it holds                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `files`          | `/files`; read-only for the media service                                     | your originals                                                                                                   |
| `old`            | `/old`; read-only for the media service                                       | older originals                                                                                                  |
| `files-volatile` | `/files-volatile`                                                             | thumbnails and other renditions, which EiN can make again, unless `--volatile-dir` put them in another folder    |
| `llm`            | `/models` in the language model                                               | the model, downloaded at its first start, with `--llm`                                                           |
| `mqtt`           | `/data/mqtt` in the sidecar                                                   | with `--devices`, the broker's two accounts, hashed, and what the devices announced                              |
| `nominatim`      | `/var/lib/postgresql/16/main` in the address lookup server, a folder a region | with `--nominatim`, the region's map, imported at its first start; `EIN_NOMINATIM_DIR` puts it in another folder |
| `modules`        | `/modules-installed` in EiN                                                   | the installed modules, so they stay when EiN is updated or its container made again                              |
| `db`             | `/home/postgres/pgdata/data` in the database                                  | the database, unless `--db-dir` put it in another folder                                                         |

The data folder is its owner's alone: `setup.sh` gives it mode 700, so no other user on the machine reads your files. EiN and the sidecar run as the user `EIN_USER` in `.env` names, with no capabilities, and the folders they write, `files`, `files-volatile`, `modules` and `mqtt`, are that user's: under rootless podman, root in the container, which is your own user; under Docker, your user, or the user 65532 of EiN's images when root ran `setup.sh`. You back the files up, move and remove them as yourself.

The database's folder is `EIN_DB_DIR` in `.env`: `db` in the data folder, or the folder you gave `--db-dir`. `setup.sh` gives it to the database's own user before the database starts, so under rootless podman it belongs to one of your subordinate ids, and `ls` shows it only through `podman unshare`; under Docker it belongs to the image's postgres user. An installation whose `EIN_DB_DIR` is empty, from before the database moved into the data folder, keeps it in the volume `ein_db` in the container engine's storage. [Your data](data.md) explains what to back up and why the database and the data folder belong together.

The renditions' folder is `files-volatile` in the data folder, or the folder you gave `--volatile-dir`, which `EIN_VOLATILE_DIR` in `.env` then names. That one too gets mode 700, and the user EiN runs as owns it.

### `.env`

`setup.sh` writes `~/ein/.env` the first time it runs, readable by your user only. It is three things at once: compose reads it for the values in the compose files, EiN gets every line of it as its environment and the media service its `EMS_` lines and `TZ` alone, and `setup.sh` keeps your options in it. A fresh one looks like this:

```ini
# ~/ein/.env, as setup.sh writes it (without the comments it writes)
COMPOSE_PROJECT_NAME=ein
EIN_HOSTNAME=ripley
EIN_ENGINE=podman
EIN_EMS=0
EIN_LLM=0
EIN_GPU=1
EIN_DEVICES=0
MQTT_PORT=1883
MQTT_EIN_PASSWORD=9d41c7e2a05b38f61e8d2c74b09a5f3e6c18d27b4a9e05c3
MQTT_DEVICE_PASSWORD=4e7a1c9d02b5f83e6a1d7c40
STREAMS_PORT=1984
STREAMS_PASSWORD=0b7e3d91c46a28f5e1d09c7b3a6f2e84d5c1a9073b6e2f48
EIN_MODULES=""
EIN_DATA=/home/anna/ein/data
POSTGRES_PASSWORD=5c0d2e7a91f84b36a0e9c4d17b2f6385e1a9c07d4b2e8f13
EMS_KEY=a83f19c26d0e47b5928c1f6e3d7a04b9c5e2f18d6a3b7c90
TZ=Europe/Stockholm
INITIAL_ADMIN_PASSWORD=5e0c9a2f71b3d846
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

`setup.sh` then sets the options you gave in their own lines: `EIN_EMS`, `EIN_LLM`, `EIN_DEVICES`, `EIN_MODULES`, `EIN_BIND`, `EIN_HTTP_PORT`, `EIN_SSH_PORT`, `EIN_SOURCE`, `EIN_SOURCE_KEY`, `EIN_SOURCE_INSECURE`, `EIN_DB_DIR` and `EIN_VOLATILE_DIR`. With a Forgejo or a Gitea as the source it adds `CFG_MODULE_SOURCES`, `CFG_MODULE_SOURCES_KEY` with a token, and `CFG_MODULE_SOURCES_INSECURE` for a source over plain HTTP. When a port is taken, it changes `EIN_HTTP_PORT`, `EIN_SSH_PORT` or one of the sidecar's.

| Line                                                                                                     | What it is                                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `COMPOSE_PROJECT_NAME`                                                                                   | `ein` unless `--name` gave another, the compose project's name, which names its containers, network and volumes                                                                                                                                                                                                                                          |
| `EIN_HOSTNAME`                                                                                           | this machine's name, without its domain, which EiN's container takes: EiN shows the machine as the device of that name ([The machine as a device](../concepts/devices.md#cores-host-driver)). Written at the next run of an installation that lacks it                                                                                                   |
| `EIN_ENGINE`                                                                                             | `podman` or `docker`, the engine `setup.sh` picked at the install, or `--engine` named, and keeps to; see [Keep to one engine](#keep-to-one-engine)                                                                                                                                                                                                      |
| `EIN_EMS`, `EIN_LLM`                                                                                     | `1` when the media service or the language model is installed; `--ems`, `--no-ems`, `--llm` and `--no-llm` set them                                                                                                                                                                                                                                      |
| `EIN_DEVICES`, `MQTT_PORT`, `STREAMS_PORT`                                                               | `1` when the Devices module's sidecar is installed, which `--devices` and `--no-devices` set, and its ports: the broker's, 1883, which the devices reach, and the restreamer's API (1984); `setup.sh` moves one to the next free port when something else uses it                                                                                        |
| `EIN_NOMINATIM`, `EIN_NOMINATIM_REGION`, `EIN_NOMINATIM_DIR`, `NOMINATIM_MEMORY`                         | `1` when the address lookup server is installed and the region it has, which `--nominatim` and `--no-nominatim` set; its folder, `nominatim` in the data folder when empty; and its memory limit, `4g`                                                                                                                                                   |
| `MQTT_EIN_PASSWORD`, `MQTT_DEVICE_PASSWORD`, `STREAMS_PASSWORD`                                          | the passwords EiN (`ein`) and the devices (`device`) sign in to the broker with, and EiN's to the restreamer, random, made here. A change takes effect at the next `./setup.sh`; see [The installer's sidecar](../devices/index.md#the-installers-sidecar)                                                                                               |
| `EIN_GPU`                                                                                                | `1` when the first run found an NVIDIA card that `nvidia-smi` reaches, with a CDI spec in `/var/run/cdi/nvidia.yaml` or `/etc/cdi`. Set only then; see [The graphics card](../ems/gpu.md) for a card added later                                                                                                                                         |
| `EIN_MODULES`                                                                                            | the modules EiN installs at its start when they are missing, separated by spaces                                                                                                                                                                                                                                                                         |
| `EIN_DATA`                                                                                               | the data folder, chosen at the install with `--data` or at the question                                                                                                                                                                                                                                                                                  |
| `EIN_USER`                                                                                               | the user EiN and the sidecar run as, `uid:gid` in the container, who owns the folders they write in the data folder: `0:0` under rootless podman, your own under Docker. The first run of an installation that lacks it chooses it, and gives it what was written there as another user                                                                  |
| `POSTGRES_PASSWORD`                                                                                      | the database's password, random, made here                                                                                                                                                                                                                                                                                                               |
| `EMS_KEY`                                                                                                | the key EiN and the media service share, random, made here                                                                                                                                                                                                                                                                                               |
| `TZ`                                                                                                     | the machine's time zone, from `timedatectl`, `/etc/timezone` or `UTC`                                                                                                                                                                                                                                                                                    |
| `INITIAL_ADMIN_PASSWORD`                                                                                 | the `admin` account's first password, which EiN takes at its first start; changing it later does nothing. One made here, random, `setup.sh` prints at the end of every run until you delete the line, which you do once you have changed the password. One you chose at the install `setup.sh` removes, with the comment above it, once EiN has answered |
| `EIN_BIND`                                                                                               | the address the ports listen on: `0.0.0.0` for every address of the machine, `127.0.0.1` for the machine alone; `--bind` sets it                                                                                                                                                                                                                         |
| `EIN_HTTP_PORT`, `EIN_SSH_PORT`                                                                          | the ports on the machine for the Web UI and for SSH and SFTP, which `--http-port` and `--ssh-port` set; `setup.sh` moves one to the next free port when something else uses it while EiN is stopped                                                                                                                                                      |
| `CFG_EMS_URL`, `CFG_EMS_FILES_ADDRESS`                                                                   | a media service on another machine instead of `--ems`, with `EMS_KEY` the key of this EiN in its `ems.keys`; see [A media service on another machine](../ems/index.md#a-media-service-on-another-machine)                                                                                                                                                |
| `CFG_LLM_…`                                                                                              | the Assistant's settings for a hosted language model instead of `--llm`; see [The language model](../assistant/language-model.md)                                                                                                                                                                                                                        |
| `EIN_SOURCE`, `EIN_SOURCE_KEY`, `EIN_SOURCE_INSECURE`                                                    | where the sources are cloned from, and the token that reads them when they are private; `--source` sets them, and one on another host empties the token unless `EIN_SOURCE_KEY` gives a new one, and `--insecure-source` lets one be plain HTTP on another machine                                                                                       |
| `EIN_DB_DIR`                                                                                             | the database's folder, `db` in the data folder; `--db-dir` sets another. Empty keeps it in the volume `ein_db`                                                                                                                                                                                                                                           |
| `EIN_VOLATILE_DIR`                                                                                       | the renditions' folder when it is not `files-volatile` in the data folder; `--volatile-dir` sets it                                                                                                                                                                                                                                                      |
| `EIN_SUPERVISOR`, `EIN_UPDATE_AT`                                                                        | `1` when the [supervisor](supervisor.md) runs, which `--supervisor` and `--no-supervisor` set, and the time it updates each night every service that has a newer release, `04:00`, or `off`                                                                                                                                                              |
| `EIN_CORE_VERSION`, `EIN_DB_VERSION`, `EIN_EMS_VERSION`, `EIN_DEVICES_VERSION`, `EIN_SUPERVISOR_VERSION` | the release each service runs, which every run of `setup.sh` moves to the newest one GitHub has ([Updating](updating.md#how-updates-work)); the compose files name the images by them. Not written in an installation from another source, whose images are built here                                                                                   |
| `SUPERVISOR_KEY`, `EIN_SOCKET`, `EIN_SUPERVISOR_USER`, `EIN_SOCKET_GID`, `EIN_DEPLOY`                    | with the supervisor: the key EiN asks it with, random, made here; the container engine's socket it is given; the user it runs as, and under Docker the socket's group; and the path of `~/ein`, which it mounts at the same path                                                                                                                         |

The database's password and the media service's key are kept nowhere else. Without them the database cannot be reached, so copy `.env` with every backup. [Configuration files](../reference/config-files.md) has every file EiN reads.

### `compose.override.yaml`

Every `compose` command reads `compose.override.yaml` beside `compose.yaml` by itself, so a plain `podman compose up -d` starts the same services `setup.sh` does. `setup.sh` writes it from `.env` and the container engine on every run; do not edit it, as the next run writes over it. Under podman, with the media service, the model and a card, it reads:

```yaml
# ~/ein/compose.override.yaml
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

Under Docker the `restart: always` lines are left out.

[`CFG_LLM_CARD`](../reference/settings.md#cfg_llm_card), the Assistant's setting, tells EiN whether the model runs on the card (`card`) or the processor (`cpu`).

## Change the installation afterwards

| To change                                                                | Do this                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add or remove the media service or the language model                    | `~/ein/setup.sh --ems`, `--no-ems`, `--llm` or `--no-llm`. This is also an update: see [Updating](updating.md).                                                                                                                                           |
| Add or remove the Devices module's sidecar                               | `~/ein/setup.sh --devices` or `--no-devices`; see [Devices](../devices/index.md#install-it).                                                                                                                                                              |
| Add or remove the address lookup server                                  | `~/ein/setup.sh --nominatim <region>` or `--no-nominatim`; see [Look addresses up on a server of your own](../archive/places.md#look-addresses-up-on-a-server-of-your-own).                                                                               |
| Add a module EiN installs at its start                                   | `~/ein/setup.sh --module <name>`, or install it at once in **Settings → Modules**; see [Modules](modules.md).                                                                                                                                             |
| A setting of EiN or a module (`CFG_…`) or of the media service (`EMS_…`) | Add the line to `~/ein/.env`, then run `podman compose up -d` in `~/ein`. Most settings can instead be changed while EiN runs; see [Configuration](configuration.md).                                                                                     |
| The ports, or keep EiN to the machine                                    | `~/ein/setup.sh --http-port <port>`, `--ssh-port <port>` or `--bind <address>`, which also updates EiN; or change `EIN_HTTP_PORT`, `EIN_SSH_PORT` or `EIN_BIND` in `.env`, then `podman compose up -d`. See [Ports, HTTPS and remote access](network.md). |
| A container's memory limit                                               | Add `EIN_MEMORY=8g`, `EMS_MEMORY=20g` or `LLM_MEMORY=12g` to `.env`, then `podman compose up -d`; see [Performance and sizing](performance.md).                                                                                                           |
| The language model's model or image                                      | `LLM_GGUF_REPO`, `LLM_GGUF_FILE`, `LLM_IMAGE` and `LLM_CARD_RESERVE_MB` in `.env`; see [The language model](../assistant/language-model.md).                                                                                                              |
| The data folder                                                          | `EIN_DATA` in `.env` names it, but changing the line does not move your files; see [Your data](data.md).                                                                                                                                                  |

With the [supervisor](supervisor.md#the-services-on-settings--modules), **Settings → Modules** in EiN adds and removes these services too, and gives the address lookup server another region.

When a change does not take, `podman compose up -d --force-recreate` makes every container again. With Docker, write `docker compose` for `podman compose`.

Under podman-compose, a container that `podman compose up -d` makes again has no swap limit, which `setup.sh` gives each one: the media service's idle models then go to swap, and a search waits for them. `~/ein/setup.sh` makes the containers again with it.

Some of EiN's environment is set by `compose.yaml` and wins over a line in `.env`: `POSTGRES_URL`, `CFG_HTTP_PORT` and `CFG_SSH_PORT` (always 8080 and 2222 inside the container), the `ems` module's `CFG_EMS_URL` and `CFG_EMS_KEY` (from `EMS_KEY`), and the folder paths. For the media service, `EMS_PORT` and `EMS_KEY` are set the same way. `setup.sh` writes the `ems` module's `CFG_EMS_FILES_ADDRESS` into `compose.override.yaml` unless `.env` names one.

## Run EiN day to day

Run compose from `~/ein`, where it finds the project and its `.env`:

```bash
# on the machine EiN runs on, in ~/ein
podman compose ps                # what runs, and whether db and ems are healthy
podman compose logs -f core       # follow EiN's log; ems, llm or db for the others
podman compose restart core       # restart EiN alone
podman compose stop              # stop everything, keeping the containers
podman compose start             # start them again
podman compose down              # stop everything and remove the containers
podman compose up -d             # make the containers and start them
```

With Docker, write `docker compose` instead. `down` keeps the database and the data folder; the containers are made again by the next `up -d`. It does remove the log, and with it a random admin password a new EiN printed there; the first password `setup.sh` made stays in `.env` as `INITIAL_ADMIN_PASSWORD`.

> [!WARNING]
> `podman compose down -v` also deletes the volumes. With an empty `EIN_DB_DIR`, the volume `ein_db` is your database: every name, album, person, setting and account. Never add `-v` unless you mean to start from nothing.

EiN is down while it restarts, and a restart takes longer when there is a module to install. [Services and logs](services-logs.md) covers EiN's own logs and services, the ones inside the container, and [Health and status](monitoring.md) what to watch.

### Start EiN when the machine boots

Under Docker the containers come back with the Docker daemon, which starts with the machine on most systems, as long as you did not stop them yourself. When the daemon is not set to start at boot, `setup.sh` says so and lists `sudo systemctl enable docker`.

Under podman, `compose.override.yaml` gives every service `restart: always`, the policy podman's own `podman-restart.service` starts at boot. Under rootless podman that is a service of your user's, which runs at boot only when your user lingers, that is, when its services run without you being signed in. At the end of every run, `setup.sh` turns on both where your user may, and says so:

```text
Enabled podman-restart.service, which starts EiN's containers at boot
Enabled lingering for anna, so podman-restart.service runs at boot without a login
podman-restart.service waits at boot for the machine's network address, and ein-boot.service retries a container that does not start
ein-restart.service starts a container that podman could not restart after a crash
EiN starts again when the machine does.
```

Those two lines are four files in `~/.config/systemd/user`, or `/etc/systemd/system` for root's podman: `podman-restart.service.d/ein.conf`, `ein-boot.service`, `ein-restart.service` and its script `ein-restart.sh`. Podman gives the containers the machine's network address as it is when they start, so EiN waits for the address at boot, for a minute at most, and then starts without one. A machine that is never on a network starts EiN a minute later for it.

When the network comes later than that, as after a power cut with a router that is slow to start, EiN already answers on the machine itself, but the media service cannot reach its files yet. `ein-boot.service` waits for the network as long as it takes, then gives the containers the address without stopping them. When the machine has another network bridge by then, such as Docker's `docker0`, rootless podman may have given EiN that one's address: nothing outside the machine reaches EiN, and `ein-boot.service` restarts it once the network is there.

A container that cannot start at boot, because the graphics card or a disk is not ready yet or another program has its port, leaves the others running and within reach. `ein-boot.service` tries it again, at growing intervals, for about ten minutes. A container that still does not start then stays down until you start it with `podman compose up -d`.

`journalctl --user -b -t ein-boot` says what `ein-boot.service` did since the machine started, and why a container did not start.

When EiN or another service crashes, podman restarts its container at once. Rootless podman does not always manage to: the port may still be taken by what is left of the old container, and podman then leaves it down. `ein-restart.service` looks every 15 seconds for a container that podman could not restart, and tries to start it for up to ten minutes. A container you stopped yourself stays down. While `setup.sh` runs, as for a backup, `ein-restart.service` waits for it to end. `journalctl --user -t ein-restart` says what it started.

An update from **Settings**, and the nightly one, cannot write these files, since it runs in a container. When they may be missing on the machine, or from an older release, **Settings → Modules** says **Run setup.sh once on the machine**, with the command to run there. The notice goes away once you have.

What `setup.sh` may not do, it lists instead. Lingering often needs an administrator:

```text
EiN does not start again when the machine does until this has run:
  sudo loginctl enable-linger anna
Until then, start it after a reboot with: cd /home/anna/ein && podman compose up -d
```

Run what it lists once. After the next restart of the machine, `podman compose ps` in `~/ein` shows the containers up.

## Update and remove

Running the installer or `~/ein/setup.sh` again is the update: `~/ein` itself and the newest images of everything installed, downloaded and started again, every container made again from the new images, and a service you left out stopped and removed. `~/ein/setup.sh --only core` (or `ems`, `db`, `llm`, `devices`, `supervisor`) updates one service and leaves the others running. With the [supervisor](supervisor.md), **Settings → Modules** installs and updates the services too, and the supervisor updates them each night. [Updating](updating.md) explains what it touches and what it keeps.

There is no uninstall script. [Your data](data.md) says how to move EiN to another machine and how to remove it with its data.

## When something goes differently

The commands are written for podman; with Docker, write `docker compose`. [Install EiN](../start/install.md#when-something-goes-differently) covers the messages of a first install, and [Troubleshooting](troubleshooting.md) everything after.

| What you see                                                                                                                                                                   | What to do                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fatal: destination path '/home/anna/ein' already exists and is not an empty directory.`                                                                                       | `~/ein` exists but is not a clone of ein/deploy. Move it away, or install elsewhere with `--home`, or by answering the first question with another folder.                                                                                                             |
| `git pull` stops with a message about local changes, and nothing is installed, or `setup.sh: /home/anna/ein could not be brought up to date from …: git status there says why` | A file from ein/deploy in `~/ein` was changed. See what with `git -C ~/ein status`, put back the original with `git -C ~/ein checkout -- <file>`, and move the change into `.env`.                                                                                     |
| `setup.sh: EiN here runs under docker (EIN_ENGINE in .env); under podman it would be a second, empty EiN beside it. …`                                                         | `--engine` was given for the other engine. Run `./setup.sh` without it; see [Keep to one engine](#keep-to-one-engine).                                                                                                                                                 |
| `setup.sh: --data is chosen at the install, and the data folder here is /home/anna/ein/data`                                                                                   | The data folder is chosen once. Leave `--data` out; to put your files on another disk, see [Move the data folder to another disk](data.md#move-the-data-folder-to-another-disk).                                                                                       |
| `setup.sh: INITIAL_ADMIN_PASSWORD is shorter than 8 characters`, or `… holds a ' or a \, which .env cannot keep as they are: choose one without`                               | The password given in the environment does not do. Run again with another, or without `INITIAL_ADMIN_PASSWORD` to have one made. Nothing was started.                                                                                                                  |
| `No terminal to ask on: installing with the defaults and the options given, as --yes does.`                                                                                    | Not an error: the installer ran without a terminal, so it asked nothing. To answer its questions, run it at a terminal, or with `ssh -t` over SSH; or give what you want as options.                                                                                   |
| `setup.sh: EiN here runs under docker, which is not installed`                                                                                                                 | The engine `.env` keeps is gone from the machine. Install it again, or, to move to the other engine, see [Keep to one engine](#keep-to-one-engine): the database stays with the old one.                                                                               |
| `setup.sh: neither podman nor Docker is installed`                                                                                                                             | Install one, with its compose.                                                                                                                                                                                                                                         |
| `setup.sh: --module takes a module's name, such as archive: <name>`                                                                                                            | A module is given by its name, such as `archive`, in lower case. A repository address goes to `mod install` in EiN's terminal instead.                                                                                                                                 |
| `setup.sh: --module needs a name, such as archive`                                                                                                                             | `--module` was the last word of the command. Give the name after it.                                                                                                                                                                                                   |
| The download or the build stops with no space left on the device                                                                                                               | The container engine's storage is full, not necessarily your data folder. `podman system df` shows what takes the room there.                                                                                                                                          |
| `podman compose up` says a port is already in use                                                                                                                              | Something else listens on the port `.env` names, perhaps an EiN under the other engine (see [Keep to one engine](#keep-to-one-engine)). Stop it, or choose other ports in `.env`. `setup.sh` moves EiN to the next free port by itself, but only while EiN is stopped. |
| `setup.sh: 'podman compose' runs docker-compose here, which needs podman's socket: …`                                                                                          | Turn on podman's socket for your user with `systemctl --user enable --now podman.socket`, or install `podman-compose`, and run `setup.sh` again.                                                                                                                       |
| `setup.sh: podman's networks here give no names, which EiN needs to find its database: …`                                                                                      | podman uses its older network backend, CNI, without the `dnsname` plugin. Install the package the message names and run `setup.sh` again.                                                                                                                              |
| `setup.sh: the database of an earlier install is here, in /home/anna/ein/data/db, and its password was in the .env that is gone. …`                                            | `.env` is missing but the database is not. Put the old `.env` back, or, to start from nothing, remove the database with `podman unshare rm -rf ~/ein/data/db` (under Docker, `sudo rm -rf`).                                                                           |
| `setup.sh: the database of an earlier install is here, the volume ein_db, and its password was in the .env that is gone. …`                                                    | `.env` is missing but the database is not. Put the old `.env` back, or, to start from nothing, remove the database with `podman volume rm ein_db`.                                                                                                                     |
| `setup.sh: EiN did not answer at http://127.0.0.1:8080/ in 10 minutes: podman compose logs core`                                                                               | Read the log it names. `podman compose ps` shows whether `db` became healthy; EiN does not start before it.                                                                                                                                                            |
| EiN is up, but a new `CFG_` line in `.env` has no effect                                                                                                                       | Run `podman compose up -d --force-recreate` to make EiN's container again with it, and check that `compose.yaml` does not set the same variable itself (see [Change the installation afterwards](#change-the-installation-afterwards)).                                |
| `The Archive module needs the media service, which is not installed here: ./setup.sh --ems adds it.` at the end                                                                | The Archive is in `EIN_MODULES` but `EIN_EMS` is not `1`. Without the media service its photos, videos and documents are not analysed. Run `~/ein/setup.sh --ems`.                                                                                                     |
| After an update, a module is still the old version                                                                                                                             | `setup.sh` does not update modules, and EiN's start replaces only one it cannot run. Use **Update** in **Settings → Modules**; see [Modules](modules.md).                                                                                                              |

## Related pages

- [Install EiN](../start/install.md): the short path, and what to do first after it.
- [The graphics card](../ems/gpu.md): the NVIDIA driver, the container toolkit and the CDI spec.
- [Ports, HTTPS and remote access](network.md): reaching EiN from outside, behind a proxy.
- [Configuration](configuration.md) and [Environment variables](../reference/environment.md): every setting and where it is set.
- [Updating](updating.md) and [Your data](data.md): keeping EiN current, backing it up, moving and removing it.
- [Services and logs](services-logs.md) and [Troubleshooting](troubleshooting.md): when something is wrong.

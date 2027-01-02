# Staging and importing for administrators

This page is for the administrator who looks after the staging areas where everyone's uploads wait:
how they are laid out, the background work that reads and groups what arrives, how to plan an
import of tens of thousands of files, making and naming categories, and the `staging` command for
checking and repairing a person's staging area. How family members upload and sort is on
[Getting your photos in](importing.md) and [Sorting in staging](staging.md).

## What a staging area is

Every account has its own staging area in its home, `/home/<username>/staging`. Files wait there,
seen only by their owner, until the owner files them into an album or discards them. The Archive
module provides staging; without the `archive` module there is none (see [Modules](../admin/modules.md)).

```text
/home/helen/staging/
  files/<category>/…        the staged files, in any folders below a category
  albums/<category>/<slug>  the suggested albums (groups) for that category's files
  journal/<id>              one entry per decision
```

| Part                 | What it is                                                                                                                                                                                                                        |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `files/inbox`        | The default category, the one every staging area starts with. It is always there and cannot be removed; files shared from another app go here.                                                                                    |
| `files/<category>`   | Any other category, one folder each. Its name is its key and never changes. Its label is kept on the folder.                                                                                                                      |
| `albums/<category>/` | The groups the organizer suggests, as albums whose members are links to the staged files. It also holds the organizer's checkpoint, `.organizer`.                                                                                 |
| `journal/`           | Every decision: filing, discarding, removing copies, putting a file in a library photo's place, changing the groups and "not this album". Entries are never deleted; each is undone from the **Done** tab or with `staging undo`. |

Every directory of a staging area is mode `0700` and owned by the account, and `staging/` is marked
unlisted. Nobody else can open it, find it in a search or see it on the map, and the library's own
views (the Media page, the map, On this day, search) leave it out even for its owner until the
files are filed. The administrator passes every permission check, other people's staging
included, as root does; [Permissions in depth](../admin/permissions.md#a-folder-governs-what-is-under-it)
explains why the `0700` folder is enough. The background work runs with administrative access, so
it reads and processes staged files like any others.

EiN sets no limit on how much one person's staging area holds. Staged files take room on the same
disk as the library; `df` in the terminal shows the free space.

## When a staging area is set up

A new account has no staging area until one of these sets it up:

- the person opens **Staging** in the Web UI, or drops files on a page that uploads into
  staging;
- the `staging-organizer` service, which sets up every account's staging area once an hour;
- you, with `staging init`.

Someone who wants to copy files in over SFTP before opening **Staging** finds no
`/home/<username>/staging` yet. Have them open **Staging** once, or set it up for them:

```bash
# in EiN's terminal, as the administrator
staging init --user ruby
```

```text
ruby: 7 created, 0 repaired, 0 adopted, 0 moved, 0 groups, 0 relinked, 0 given back
```

`staging init` makes the directories with their modes and owner, marks `staging/` unlisted, sets its
`processing` to every family but `text` (so a staged file's text is read once it is filed), and
makes the Inbox. It also puts right what is out of place, moving each thing with every link to it
following, so albums and suggestions keep pointing at it:

| Found                                                  | What `staging init` does                                                    |
| ------------------------------------------------------ | --------------------------------------------------------------------------- |
| A folder directly under `files/`                       | Adopts it as a category named after it.                                     |
| A file directly in `files/`                            | Moves it into `files/inbox/unsorted/`, or the folder `--loose-batch` names. |
| A group directly in `albums/`                          | Moves it into `albums/inbox/`.                                              |
| A file an interrupted Undo left with the default owner | Gives it back to the person who filed it, private to them.                  |

A name already taken where something moves gets `-2`, `-3`. Run again, it finds nothing to do.

Only an administrator's run gives files back, and `--layout-only` does not. It goes by the record EiN
keeps of whose each file was when it was filed. Any other file of someone else's stays theirs; see
[Files that are someone else's](#files-that-are-someone-elses).

| Option                 | What it does                                                                                                                                                   |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--user <name>`        | Sets up that person's staging area. Without it, your own.                                                                                                      |
| `--all`                | Every account's.                                                                                                                                               |
| `--loose-batch <name>` | The Inbox folder that loose files of `files/` move into, instead of `unsorted`.                                                                                |
| `--idle-minutes <n>`   | Leaves a loose file of `files/` where it is when it changed within the last `n` minutes, so a copy still being written is not moved. The service passes `360`. |
| `--layout-only`        | Makes the directories and categories and moves nothing. The **Staging** page runs this.                                                                        |
| `--dry-run`            | Says what it would do and does none of it.                                                                                                                     |

## The work behind staging

Nothing in staging needs you to start it. Each step below is a pipeline that starts on its own
when files arrive or change, or a service that runs on a timer. All of them run in EiN's pipeline
engine, which [Processing and pipelines](../admin/processing.md) covers.

| Pipeline or service                                  | Starts when                                                                                                                                  | What it does                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `staging-unzip`                                      | A zip anywhere in a category has finished uploading                                                                                          | Expands it into the folder it lies in, as the zip's owner (`unzip -n --as-upload`, which freezes what `/etc/frozen-uploads` lists, as an upload), then removes it once the disk itself has every file. One zip at a time.                                                                                                                                                           |
| `staging-sidecars`                                   | A Google Takeout JSON or an XMP file lands in a category, or a file a paired XMP file names as a source, about 30 seconds after the last one | Pairs each sidecar with its photo or video (`media-sidecars`), which gives the picture its date, place and caption, and files what an XMP file names as the picture's sources under it as versions. One run at a time.                                                                                                                                                              |
| `media-ingest`, `media-interpret` and the media work | A file lands                                                                                                                                 | Checks whether it is an exact copy, which then waits unread; reads its metadata, then dates and places it; then the thumbnails, faces, fingerprints and the rest, through the [media service](../ems/index.md).                                                                                                                                                                     |
| `staging-organize`                                   | A category's files arrive, leave, move or are read, or someone asks for a run; held two minutes                                              | Plans the category's groups again where its files changed, and writes what differs (`staging organize`).                                                                                                                                                                                                                                                                            |
| `track-stage`                                        | A `.gpx` file lands anywhere in staging                                                                                                      | Writes it to the device it names, whose driver reads its points into the device's track, and moves the file to the track's `routes/`; one that names no device, or several, is marked `trackPending` and waits in its category for its owner.                                                                                                                                       |
| `gedcom-stage`                                       | A `.ged` file lands under `files/`                                                                                                           | Gives it the GEDCOM type where it is, in its category, where it waits for its owner to look it over and import it (`gedcom-import`, which moves it to `/archive/sources/genealogy/` and imports as the staging area's owner).                                                                                                                                                       |
| `staging-organizer` (service)                        | Every 15 minutes                                                                                                                             | Takes away what phones sent again, asks for an organizer run of each category that something waits for, and matches the groups due a match against the library's albums.                                                                                                                                                                                                            |
| `staging-organizer` (service)                        | Every hour                                                                                                                                   | Sets up every account's staging area and moves a file copied loose into `files/`, once nothing has changed on it for six hours, into `files/inbox/unsorted/` and gives back what an interrupted Undo left with the default owner (`staging init --all --idle-minutes 360`); and checks every duplicate finding against where its file is now (`staging duplicates --repair --all`). |

The organizer reads what changed since its last run and plans only that again. A run while
another is going folds into one more run, so a large upload does not queue thousands of them. A
category gets a full build on its first run and once a week.

Text in pictures and documents is the one piece of work that waits: it is read when a file is
filed, not while it is staged.

To see the work, look at the **Status** ([Health and status](../admin/monitoring.md)), or in the
terminal:

```bash
# in EiN's terminal
health
pipeline-instances -s failed staging-unzip
service-status staging-organizer
```

## Look at a person's staging area

`staging status` reads a staging area without changing it: per category, its media, its other
files (anything that is not a picture, video or recording), those still to be read (`indexing`),
those read whose date and place are still to be made out (`interpreting`), and those without a date.

```bash
# in EiN's terminal, as the administrator
staging status --user helen
```

Name categories after `status` to count only those, which is quicker when another is large, or add
`--list` for the categories alone, without counting.

```text
inbox: 1204 media, 37 other, 212 indexing, 40 interpreting, 18 undated
google-photos: 48210 media, 1391 other, 30544 indexing, 5120 interpreting, 66 undated
1 route(s) waiting for a device
1 family tree(s) waiting to be imported
```

A staging area that was never set up answers `helen: not initialized; run staging init`. With
`JSON_OUTPUT=1` the answer also holds the bytes, each category's organizer summary, the exact
copies by where their originals are, and how many files were filed and discarded.

Other commands that only read:

| Command                                      | What it shows                                                                               |
| -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `staging category <name> --user <name>`      | One category: what it is called and how many media it holds.                                |
| `staging journal [<category>] --user <name>` | The decisions, newest first, 50 a page, with the totals filed and discarded.                |
| `staging detect --user <name>`               | What the newest folders in the Inbox look like: a Google export, scans, a phone and so on.  |
| `staging duplicates --counts --user <name>`  | How many copies and look-alikes the staging area holds, by where the originals are.         |
| `staging check --user <name>`                | What breaks the layout's rules (see [Put a staging area right](#put-a-staging-area-right)). |

## Plan a large import

A browser upload suits a few thousand files. For a whole Google Takeout, a scanned collection or
years of a phone's pictures, copy the files in over SFTP and let EiN work through them.

1. **Check the disk.** Run `df`. The files need their own size, and a zip needs room for what it
   holds and a tenth more while it is expanded. A zip that does not fit is left as it is.
2. **Make a category for the source.** On the **Staging** page this is **New category** in the
   header; in the terminal, as the person or for them:

   ```bash
   # in EiN's terminal
   staging category google-photos --create --label 'Google Photos' --user helen
   ```

   The category's **Info** tab shows the folder to copy into over SFTP.
3. **Copy the files into the category's folder**, never into `files/` itself. Keep a folder above
   the event folders: a folder's name becomes a suggested album only when it lies two or more
   levels below the category.

   ```bash
   # on your own computer
   scp -P 2222 takeout-001.zip takeout-002.zip helen@ein.local:/home/helen/staging/files/google-photos/
   ```

   Zips can go in as they are: each is expanded where it lands, and the parts of one Takeout fill
   one tree. [Getting your photos in](importing.md#copy-files-in-over-sftp) has the
   details the person copying needs, and [SSH and SFTP](../shell/ssh-sftp.md) the connection.
4. **Let it run.** `staging status --user helen` shows how many files are still being read. The
   **Status** reads **Catching up** while work waits and gets done. A file that is an exact copy
   of one its owner can already open is recorded as a copy and processed no further, so a second
   copy of an export costs little.
5. **Sort.** The groups appear on the category's **Sort** tab as the files are read; its owner
   files them as [Sorting in staging](staging.md) describes.

> [!TIP]
> One category per source keeps an export's files together, so its owner sorts it on its own. A
> source already copied into the Inbox can be moved into a category of its own afterwards, with
> **Move to category…** on the **Files** tab or `staging move`.

How fast the work goes depends on the machine and the graphics card; see
[Performance and sizing](../admin/performance.md).

## Make, rename and remove categories

A category is a name and a folder, `files/<name>`; every category's files are grouped, dated and
processed the same way. The Web UI makes, renames and removes categories, and so does
`staging category`. A person may change their own categories; an administrator may change anyone's
with `--user`.

| Option           | What it does                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `--create`       | Makes the category. Its name is lowercase letters, digits and dashes, at most 48 characters.     |
| `--label <text>` | The name the pages show, **Name** in the Web UI. Without it a new category is labelled its name. |
| `--remove`       | Removes it. Only an empty category other than the Inbox can be removed.                          |

Without an option it shows the category and changes nothing.

```bash
# in EiN's terminal
staging category box-3 --create --label 'Box 3' --user helen
staging category box-3 --label 'Box 3, the slides' --user helen
```

```text
box-3: Box 3; 0 media, created
box-3: Box 3, the slides; 0 media, changed label
```

## Put a staging area right

`staging check` lists what breaks the layout's rules and changes nothing. It checks up to 20,000
of the groups' links.

```bash
# in EiN's terminal, as the administrator
staging check --user helen
```

```text
0 problem(s); 3120 link(s) checked
```

Each problem is a line `<code>: <path>: <detail>`:

| Code             | What it means                                                            |
| ---------------- | ------------------------------------------------------------------------ |
| `missing`        | A directory of the layout is not there.                                  |
| `not-directory`  | Something other than a directory stands where one should be.             |
| `mode`, `owner`  | A directory has another mode than `0700`, or another owner.              |
| `not-unlisted`   | `staging/` is not marked unlisted, so the library's views would show it. |
| `processing`     | `staging/` wants other processing than staging's, such as text.          |
| `loose-entry`    | Something lies directly in `files/` or `albums/`.                        |
| `no-inbox`       | The Inbox category is missing.                                           |
| `orphan-albums`  | A folder of groups has no category.                                      |
| `cross-category` | A group links to a file outside its own category.                        |
| `dangling-link`  | A group links to nothing.                                                |

`staging init --user <name>` puts right all but the two kinds of link. A group's broken links are
put right by the next full organizer run, which you can start at once:

```bash
# in EiN's terminal, as the administrator
staging organize inbox --user helen --full
```

Other repairs, each for one person with `--user` or, where marked, everyone with `--all`:

| Command                                   | When to use it                                                                                                                                                                                                                   |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `staging organize [<category>…] --full`   | The groups look wrong or stale. Plans the whole category again instead of what changed. `--dry-run` says what it would do. `--all` for everyone.                                                                                 |
| `staging organize [<category>…] --queue`  | Asks the pipeline for a run instead of running one here.                                                                                                                                                                         |
| `staging duplicates --repair`             | Copies are marked against the wrong original after files were moved outside staging. The service does this every hour. `--all` for everyone.                                                                                     |
| `staging duplicates --refresh [<folder>]` | Files have no duplicate finding. Has each one checked again, 5,000 a call; `--force` checks every file, `--dry-run` counts them.                                                                                                 |
| `media-sidecars <folder>`                 | Sidecars were not paired, for example because the `staging-sidecars` run failed. A second run finds nothing to do.                                                                                                               |
| `media-scan /home/<name>/staging/files`   | Files stay unread after a crash, with the media service answering and nothing waiting. Announces the files that miss work. Run it only when the engine is idle: while work waits, it announces again what is already on its way. |

## Files that are someone else's

A person can neither file nor discard a staged file that is not theirs. One gets there when:

- they undo a filing made with archive 0.22.22 or earlier, which kept no record of whose the files
  were, into an album that belonged to the default owner. Undo then tells them to ask you;
- you, or a program running as the administrator, put it there;
- they moved a picture there that they may change but do not own.

EiN does not tell these apart, so it is your decision. Look at what there is, then give it to them:

```bash
# in EiN's terminal, as the administrator
staging-owner-repair --user ruby --verbose
staging-owner-repair --user ruby --apply
```

Each file becomes theirs and private to them, with what is stored under it, such as its thumbnails.
Without `--user` it goes through every staging area. A file that also has a name outside staging (a
hard link) stays as it is. If only some of the files are theirs to have, give those with
`chown -r ruby <file>` instead.

It ran once by itself, for everyone, [after the update](../admin/updating.md#repairs-after-an-update)
that brought it: up to archive 0.22.21, undoing a new album left its photos with the default owner.

## Act for another person

`--user <name>` makes any `staging` subcommand act on that person's staging area, which only an
administrator may; a member of the `sudo` group must first elevate with **Administer…** in the
account menu, or `admin` in the terminal ([Permissions in depth](../admin/permissions.md#administrators)).
`--all` works only for `init`, `organize`, `match` and `duplicates --repair`; any other subcommand
answers, for example, `staging status: --all is only for init, organize, match and duplicates
--repair; name one user with --user`.

A decision you make in someone's staging area, such as `staging discard` or `staging promote`, goes
into their journal and shows on their **Done** tab, where they can undo it, and so can you:

```bash
# in EiN's terminal, as the administrator
staging journal inbox --user helen --limit 10
staging undo 01JA2B3C4D5E6F7G8H9J0K1M2N --user helen
```

A filing is undone by the [audit trail](../admin/monitoring.md#the-activity-tab), which says what it changed and which
nobody can edit, so you can undo one whole for someone else. The answer names what stays as somebody
left it since: `(sharing)` or `(owner)` after a path is who can see the file, or whose it is.

A discard is undone by the audit trail as well. The files lie in the trash of whoever discarded them,
so one you made comes out of your trash, and only an administrator can undo it. One the person made
themselves comes out of theirs, and is undone with their rights.

If the person has let others write in their staging area, one of those can file or discard from it too. You
cannot undo such a decision as an administrator, since your rights go further than those of whoever
made it, and EiN answers:

```
staging undo: 01JA2B3C4D5E6F7G8H9J0K1M2N: it was made by neither helen nor an administrator, so no administrator's rights undo it: helen can, as far as their own go
```

The person can undo it themselves on their **Done** tab. Where their rights fall short, move the files
back with `mv` once you have looked at them. Members of the `sudo` group count as administrators here.

A filing or a discard made with archive 0.22.23 or earlier, and every other decision, is undone by its journal
entry instead. The journal lies in their home, where they can change it. Archive 0.22.23 also kept a record of its own
of what each filing did, and EiN undoes such a filing with your rights only while the entry still matches
it. Any other, such as one made with archive 0.22.22 or earlier, is undone with their rights alone, and
so are changes to the groups. Such a discard comes only out of their trash or your own: for another, EiN names
the trash, and whoever's it is can restore the files on their Trash page. When that is not enough, the undo changes nothing and answers, for example:

```
staging undo: 01JA2B3C4D5E6F7G8H9J0K1M2N: helen may not move these files: the server has no record of what this entry was made as, …
```

Look at every file it would move before you go on, since the entry may ask for pictures that were
never theirs. The answer names three; `JSON_OUTPUT=1 staging undo …` names them all. For those that
were theirs:

1. Move each back to where it was staged, with `mv`. The entry says where: `cat
   /home/helen/staging/journal/01JA2B3C4D5E6F7G8H9J0K1M2N`.
2. Give them to the person: `staging-owner-repair --user helen --verbose`, then with `--apply`.
3. Run `staging undo` again, which puts the suggested groups back. An album left empty that they may
   not change stays; delete it yourself.

Undo may also answer "the files are back, but their own sharing could not be set again: look at who
can see them". That happens for a file that archive 0.22.23 or earlier filed by a path through a link
in staging: it is still shared as the album is. Set who sees it with `access-set`, at the path the
link leads to.

What is undone with their rights needs their account: when it is disabled, enable it with
`user-enable helen` while you undo.

Removing copies is the owner's alone: the copies go to the trash of whoever runs it, so `staging
dedupe` for someone else answers `staging dedupe: staging dedupe moves copies to your own trash: run it as helen`.

[Archive commands](commands.md#staging) lists every subcommand and option.

## When something goes differently

**A person's `/home/<name>/staging` does not exist.** Their staging area is not set up yet. Run
`staging init --user <name>`, or have them open **Staging** once.

**Filing answers "nothing was filed: … cannot be moved, as you may not change …".** The photo or
folder it names is someone else's. [Give it to them](#files-that-are-someone-elses). When it is theirs already, its mode keeps them from
changing it: `chmod u+rwx` on the folder puts that right.

**A zip is still a zip.** Look at the failed `staging-unzip` runs with
`pipeline-instances -s failed staging-unzip` and `pipeline-status <id>`. The step's error says why:
`not enough space: …` when the disk lacks room for what it holds and a tenth more, `refusing entry
'…': it would land outside …` for an unsafe archive, `… is a softlink, which unzip does not follow`
when a folder the zip fills is a softlink, or `a file of another size is there` when a file of
that name is in the folder already. Free space or move the clashing file, then expand it
by hand as its owner, as the pipeline does: `runas <name> unzip --as-upload -d <folder> <zip>` goes
on where the last run stopped, freezing what the run would have, and `-o` writes over the files
there.

**Files stay "waiting to be prepared" for hours.** A large import takes hours. If `staging status` shows
the `indexing` and `interpreting` counts not going down at all, see whether the media service answers
([The media service](../ems/index.md)) and whether the **Status** says **Stuck**.

**The Sort tab stays at "No groups yet" though the files are read.** Ask for a run with
`staging organize <category> --user <name> --queue`; it answers `helen/inbox: run asked for at …`.
If no groups come, run it here without `--queue` to see its answer or its error, and look at
`service-status staging-organizer`.

**Scans show the day they were scanned.** The scanner is not registered as a camera with **Scanner
or digitizer** turned on; see [Cameras](cameras.md#clocks-time-zones-and-scanners). Saving that
setting dates the files already linked to it again.

**An export's sidecars were not paired.** Look at the failed runs with
`pipeline-instances -s failed staging-sidecars`, then run `media-sidecars` on the folder.

**A person left with files in staging.** Deleting an account deletes its home, staging included;
see [Accounts and groups](../admin/accounts.md#delete-an-account). File or move what should be kept first.

## Related pages

- [Getting your photos in](importing.md): every way in, for the people uploading.
- [Sorting in staging](staging.md): categories, groups and filing.
- [Duplicates](duplicates.md): exact copies and look-alikes.
- [Processing and pipelines](../admin/processing.md): the engine the staging work runs in.
- [The media service](../ems/index.md): the service that reads and processes the files.
- [Permissions in depth](../admin/permissions.md): why staging stays private.
- [Archive commands](commands.md#staging): the `staging` command in full.

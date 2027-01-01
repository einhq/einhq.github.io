<!-- Written by tools/reference.ts from `docs commands` on a running EiN: make reference, never by hand. -->

# Archive commands

The commands the archive module adds. They are there once the module is installed. 172 of them, by name. Every command also says this with `--help`; [Commands](../reference/commands.md) explains how to read an entry.

[album](#album) · [album-cover](#album-cover) · [album-device-add](#album-device-add) · [album-device-list](#album-device-list) · [album-device-rm](#album-device-rm) · [album-profile](#album-profile) · [album-random](#album-random) · [album-rename](#album-rename) · [album-span](#album-span) · [album-stack](#album-stack) · [album-stack-repair](#album-stack-repair) · [anniversaries](#anniversaries) · [archive-bridge](#archive-bridge) · [archive-parse](#archive-parse) · [assign-faces](#assign-faces) · [assign-speakers](#assign-speakers) · [auto-album-assign](#auto-album-assign) · [auto-album-cluster](#auto-album-cluster) · [camera](#camera) · [camera-clip](#camera-clip) · [camera-cover](#camera-cover) · [camera-create](#camera-create) · [camera-device](#camera-device) · [camera-faces](#camera-faces) · [camera-info](#camera-info) · [camera-link](#camera-link) · [camera-list](#camera-list) · [camera-match](#camera-match) · [camera-relink](#camera-relink) · [camera-remove-owner](#camera-remove-owner) · [camera-rename](#camera-rename) · [camera-scan](#camera-scan) · [camera-set-owner](#camera-set-owner) · [camera-timeline](#camera-timeline) · [camera-update](#camera-update) · [camera-usage](#camera-usage) · [cluster-faces](#cluster-faces) · [cluster-voices](#cluster-voices) · [cover-repair](#cover-repair) · [dayinhistory](#dayinhistory) · [detect-faces](#detect-faces) · [duplicates](#duplicates) · [events-anniversaries](#events-anniversaries) · [exif-interpret](#exif-interpret) · [face-add](#face-add) · [face-confirm](#face-confirm) · [face-crops-repair](#face-crops-repair) · [face-crops-scan](#face-crops-scan) · [face-doubt](#face-doubt) · [face-merge](#face-merge) · [face-profiles-repair](#face-profiles-repair) · [face-rematch](#face-rematch) · [face-remove](#face-remove) · [face-reset](#face-reset) · [face-set-box](#face-set-box) · [face-track-repair](#face-track-repair) · [file-set-description](#file-set-description) · [file-set-orientation](#file-set-orientation) · [file-set-photographer](#file-set-photographer) · [file-set-position](#file-set-position) · [file-set-speaker](#file-set-speaker) · [file-set-time](#file-set-time) · [find-within](#find-within) · [gedcom-import](#gedcom-import) · [gedcom-read](#gedcom-read) · [gedcom-stage](#gedcom-stage) · [geocode-files](#geocode-files) · [geocode-location](#geocode-location) · [geocode-position](#geocode-position) · [geocode-status](#geocode-status) · [gpx-info](#gpx-info) · [hello](#hello) · [highlights](#highlights) · [label-model](#label-model) · [latest](#latest) · [location-link-media](#location-link-media) · [location-list](#location-list) · [location-locate](#location-locate) · [location-region](#location-region) · [location-rename](#location-rename) · [location-timeline](#location-timeline) · [location-update](#location-update) · [look-alike-repair](#look-alike-repair) · [media-details](#media-details) · [media-heal](#media-heal) · [media-resolve-time](#media-resolve-time) · [media-scan](#media-scan) · [media-sidecars](#media-sidecars) · [members-album](#members-album) · [merge-duplicates](#merge-duplicates) · [news-albums](#news-albums) · [onthisday-media](#onthisday-media) · [parse-eval](#parse-eval) · [person](#person) · [person-add-event](#person-add-event) · [person-check](#person-check) · [person-children](#person-children) · [person-cover](#person-cover) · [person-create](#person-create) · [person-detach](#person-detach) · [person-discard](#person-discard) · [person-faces](#person-faces) · [person-family-tree](#person-family-tree) · [person-fixup](#person-fixup) · [person-graph](#person-graph) · [person-how-related](#person-how-related) · [person-info](#person-info) · [person-list](#person-list) · [person-merge](#person-merge) · [person-name](#person-name) · [person-prune](#person-prune) · [person-relatives](#person-relatives) · [person-remove](#person-remove) · [person-remove-home](#person-remove-home) · [person-rename](#person-rename) · [person-set-home](#person-set-home) · [person-set-parent](#person-set-parent) · [person-set-partner](#person-set-partner) · [person-stats](#person-stats) · [person-timeline](#person-timeline) · [person-unknown](#person-unknown) · [person-update](#person-update) · [person-voices](#person-voices) · [phone-category-repair](#phone-category-repair) · [phone-uploads](#phone-uploads) · [raw](#raw) · [regenerate-face-crops](#regenerate-face-crops) · [search-album](#search-album) · [search-camera](#search-camera) · [search-document](#search-document) · [search-location](#search-location) · [search-media](#search-media) · [search-people](#search-people) · [search-track](#search-track) · [see-speakers](#see-speakers) · [source-add](#source-add) · [source-list](#source-list) · [source-rm](#source-rm) · [staging](#staging) · [staging-hold](#staging-hold) · [staging-link-repair](#staging-link-repair) · [staging-owner-repair](#staging-owner-repair) · [subcluster-faces](#subcluster-faces) · [subcluster-voices](#subcluster-voices) · [subject-camera](#subject-camera) · [subject-location](#subject-location) · [subject-person](#subject-person) · [subjects-in](#subjects-in) · [takeout-album](#takeout-album) · [takeout-album-repair](#takeout-album-repair) · [timeline](#timeline) · [timeline-facets](#timeline-facets) · [track-append](#track-append) · [track-home](#track-home) · [track-import](#track-import) · [track-list](#track-list) · [track-mark](#track-mark) · [track-move](#track-move) · [track-places](#track-places) · [track-read](#track-read) · [track-stage](#track-stage) · [track-trips](#track-trips) · [track-update](#track-update) · [track-weather](#track-weather) · [trip-album](#trip-album) · [trip-edit](#trip-edit) · [trip-list](#trip-list) · [user-set-person](#user-set-person) · [video-faces-repair](#video-faces-repair) · [voiceprint-file](#voiceprint-file) · [weather](#weather) · [weather-forecast](#weather-forecast) · [weather-photo](#weather-photo)

## A

### `album`

Manage albums (create, info, list, set, add or move files, undo making one)

<small>reads only</small>

```text
album [--name=<string>] [--access=<string>] [--create] [--link] [--description=<string>] [--cover=<string>] [--limit=<string>] [--cursor=<string>] [--uncounted] <subcommand> [<path>] <files>...
```

| Argument       | What it is                                                                                                                                                                       |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<subcommand>` | create \| info \| list \| set \| add \| move \| undo.                                                                                                                            |
| `[<path>]`     | album path; create without one makes it in the library, at the slug of its --name; undo: an album you made with add or move --create, whose files go back to where they were.    |
| `<files>...`   | add: the files to put in the album: linked, or moved there out of staging (without --link); move: the files or links to move into the album; info: more albums, up to 50 in all. |

| Option                   | What it does                                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `--name=<string>`        | create, add or move --create: the album display name (defaults to the slug)                                                    |
| `--access=<string>`      | create, add or move --create: who has access to it (default, private, shared, everyone; default: as your new albums are)       |
| `--create`               | add, move: make the album first when it is not there, or at the next free number when an album of another name than --name is. |
| `--link`                 | add: link staged files too, which stay in staging; others see them in the album once they are filed.                           |
| `--description=<string>` | album description (create)                                                                                                     |
| `--cover=<string>`       | cover media path (create)                                                                                                      |
| `--limit=<string>`       | albums per list page (max 1000)                                                                                                |
| `--cursor=<string>`      | list: the last name of the page before (pages are in the store's name order)                                                   |
| `--uncounted`            | list: leave out how many members each album has, which is quicker.                                                             |

```bash
album info /archive/albums/Exempelalbum_2019
album info /archive/albums/Exempelalbum_2019 /archive/albums/Sommar_2020
album create --name 'Nytt exempelalbum'
album set /archive/albums/Exempelalbum_2019 spanStart 2019-05-30
album set /archive/albums/Exempelalbum_2019 next /archive/albums/Exempelalbum_2020
album create /archive/albums/Stugan --name 'Stugan' --access private
album add /archive/albums/Sommar_2020 /home/anna/staging/files/inbox/upload-2026-10-01/IMG_0001.jpg --create --name 'Sommar 2020'
album add /archive/albums/Sommar_2020 /home/anna/staging/files/inbox/upload-2026-10-01/IMG_0002.jpg --link
album move /archive/albums/Sommar_2020 /archive/albums/Exempelalbum_2019/IMG_0412.jpg /archive/albums/Exempelalbum_2019/IMG_0413.jpg
album undo /archive/albums/Sommar_2020
```

With `JSON_OUTPUT=1`: for `info`, each album's list row with its id, cover, neighbours in a series and child count, a suggested album's parts and candidate albums, and the paths that name none (AlbumInfoAnswer); for `list`, the albums under a root, a suggested album's with what staging decides it by and its best match (AlbumListResult); for `add`, the files linked and moved and where each now files, whether it made the album, and the staging journal entries that undo the moves (AlbumAddResult); for `move`, each file moved and where it now is, the links removed, and what was already there or did not move (AlbumMoveResult); for `undo`, how many files went back and links were taken out, whether the album is gone, and what stayed (AlbumUndoResult); for `set` of a name or description, where the album is, which is another path when its name changed (AlbumSetResult); for `create`, where it is (AlbumCreateAnswer).

### `album-cover`

Give an album without a cover a random one of its own pictures (coverPhoto softlink)

<small>changes things</small>

```text
album-cover [--all] [--stale] [--limit=<number>] [--verbose] <album>
```

| Argument  | What it is              |
| --------- | ----------------------- |
| `<album>` | album path (repeatable) |

| Option             | What it does                                                                            |
| ------------------ | --------------------------------------------------------------------------------------- |
| `--all`            | every album in the tree but the staging suggestions.                                    |
| `--stale`          | only albums that have no cover yet (the default; accepted for symmetry with album-span) |
| `--limit=<number>` | stop after this many albums.                                                            |
| `--verbose`        | print each album as it is written.                                                      |

```bash
album-cover /archive/albums/Exempelalbum_2019
album-cover --all --stale --limit 50
```

With `JSON_OUTPUT=1`: how many albums were scanned, covered and passed over, the albums that failed, and each album covered with its new cover.

### `album-device-add`

Put devices on an album's list, whose tracks its map draws.

<small>changes things</small>

```text
album-device-add <album> <device>...
```

| Argument      | What it is                                             |
| ------------- | ------------------------------------------------------ |
| `<album>`     | the album.                                             |
| `<device>...` | devices: a name, a path under /dev, or a track of one. |

```bash
album-device-add /archive/albums/Exempelalbum_2019 sailboat
album-device-add /archive/albums/Exempelalbum_2019 /dev/sailboat
```

### `album-device-list`

The devices whose tracks an album's map draws: those the cameras of its media are linked to and those added by hand, and the devices of its media taken off the list.

<small>reads only</small>

```text
album-device-list <album>
```

| Argument  | What it is                     |
| --------- | ------------------------------ |
| `<album>` | the album, or a folder in one. |

```bash
album-device-list /archive/albums/Exempelalbum_2019
JSON_OUTPUT=1 album-device-list /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: each listed device's path, name and tracks, whether cameras of the album's media are linked to it (and how many of the media they took) or it was added by hand; and the devices of its media taken off the list.

### `album-device-rm`

Take devices off an album's list, whose tracks its map draws.

<small>changes things</small>

```text
album-device-rm <album> <device>...
```

| Argument      | What it is                                             |
| ------------- | ------------------------------------------------------ |
| `<album>`     | the album.                                             |
| `<device>...` | devices: a name, a path under /dev, or a track of one. |

```bash
album-device-rm /archive/albums/Exempelalbum_2019 sailboat
album-device-rm /archive/albums/Exempelalbum_2019 /dev/sailboat
```

### `album-profile`

Build the profile staging matches suggested groups against, beside each library album as its .profile: its members' times, days, places and people, and the pictures that stand for it.

<small>changes things</small>

```text
album-profile [--all] [--stale] [--force] <album>...
```

| Argument     | What it is                                               |
| ------------ | -------------------------------------------------------- |
| `<album>...` | library albums to profile; anything else is passed over. |

| Option    | What it does                                                            |
| --------- | ----------------------------------------------------------------------- |
| `--all`   | every library album, a page at a time.                                  |
| `--stale` | with --all: only albums with no profile, or one not checked for a week. |
| `--force` | build again even when the members are as they were.                     |

```bash
album-profile /archive/albums/Exempelalbum_2019
album-profile --all
album-profile --all --stale
```

With `JSON_OUTPUT=1`: how many albums were looked at, how many profiles were written, already current and passed over, how long it took, and the albums that failed (AlbumProfileResult).

### `album-random`

The path of one album somebody made, at random.

<small>reads only</small>

```text
album-random
```

### `album-rename`

Give an album another slug, moving every link to it along (its photos in other places, covers, neighbours in a series)

<small>changes things</small>

```text
album-rename [--slug=<string>] [--all] [--dry-run] [--verbose] [<album...>]
```

| Argument       | What it is                                                          |
| -------------- | ------------------------------------------------------------------- |
| `[<album...>]` | path of an album of the library, or its slug under /archive/albums. |

| Option            | What it does                                                                            |
| ----------------- | --------------------------------------------------------------------------------------- |
| `--slug=<string>` | the new slug, written as Capital_Underscore (default: derived from the name it has now) |
| `--all`           | every album whose slug is not Capital_Underscore, instead of the albums named.          |
| `--dry-run`       | report what would change without changing anything.                                     |
| `--verbose`       | list each link too.                                                                     |

```bash
album-rename /archive/albums/Sommar_2020 --slug Sommaren_I_Exempelby
album-rename --all --dry-run
```

With `JSON_OUTPUT=1`: RenameAnswer: each album renamed, its old and new path, how many links followed, how many of those took the new slug as their name, and what else kept its path; with --dry-run, what would change.

### `album-span`

Write an album's time span (timeStart/timeEnd/mediaCount) onto the album node: its media's, widened to the days set by hand (spanStart/spanEnd) and to its trip.

<small>changes things</small>

```text
album-span [--all] [--stale] [--limit=<number>] [--verbose] [--dry-run] <album>
```

| Argument  | What it is              |
| --------- | ----------------------- |
| `<album>` | album path (repeatable) |

| Option             | What it does                                              |
| ------------------ | --------------------------------------------------------- |
| `--all`            | every album in the tree but the staging suggestions.      |
| `--stale`          | only albums that have no span yet.                        |
| `--limit=<number>` | stop after this many albums.                              |
| `--verbose`        | print each album as it is written.                        |
| `--dry-run`        | answer each album's span and its media's without writing. |

```bash
album-span /archive/albums/Exempelalbum_2019
album-span --all --stale
album-span --dry-run /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: how many albums were scanned and updated, the albums that failed, and each written album (each scanned one with --dry-run): its span, media count, first and last capture, and the hand-set ends still in force.

### `album-stack`

Reconcile album-local stacks of consecutive, perceptually similar photos.

<small>changes things</small>

```text
album-stack [--all] [--dry-run] [--threshold=<number>] [--max-gap-seconds=<number>] [--limit=<number>] [--verbose] <action> <album> <file>
```

| Argument   | What it is                                                           |
| ---------- | -------------------------------------------------------------------- |
| `<action>` | refresh, front, separate, allow, stack or unstack.                   |
| `<album>`  | album path.                                                          |
| `<file>`   | member path for front/separate/allow/unstack; two or more for stack. |

| Option                       | What it does                                                        |
| ---------------------------- | ------------------------------------------------------------------- |
| `--all`                      | refresh every album but the staging suggestions.                    |
| `--dry-run`                  | report without writing manifests or links.                          |
| `--threshold=<number>`       | minimum cosine of adjacent photos' SSCD fingerprints (default 0.75) |
| `--max-gap-seconds=<number>` | maximum adjacent capture-time gap (default 10)                      |
| `--limit=<number>`           | stop after this many albums.                                        |
| `--verbose`                  | print one line per album.                                           |

```bash
album-stack refresh /archive/albums/Exempelalbum_2019 --dry-run -v
album-stack front /archive/albums/Exempelalbum_2019 /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: refresh: how many albums were scanned and changed, stacks and stacked photos, the albums that failed, and per album its manifest; the others: the album and member acted on.

### `album-stack-repair`

Take out of photos' stack folders the links to photos not everyone who sees the front photo may read, and give the folders the owner and access of their photo.

<small>administrators only · reads only</small>

```text
album-stack-repair [--apply] [--verbose]
```

| Option      | What it does                       |
| ----------- | ---------------------------------- |
| `--apply`   | change them (default is a dry run) |
| `--verbose` | name each folder and link.         |

```bash
album-stack-repair
album-stack-repair --apply
```

With `JSON_OUTPUT=1`: how many stack folders in photos it looked at, how many folders it gave, or would give, the access of their photo, how many links it removed, or would remove, as they name a photo not everyone who sees the front may read, how many folders it left as they hold something album-stack did not make, and how many failed. The links in the folders stay the administrator's, but for those to hidden media, which take its access.

### `anniversaries`

Birthdays, memorials and wedding anniversaries around a day, nearest first, with the age or years married.

<small>reads only</small>

```text
anniversaries [--today=<string>] [--days-ahead=<string>] [--days-past=<string>] [--limit=<string>] [--kind=<string>] [--people=<path>]
```

| Option                  | What it does                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| `--today=<string>`      | the day to look around, YYYY-MM-DD (default today in EiN's time zone)                                        |
| `--days-ahead=<string>` | days after it to look at (default 30)                                                                        |
| `--days-past=<string>`  | days before it to look at (default 0)                                                                        |
| `--limit=<string>`      | at most this many (default 12)                                                                               |
| `--kind=<string>`       | only these, separated by commas: birthday, death, anniversary (death is a memorial, anniversary a wedding's) |
| `--people=<path>`       | the folder of people to look in (default the archive's people)                                               |

```bash
anniversaries
anniversaries --kind birthday --days-ahead 60
```

With `JSON_OUTPUT=1`: One entry per occurrence, nearest first: kind, date, daysAway, years, milestone, title, path, and people, whose faces it shows.

### `archive-bridge`

Derive the archive's domain events, of its media analysis, staging, albums and locations, from VFS mutations (long-running)

<small>changes things</small>

```text
archive-bridge
```

```bash
archive-bridge
```

With `JSON_OUTPUT=1`: nothing; it runs until stopped, turning VFS mutations into the archive's events.

### `archive-parse`

Turn a written search into search filters (kinds, years, people and locations as subjects, an area, what the pictures show)

<small>reads only</small>

```text
archive-parse [--rules] <query>
```

| Argument  | What it is                                        |
| --------- | ------------------------------------------------- |
| `<query>` | the search as written, a sentence or a few words. |

| Option    | What it does                                                                |
| --------- | --------------------------------------------------------------------------- |
| `--rules` | only the deterministic pass: years and kinds, no model and no name lookups. |

```bash
archive-parse 'Anna Andersson Göteborg 2019'
archive-parse --rules 'filmer från 2010'
```

With `JSON_OUTPUT=1`: text, kinds, from, to, people (with slug when one person), locations (a location node or an area), region, unresolved, source (llm or rules) and a one-line explain.

### `assign-faces`

Match an image's detected faces to existing people, creating unnamed people for the rest.

<small>changes things</small>

```text
assign-faces [--vote-threshold=<string>] [--attach-threshold=<string>] [--margin=<string>] [--min-share=<string>] [--auto-vote-weight=<string>] [--min-attach-size=<string>] [-k <string>] [--min-create-confidence=<string>] [--min-create-size=<string>] [--no-create] [--reassign] [--allow-duplicate-person] [--dry-run] [--verbose] <file>
```

| Argument | What it is                  |
| -------- | --------------------------- |
| `<file>` | VFS path to the image file. |

| Option                             | What it does                                                                                                                             |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `--vote-threshold=<string>`        | min cosine similarity for a neighbour vote (default 0.51); 0.06 less for a face in a photo at most two years apart.                      |
| `--attach-threshold=<string>`      | min summed similarity of the winner's voters to attach to a person (default 0.56)                                                        |
| `--margin=<string>`                | winner must beat runner-up by this factor (default 1.2)                                                                                  |
| `--min-share=<string>`             | min share of the whole weighted vote the winner must hold (default 0.7)                                                                  |
| `--auto-vote-weight=<string>`      | what a face recognition tagged itself counts for in the vote, against 1 for a person's (default 0.25)                                    |
| `--min-attach-size=<string>`       | min face box side in px to join anyone (default 40)                                                                                      |
| `-k <string>`                      | how many of the nearest faces that belong to someone vote (default 24)                                                                   |
| `--min-create-confidence=<string>` | min detection confidence to seed a new person (default 0.95)                                                                             |
| `--min-create-size=<string>`       | min face box side in px to seed a new person (default 48)                                                                                |
| `--no-create`                      | attach only; never create an unnamed person.                                                                                             |
| `--reassign`                       | also re-decide faces a previous automatic run assigned; one that no longer wins anybody is left unidentified, and nobody new is started. |
| `--allow-duplicate-person`         | permit one person on two faces of the same image.                                                                                        |
| `--dry-run`                        | report without writing.                                                                                                                  |
| `--verbose`                        | print each face.                                                                                                                         |

```bash
assign-faces /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
assign-faces --dry-run --no-create /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: each detected face with the person it was matched to, the score, and whether a new unnamed person was created or the face was left unidentified.

### `assign-speakers`

Match a recording's voices to existing people, creating unnamed people for the rest.

<small>changes things</small>

```text
assign-speakers [--vote-threshold=<string>] [--attach-threshold=<string>] [--person-threshold=<string>] [--asd-person-threshold=<string>] [--margin=<string>] [-k <string>] [--min-create-seconds=<string>] [--asd-vote-weight=<string>] [--asd-min-score=<string>] [--no-create] [--reassign] [--dry-run] [--verbose] <file>
```

| Argument | What it is                           |
| -------- | ------------------------------------ |
| `<file>` | VFS path to the audio or video file. |

| Option                            | What it does                                                            |
| --------------------------------- | ----------------------------------------------------------------------- |
| `--vote-threshold=<string>`       | min cosine similarity for a neighbour vote (default 0.5)                |
| `--attach-threshold=<string>`     | min winning vote weight to attach to a person (default 0.55)            |
| `--person-threshold=<string>`     | min cosine similarity to the mean of the winner's voices (default 0.7)  |
| `--asd-person-threshold=<string>` | the same, for the person a confident lip-sync match names (default 0.5) |
| `--margin=<string>`               | winner must beat runner-up by this factor (default 1.2)                 |
| `-k <string>`                     | neighbours to consider per voice (default 24)                           |
| `--min-create-seconds=<string>`   | min seconds a voice spoke in all to seed a new person (default 10)      |
| `--asd-vote-weight=<string>`      | weight of a lip-sync match, as a similarity (default 0.9)               |
| `--asd-min-score=<string>`        | ignore a lip-sync match weaker than this (default 0.6)                  |
| `--no-create`                     | attach only; never create an unnamed person.                            |
| `--reassign`                      | also re-decide voices a previous automatic run assigned.                |
| `--dry-run`                       | report without writing.                                                 |
| `--verbose`                       | print each voice.                                                       |

```bash
assign-speakers /archive/albums/Exempelalbum_2019/files/MVI_0042.MOV
assign-speakers --dry-run /archive/albums/Exempelalbum_2019/files/MVI_0042.MOV
```

With `JSON_OUTPUT=1`: each voice with the person it was matched to and the score.

### `auto-album-assign`

Weigh media against the library albums they may belong in, as staging weighs its suggested groups, and write nothing.

<small>reads only</small>

```text
auto-album-assign [--per=<string>] [--root=<path>] [--top=<string>] [--holdout] [--evidence] <path>...
```

| Argument    | What it is                                               |
| ----------- | -------------------------------------------------------- |
| `<path>...` | files, albums, suggested groups or directories to match. |

| Option           | What it does                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| `--per=<string>` | what one subject is: each path (group, the default), each media file (file), or all of it (set) |
| `--root=<path>`  | only albums under this directory (default /archive/albums)                                      |
| `--top=<string>` | candidates per subject (default 3)                                                              |
| `--holdout`      | weigh the albums holding the subjects' media as if those media were not in them.                |
| `--evidence`     | each candidate's evidence, beside its reasons.                                                  |

```bash
auto-album-assign /home/anna/staging/albums/inbox/2019-06-14 --evidence
auto-album-assign /home/anna/staging/files/inbox/upload-2026-10-01/IMG_0001.jpg /home/anna/staging/files/inbox/upload-2026-10-01/IMG_0002.jpg --per set --top 5
auto-album-assign /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg --per file --holdout
```

With `JSON_OUTPUT=1`: each subject's media, how many are dated, its candidate albums best first with how likely and why, how likely a new album is, the margin and how sure (AlbumMatchReport).

### `auto-album-cluster`

Show how the staging organizer would group the media at and under some paths (directories, albums or files) into suggested albums, writing nothing.

<small>reads only</small>

```text
auto-album-cluster [--user=<string>] [--home=<string>] [--members] <path>...
```

| Argument    | What it is                                                        |
| ----------- | ----------------------------------------------------------------- |
| `<path>...` | directories (everything within), albums (their members) or files. |

| Option            | What it does                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| `--user=<string>` | whose home and household count (default the staging area's owner, else you)                                 |
| `--home=<string>` | home for every year, as lat,lng or a location path (default the residence each year, else the densest cell) |
| `--members`       | list each group's member paths.                                                                             |

```bash
auto-album-cluster /home/anna/staging/files/inbox
auto-album-cluster /archive/albums/Lake_2019 --members
```

With `JSON_OUTPUT=1`: AutoAlbumClusterReport: the media read, the home each year, and the groups proposed, by kind.

## C

### `camera`

Camera and recording camera management.

```text
camera <subcommand>
```

| Argument       | What it is         |
| -------------- | ------------------ |
| `<subcommand>` | Subcommand to run. |

### `camera-clip`

Record a clip of a camera's stream now, filed under the camera like a clip around a face.

<small>changes things</small>

```text
camera-clip [--post=<string>] <device>
```

| Argument   | What it is                              |
| ---------- | --------------------------------------- |
| `<device>` | the camera, by its device name or path. |

| Option            | What it does                                  |
| ----------------- | --------------------------------------------- |
| `--post=<string>` | seconds from now the clip lasts, 1 to 60 (10) |

```bash
camera-clip front-door
camera-clip /dev/front-door --post 30
```

### `camera-cover`

Give a camera without a cover of its own its newest picture, or its newest video with thumbnails (coverPhoto softlink)

<small>changes things</small>

```text
camera-cover [--all] [--media] [--verbose] <camera>
```

| Argument   | What it is                                             |
| ---------- | ------------------------------------------------------ |
| `<camera>` | camera path, or with --media a media file (repeatable) |

| Option      | What it does                                                   |
| ----------- | -------------------------------------------------------------- |
| `--all`     | every camera.                                                  |
| `--media`   | the paths are media files: cover the camera each is linked to. |
| `--verbose` | print each camera as its cover is written.                     |

```bash
camera-cover /archive/cameras/Canon_EOS_5D
camera-cover --all
camera-cover --media /archive/albums/Exempelalbum_2019/files/clip.mp4
```

With `JSON_OUTPUT=1`: nothing; a coverPhoto softlink to its newest picture (or video) is written for each camera without a cover somebody chose.

### `camera-create`

Create a camera node and link the media already carrying its fingerprint.

<small>changes things</small>

```text
camera-create [--name=<string>] [--make=<string>] [--model=<string>] [--serial=<string>] [--timezone=<string>] [--digitizer] [--quicktime-utc] [--description=<string>] <target>
```

| Argument   | What it is                                                       |
| ---------- | ---------------------------------------------------------------- |
| `<target>` | VFS path for the camera node (default: /archive/cameras/\<name>) |

| Option                   | What it does                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `--name=<string>`        | display name (required)                                                                    |
| `--make=<string>`        | manufacturer, as exif writes it.                                                           |
| `--model=<string>`       | model, as exif writes it.                                                                  |
| `--serial=<string>`      | serial number (the strong match key)                                                       |
| `--timezone=<string>`    | IANA timezone, e.g. Europe/Stockholm.                                                      |
| `--digitizer`            | scanner whose camera dates are digitisation times, not capture times; its media are scans. |
| `--quicktime-utc`        | keeps its videos' QuickTime CreateDate in UTC (phones), not local time.                    |
| `--description=<string>` | free-text note.                                                                            |

### `camera-device`

Link a camera to the device it is part of, such as a phone's camera to the phone whose track says where it was, or take the link away.

<small>changes things</small>

```text
camera-device [--off] <camera> <device>
```

| Argument   | What it is                                           |
| ---------- | ---------------------------------------------------- |
| `<camera>` | the camera, by its path or its slug.                 |
| `<device>` | the device, by its name, its path, or a track of it. |

| Option  | What it does        |
| ------- | ------------------- |
| `--off` | take the link away. |

```bash
camera-device anna-phone anna-phone
camera-device /archive/cameras/Annas_Phone /dev/anna-phone
camera-device anna-phone --off
```

### `camera-faces`

Have the media service watch every camera for faces, and file what it sees: the person on the camera's faces log, the face's picture and a clip around it under the camera (the camera-faces service)

<small>administrators only · changes things</small>

```text
camera-faces
```

```bash
service restart camera-faces
```

### `camera-info`

Show camera details and owners.

<small>reads only</small>

```text
camera-info <target>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<target>` | VFS path to camera node. |

### `camera-link`

Link a file to its capture camera using extracted exif, or to a camera named by hand.

<small>changes things</small>

```text
camera-link [--camera=<path>] [--none] [--clear] [-v] <input>
```

| Argument  | What it is                                                                                  |
| --------- | ------------------------------------------------------------------------------------------- |
| `<input>` | VFS path to media file; with --camera, --none or --clear, files or directories (repeatable) |

| Option            | What it does                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `--camera=<path>` | link to this camera instead of matching the exif (directories link the files directly in them), and keep it when matching runs again. |
| `--none`          | none of the registered cameras took them: unlink them, and keep it so when matching runs again.                                       |
| `--clear`         | forget a camera, or none, said by hand, and match the exif again.                                                                     |
| `-v`              | Verbose output.                                                                                                                       |

### `camera-list`

List all cameras.

<small>reads only</small>

```text
camera-list [--count] <root>
```

| Argument | What it is                                   |
| -------- | -------------------------------------------- |
| `<root>` | Camera directory (default: /archive/cameras) |

| Option    | What it does                                                            |
| --------- | ----------------------------------------------------------------------- |
| `--count` | with how many files each took, and the years of the first and the last. |

With `JSON_OUTPUT=1`: the cameras, each with what its files are matched by, where the picture chosen for it is, and with --count what it took, as JSON (CameraListEntry[]).

### `camera-match`

Match a camera by serial number or make/model.

<small>reads only</small>

```text
camera-match [--serial=<string>] [--make=<string>] [--model=<string>] [--root=<string>]
```

| Option              | What it does                                 |
| ------------------- | -------------------------------------------- |
| `--serial=<string>` | Camera serial number.                        |
| `--make=<string>`   | Camera manufacturer.                         |
| `--model=<string>`  | Camera model.                                |
| `--root=<string>`   | Camera directory (default: /archive/cameras) |

### `camera-relink`

Link existing media to a registered camera by its fingerprint.

<small>changes things</small>

```text
camera-relink [--all] [--force] [--dry-run] [--reapply] <camera>
```

| Argument   | What it is                                |
| ---------- | ----------------------------------------- |
| `<camera>` | VFS path to camera node (omit with --all) |

| Option      | What it does                                                                        |
| ----------- | ----------------------------------------------------------------------------------- |
| `--all`     | sweep every registered camera that has a fingerprint.                               |
| `--force`   | relink files already claimed by another camera, or said by hand to be from none.    |
| `--dry-run` | report what would change without writing.                                           |
| `--reapply` | link nothing; only re-date the files already linked (after a clock setting changed) |

### `camera-remove-owner`

Unlink a person from a camera (removes both halves)

<small>changes things</small>

```text
camera-remove-owner <camera> <person>
```

| Argument   | What it is                                       |
| ---------- | ------------------------------------------------ |
| `<camera>` | VFS path to camera node.                         |
| `<person>` | VFS path to person node, or the owner link name. |

### `camera-rename`

Give a camera another slug, moving every link to it along (photos, owners)

<small>changes things</small>

```text
camera-rename [--slug=<string>] [--all] [--dry-run] [--verbose] [<camera...>]
```

| Argument        | What it is                                            |
| --------------- | ----------------------------------------------------- |
| `[<camera...>]` | path of a camera, or its slug under /archive/cameras. |

| Option            | What it does                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| `--slug=<string>` | the new slug, written as Capital_Underscore, a model's capitals kept (default: derived from the name it has now) |
| `--all`           | every camera whose slug is not Capital_Underscore, instead of the cameras named.                                 |
| `--dry-run`       | report what would change without changing anything.                                                              |
| `--verbose`       | list each link too.                                                                                              |

```bash
camera-rename /archive/cameras/Canon_EOS_5D --slug 'Annas Canon'
camera-rename --all --dry-run
```

With `JSON_OUTPUT=1`: RenameAnswer: each camera renamed, its old and new path, how many links followed, how many of those took the new slug as their name, and what else kept its path; with --dry-run, what would change.

### `camera-scan`

Propose cameras seen in media but not registered; with --within, also list the pictures and videos of a folder that name no camera.

<small>reads only</small>

```text
camera-scan [--limit=<string>] [--within=<path>]
```

| Option             | What it does                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------ |
| `--limit=<string>` | max proposals to report (default 100); not with --within.                                  |
| `--within=<path>`  | only the pictures and videos in this folder that no camera is linked to, every one listed. |

### `camera-set-owner`

Link a person as owner of a camera (dated relation pair)

<small>changes things</small>

```text
camera-set-owner [--from=<string>] [--to=<string>] [--update] <camera> <person>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<camera>` | VFS path to camera node. |
| `<person>` | VFS path to person node. |

| Option            | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `--from=<string>` | ownership start date (YYYY[-MM[-DD]])                               |
| `--to=<string>`   | ownership end date (YYYY[-MM[-DD]])                                 |
| `--update`        | rewrite the dates of an existing owner; an omitted date is cleared. |

### `camera-timeline`

One camera's history as a chronological feed: owners getting and giving it up, its events and the albums with photos it took.

<small>reads only</small>

```text
camera-timeline [--no-albums] <target>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<target>` | VFS path to camera node. |

| Option        | What it does                                 |
| ------------- | -------------------------------------------- |
| `--no-albums` | skip the albums, which are most of the cost. |

```bash
camera-timeline /archive/cameras/Canon_EOS
```

With `JSON_OUTPUT=1`: the camera's history in order: owners getting and giving it up, its events and the albums with photos it took.

### `camera-update`

Change a camera's settings.

<small>changes things</small>

```text
camera-update [--name=<string>] [--make=<string>] [--model=<string>] [--serial=<string>] [--timezone=<string>] [--clock-offset=<string>] [--clock-from=<string>] [--digitizer] [--quicktime-utc] [--description=<string>] [--clips=<string>] [--clip-days=<string>] [--clear=<string>] <camera>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<camera>` | VFS path to camera node. |

| Option                    | What it does                                                                                    |
| ------------------------- | ----------------------------------------------------------------------------------------------- |
| `--name=<string>`         | display name; a changed one changes its slug too.                                               |
| `--make=<string>`         | manufacturer, as exif writes it.                                                                |
| `--model=<string>`        | model, as exif writes it.                                                                       |
| `--serial=<string>`       | serial number (the strong match key)                                                            |
| `--timezone=<string>`     | IANA timezone its clock was set to, e.g. Europe/Stockholm.                                      |
| `--clock-offset=<string>` | how far its clock ran ahead of the time in its zone, e.g. +23h2m, -5m, 0 once right.            |
| `--clock-from=<string>`   | with --clock-offset: the date it applies from (all its pictures without it)                     |
| `--digitizer`             | mark as a scanner: its linked media are scans, and its camera dates on them are suppressed.     |
| `--quicktime-utc`         | read its videos' QuickTime CreateDate as UTC (phones), not local time.                          |
| `--description=<string>`  | free-text note.                                                                                 |
| `--clips=<string>`        | what opens a clip of its device's stream: face (the default), motion (a face or motion) or off. |
| `--clip-days=<string>`    | days its clips are kept (30); 0 keeps them.                                                     |
| `--clear=<string>`        | remove a field (repeatable)                                                                     |

### `camera-usage`

What a camera's pictures' maker notes say about it: its shutter count over time, the firmware it ran and the lenses used on it.

<small>reads only</small>

```text
camera-usage <target>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<target>` | VFS path to camera node. |

```bash
camera-usage /archive/cameras/Canon_EOS
```

With `JSON_OUTPUT=1`: how many files are linked to the camera; its shutter count as the highest a day's pictures carry, oldest first; each firmware with the days it was first and last seen; each lens with how many pictures, most used first.

### `cluster-faces`

Recognize untagged faces as existing people (label propagation) + optionally create unnamed people for leftover clusters.

<small>changes things</small>

```text
cluster-faces [--threshold=<string>] [--margin=<string>] [--min-votes=<string>] [--min-share=<string>] [--auto-vote-weight=<string>] [-k <string>] [--min-cluster=<string>] [--cluster-threshold=<string>] [--max-cluster=<string>] [--max-people=<string>] [--create-people] [--mutual] [--no-mutual] [--dry-run] [--verbose]
```

| Option                         | What it does                                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `--threshold=<string>`         | min cosine similarity for a neighbour vote (default 0.51)                                             |
| `--margin=<string>`            | winning person must beat runner-up by this factor (default 1.2)                                       |
| `--min-votes=<string>`         | min summed similarity of the winner's voters to assign (default 0.51)                                 |
| `--min-share=<string>`         | min share of the whole weighted vote the winner must hold (default 0.7)                               |
| `--auto-vote-weight=<string>`  | what a face recognition tagged itself counts for in the vote, against 1 for a person's (default 0.25) |
| `-k <string>`                  | nearest neighbours per face (default 8)                                                               |
| `--min-cluster=<string>`       | min faces in a new-person cluster (default 3)                                                         |
| `--cluster-threshold=<string>` | stricter min similarity to group two untagged faces (default 0.61)                                    |
| `--max-cluster=<string>`       | skip clusters larger than this as likely chained (default 60)                                         |
| `--max-people=<string>`        | max unnamed people to create per run (default 500)                                                    |
| `--create-people`              | create an unnamed person per leftover cluster with a face sure enough to start one (off by default)   |
| `--mutual`                     | keep only mutual nearest-neighbour edges (on with --create-people)                                    |
| `--no-mutual`                  | disable the mutual-neighbour filter.                                                                  |
| `--dry-run`                    | report recognitions without writing personId.                                                         |
| `--verbose`                    | print each recognition.                                                                               |

```bash
cluster-faces --create-people --min-cluster 4
```

With `JSON_OUTPUT=1`: how many faces were recognised as existing people and how many clusters became new unnamed people.

### `cluster-voices`

Recognize untagged speech turns as existing people (label propagation) + optionally create unnamed people for leftover clusters.

<small>changes things</small>

```text
cluster-voices [--threshold=<string>] [--margin=<string>] [--min-votes=<string>] [-k <string>] [--min-cluster=<string>] [--cluster-threshold=<string>] [--max-cluster=<string>] [--max-people=<string>] [--create-people] [--mutual] [--no-mutual] [--dry-run] [--verbose]
```

| Option                         | What it does                                                       |
| ------------------------------ | ------------------------------------------------------------------ |
| `--threshold=<string>`         | min cosine similarity for a neighbour vote (default 0.5)           |
| `--margin=<string>`            | winning person must beat runner-up by this factor (default 1.2)    |
| `--min-votes=<string>`         | min winning vote weight to assign (default 0.5)                    |
| `-k <string>`                  | nearest neighbours per turn (default 8)                            |
| `--min-cluster=<string>`       | min turns in a new-speaker cluster (default 3)                     |
| `--cluster-threshold=<string>` | stricter min similarity to group two untagged turns (default 0.6)  |
| `--max-cluster=<string>`       | skip clusters larger than this as likely chained (default 60)      |
| `--max-people=<string>`        | max unnamed people to create per run (default 500)                 |
| `--create-people`              | create an unnamed person per leftover cluster (off by default)     |
| `--mutual`                     | keep only mutual nearest-neighbour edges (on with --create-people) |
| `--no-mutual`                  | disable the mutual-neighbour filter.                               |
| `--dry-run`                    | report recognitions without writing personId.                      |
| `--verbose`                    | print each recognition.                                            |

```bash
cluster-voices --create-people --min-cluster 4
```

With `JSON_OUTPUT=1`: how many speech turns were recognised and how many clusters became new unnamed people.

### `cover-repair`

Point the covers an import left at a picture's place outside its album's files/ at the picture, and remove those whose picture is gone.

<small>administrators only · reads only</small>

```text
cover-repair [--apply] [--verbose]
```

| Option      | What it does                    |
| ----------- | ------------------------------- |
| `--apply`   | write it (default is a dry run) |
| `--verbose` | name each cover.                |

```bash
cover-repair
cover-repair --apply
```

With `JSON_OUTPUT=1`: how many covers it looked at, how many it pointed at their picture and how many it removed, or would, and how many failed. No picture is changed.

## D

### `dayinhistory`

List media taken on a given day (MM-DD, default today) in past years.

<small>reads only</small>

```text
dayinhistory [--years=<string>] [--per-year=<number>] [--captions] [<day>]
```

| Argument  | What it is                   |
| --------- | ---------------------------- |
| `[<day>]` | day as MM-DD (default today) |

| Option                | What it does                                                          |
| --------------------- | --------------------------------------------------------------------- |
| `--years=<string>`    | years with media to collect, newest first, or all of them (default 8) |
| `--per-year=<number>` | media kept per year, earliest first (default 4)                       |
| `--captions`          | say each one's description and the album it is in.                    |

```bash
dayinhistory
dayinhistory 06-21 --years 20 --per-year 1
dayinhistory --years all --per-year 1
dayinhistory 06-21 --captions
```

With `JSON_OUTPUT=1`: monthDay, and the years that have media taken on that day, newest first, each with its first media.

### `detect-faces`

Detect faces in an image or a video and keep the usable ones as face regions.

<small>changes things</small>

```text
detect-faces [-c <string>] [-f] [--profiles] [-v] <input>
```

| Argument  | What it is                          |
| --------- | ----------------------------------- |
| `<input>` | VFS path to an image or video file. |

| Option        | What it does                                                                                                            |
| ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `-c <string>` | Minimum confidence (default: CFG_FACE_MIN_CONFIDENCE, 0.7)                                                              |
| `-f`          | Re-detect: each face found continues the face-* region it is the same face as; manual-* boxes are kept.                 |
| `--profiles`  | Only add the faces turned to a profile that an earlier detection of the photo left out; every box there stays as it is. |
| `-v`          | Verbose output.                                                                                                         |

```bash
detect-faces /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
detect-faces /archive/albums/Exempelalbum_2019/files/MVI_0012.MP4
```

With `JSON_OUTPUT=1`: each face found, with its box and the crop written under the file; on a video, one per person told apart, with when it is on screen.

### `duplicates`

Find duplicate files by checksum (exact) or by fingerprint, copies with other bytes (--fuzzy); record the staged exact copies of files (--record), or look checksums up before an upload (--checksum)

<small>reads only</small>

```text
duplicates [--fuzzy] [-t <string>] [-n <string>] [--min-count=<string>] [--min-size=<string>] [--against=<string>] [--record] [--checksum] <path>...
```

| Argument    | What it is                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| `<path>...` | file, subtree, or omit for the whole library; --record takes files and directories, --checksum checksums. |

| Option                 | What it does                                                                                                                                       |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--fuzzy`              | match fingerprints (resized, cropped, edited or rescanned copies) instead of checksums.                                                            |
| `-t <string>`          | fuzzy similarity threshold (default 0.75 image / 0.80 video / 0.70 audio)                                                                          |
| `-n <string>`          | fuzzy: max results for a single file (default 20)                                                                                                  |
| `--min-count=<string>` | exact: minimum copies to report a group (default 2)                                                                                                |
| `--min-size=<string>`  | exact: ignore files smaller than this many bytes.                                                                                                  |
| `--against=<string>`   | exact: require copies in both the scoped subtree and this second root.                                                                             |
| `--record`             | decide again the duplicate findings of these staged files, of the staged copies of these library files, and of the files within these directories. |
| `--checksum`           | the media originals you can read in the library or your own staging inbox that carry these checksums (at most 1000)                                |

```bash
duplicates /archive/albums/Exempelalbum_2019
duplicates /home/anna/staging/files --against /archive/albums
duplicates --fuzzy --min-count 2 /archive/albums
duplicates --record /home/anna/staging/files/inbox/upload-2026-10-01/IMG_0001.jpg
duplicates --checksum 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
```

With `JSON_OUTPUT=1`: groups of files that share a checksum, or with --fuzzy a fingerprint; --record: DuplicatesRecorded; --checksum: ChecksumMatches.

## E

### `events-anniversaries`

Birthdays, memorials and wedding anniversaries around a date, as events entries (core events gathers them)

<small>reads only</small>

```text
events-anniversaries [--days-ahead=<number>] [--days-past=<number>] [--limit=<number>] [--today=<string>] [--people=<path>]
```

| Option                  | What it does                                                           |
| ----------------------- | ---------------------------------------------------------------------- |
| `--days-ahead=<number>` | how far forward to look (default 30)                                   |
| `--days-past=<number>`  | how far back to look (default 7)                                       |
| `--limit=<number>`      | anniversaries returned; milestones survive the cut (default 16)        |
| `--today=<string>`      | the date to look around, YYYY-MM-DD (default today in EiN's time zone) |
| `--people=<path>`       | people root to read (default /archive/people)                          |

```bash
events-anniversaries
events-anniversaries --days-ahead 0 --days-past 0
events-anniversaries --today 2026-12-24 --days-ahead 7
```

With `JSON_OUTPUT=1`: each birthday, milestone memorial and wedding anniversary in the window as an events entry, in date order: the day, the sentence, whether it is a milestone, the person, and the route that draws it.

### `exif-interpret`

Read what a file's metadata means in the archive: its capture time, resolved from its clocks, its camera and a paired sidecar, whether it is a scan (its camera is a digitizer), and its position node from the GPS fix or the sidecar.

<small>changes things</small>

```text
exif-interpret [-v] <input>
```

| Argument  | What it is                                               |
| --------- | -------------------------------------------------------- |
| `<input>` | VFS path to a file whose metadata is read (exif-extract) |

| Option | What it does    |
| ------ | --------------- |
| `-v`   | Verbose output. |

```bash
exif-interpret /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: the capture time it resolved and where, and its position; the attrs and the position node are written on the file.

## F

### `face-add`

Add a human-drawn face box to an image or a video frame as a new unidentified person.

<small>changes things</small>

```text
face-add [--box=<string>] [--at=<string>] [--no-crop] <input>
```

| Argument  | What it is                            |
| --------- | ------------------------------------- |
| `<input>` | VFS path to an image or a video file. |

| Option           | What it does                                                       |
| ---------------- | ------------------------------------------------------------------ |
| `--box=<string>` | display-frame fractions: x,y,width,height.                         |
| `--at=<string>`  | on a video, required: the second of the frame the box is drawn on. |
| `--no-crop`      | create the crop node without rendering it.                         |

```bash
face-add --box 0.1,0.2,0.3,0.4 /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
face-add --box 0.4,0.1,0.2,0.3 --at 12.5 /archive/albums/Exempelalbum_2019/files/MVI_0012.mp4
```

With `JSON_OUTPUT=1`: the new face and the unidentified person created for it.

### `face-confirm`

Confirm that regions show the person they are assigned to.

<small>changes things</small>

```text
face-confirm [--dry-run] <region>...
```

| Argument      | What it is                              |
| ------------- | --------------------------------------- |
| `<region>...` | region paths, \<image>/regions/\<name>. |

| Option      | What it does                             |
| ----------- | ---------------------------------------- |
| `--dry-run` | check the regions without changing them. |

```bash
face-confirm /archive/photos/2001/IMG_0001.jpg/regions/face-0
```

With `JSON_OUTPUT=1`: the regions confirmed.

### `face-crops-repair`

Find the animated GIF and WebP pictures and the TIFFs with faces in them, whose face crops an older media service cut from the last frame or page, and cut those again from the first.

<small>reads only</small>

```text
face-crops-repair [--apply] [<path>]
```

| Argument   | What it is                      |
| ---------- | ------------------------------- |
| `[<path>]` | The tree to look in (default /) |

| Option    | What it does                                      |
| --------- | ------------------------------------------------- |
| `--apply` | Cut them again (default is to say how many files) |

```bash
face-crops-repair
face-crops-repair --apply
```

With `JSON_OUTPUT=1`: how many such files have faces whose crops were not cut again yet, and how many face crops were cut again.

### `face-crops-scan`

Announce every picture and video whose face crops were lost from the disk, so they are cut again.

<small>changes things</small>

```text
face-crops-scan [--if-idle] [-n] [-v]
```

| Option      | What it does                                                  |
| ----------- | ------------------------------------------------------------- |
| `--if-idle` | Announce nothing while face crops wait to be cut.             |
| `-n`        | Dry run: count what would be announced without announcing it. |
| `-v`        | Name each file announced.                                     |

```bash
face-crops-scan -n
face-crops-scan --if-idle
```

With `JSON_OUTPUT=1`: how many crops were lost and how many files it announced as media.faces.crops-lost.

### `face-doubt`

Question whether regions show the person they are assigned to.

<small>changes things</small>

```text
face-doubt [--clear] [--dry-run] <region>...
```

| Argument      | What it is                              |
| ------------- | --------------------------------------- |
| `<region>...` | region paths, \<image>/regions/\<name>. |

| Option      | What it does                                             |
| ----------- | -------------------------------------------------------- |
| `--clear`   | withdraw the doubt instead, leaving the person as it is. |
| `--dry-run` | check the regions without changing them.                 |

```bash
face-doubt /archive/photos/2001/IMG_0001.jpg/regions/face-0
face-doubt --clear /archive/photos/2001/IMG_0001.jpg/regions/face-0
```

With `JSON_OUTPUT=1`: the regions marked, or with --clear the regions cleared.

### `face-merge`

Merge two faces of one file that are the same face: keep one box, remove the other, and keep the person a human decided.

<small>changes things</small>

```text
face-merge [--into=<path>] <face>
```

| Argument | What it is                        |
| -------- | --------------------------------- |
| `<face>` | VFS path to the region that goes. |

| Option          | What it does                                         |
| --------------- | ---------------------------------------------------- |
| `--into=<path>` | VFS path to the region that stays, on the same file. |

```bash
face-merge /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg/regions/manual-1 --into /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg/regions/face-2
```

With `JSON_OUTPUT=1`: the kept region, the removed one, its person, whether the person moved with the merge, and any unnamed person left empty and removed.

### `face-profiles-repair`

Find the photos whose faces were detected when faces in profile were left out, and have those photos looked through for them, behind all other work.

<small>reads only</small>

```text
face-profiles-repair [--apply] [-v] [<path>]
```

| Argument   | What it is                      |
| ---------- | ------------------------------- |
| `[<path>]` | The tree to look in (default /) |

| Option    | What it does                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------- |
| `--apply` | Have up to 5000 of the photos looked through, when no other media work waits (default is to say how many) |
| `-v`      | Name each photo.                                                                                          |

```bash
face-profiles-repair
face-profiles-repair --apply
face-profiles-repair -v /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: how many photos have yet to be looked through for faces in profile, or with --apply how many it sent and whether more are left.

### `face-rematch`

Decide faces without a named person again, and put the ones that match somebody named on them.

<small>changes things</small>

```text
face-rematch [--apply] [--after=<string>] [--limit=<string>] [--verbose]
```

| Option             | What it does                                                 |
| ------------------ | ------------------------------------------------------------ |
| `--apply`          | write; without it the command only says what it would do.    |
| `--after=<string>` | carry on after this file, the last one an earlier run named. |
| `--limit=<string>` | read at most this many files.                                |
| `--verbose`        | print each face that joins somebody.                         |

```bash
face-rematch
face-rematch --apply
```

With `JSON_OUTPUT=1`: how many faces joined, or would join, somebody with a name; exits 1 when a file could not be read.

### `face-remove`

Remove faces, and the unidentified people left with none.

<small>changes things</small>

```text
face-remove <face...>
```

| Argument    | What it is                                  |
| ----------- | ------------------------------------------- |
| `<face...>` | regions, e.g. /albums/x.jpg/regions/face-0. |

```bash
face-remove /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg/regions/face-1
```

With `JSON_OUTPUT=1`: which faces were removed, the unidentified people removed with them, and the faces refused.

### `face-reset`

Undo automatic face→person assignments by provenance, leaving manual ones intact.

<small>changes things</small>

```text
face-reset [--source=<string>] [--delete-unnamed] [--dry-run] [--verbose]
```

| Option              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `--source=<string>` | auto \| cluster \| transfer \| all (required) |
| `--delete-unnamed`  | also delete every unnamed person.             |
| `--dry-run`         | report without changing anything.             |
| `--verbose`         | print each face.                              |

```bash
face-reset --source cluster-faces --dry-run
```

With `JSON_OUTPUT=1`: how many automatic assignments would be undone, by provenance.

### `face-set-box`

Change a region's box and regenerate its preview crop; a moved face stops voting in recognition.

<small>changes things</small>

```text
face-set-box [--box=<string>] [--no-crop] <face>
```

| Argument | What it is            |
| -------- | --------------------- |
| `<face>` | VFS path to a region. |

| Option           | What it does                               |
| ---------------- | ------------------------------------------ |
| `--box=<string>` | display-frame fractions: x,y,width,height. |
| `--no-crop`      | leave the crop bytes for regeneration.     |

```bash
face-set-box --box 0.1,0.2,0.3,0.4 /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg/regions/face-1
```

With `JSON_OUTPUT=1`: nothing; the box is changed and its crop regenerated.

### `face-track-repair`

Move the small files that say where a face is as a video plays into the database, for those an earlier version kept among the originals.

<small>administrators only · reads only</small>

```text
face-track-repair [--apply]
```

| Option    | What it does                     |
| --------- | -------------------------------- |
| `--apply` | move them (default is a dry run) |

```bash
face-track-repair
face-track-repair --apply
```

With `JSON_OUTPUT=1`: how many face tracks it checked, how many it moved into the database, or would, and how many failed.

### `file-set-description`

Set a file's hand-written description.

<small>changes things</small>

```text
file-set-description [--text=<string>] <file>
```

| Argument | What it is             |
| -------- | ---------------------- |
| `<file>` | VFS path to file node. |

| Option            | What it does                                             |
| ----------------- | -------------------------------------------------------- |
| `--text=<string>` | the description; empty clears it, - reads it from stdin. |

```bash
file-set-description --text 'Ett exempel' /archive/albums/Exempelalbum_2019/files/IMG_0042.jpg
cat notes.md | file-set-description --text - /archive/albums/Exempelalbum_2019/files/IMG_0042.jpg
```

With `JSON_OUTPUT=1`: nothing; the description is written.

### `file-set-orientation`

Rotate or mirror a file for good: writes angle/angleManual/mirror, remaps face boxes and regenerates renditions (a video re-encodes on the media pool)

<small>changes things</small>

```text
file-set-orientation [--rotate=<string>] [--angle=<string>] [--mirror] [--toggle-mirror] [--no-regenerate] [-v] <file>
```

| Argument | What it is             |
| -------- | ---------------------- |
| `<file>` | VFS path to file node. |

| Option              | What it does                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| `--rotate=<string>` | relative turn: cw \| ccw \| 180.                                                                |
| `--angle=<string>`  | absolute angle: 0 \| 90 \| 180 \| 270.                                                          |
| `--mirror`          | set the horizontal flip (--no-mirror clears it)                                                 |
| `--toggle-mirror`   | flip the horizontal flip.                                                                       |
| `--no-regenerate`   | leave the still renditions and face crops stale (a video is still re-encoded on the media pool) |
| `-v`                | verbose output.                                                                                 |

```bash
file-set-orientation --rotate 90 /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: nothing; the file is rotated for good and its renditions regenerated.

### `file-set-photographer`

Link the person who took a file (photographer softlink)

<small>changes things</small>

```text
file-set-photographer <file> <person>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<file>`   | VFS path to file node.   |
| `<person>` | VFS path to person node. |

```bash
file-set-photographer /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg /archive/people/Anna_Exempel
```

With `JSON_OUTPUT=1`: nothing; the photographer link is written.

### `file-set-position`

Set a manual location override (positionManual + child position node) on a file, or clear its location.

<small>changes things</small>

```text
file-set-position [--lat=<string>] [--lng=<string>] [--clear] <file>... <lat> <lng>
```

| Argument    | What it is                                         |
| ----------- | -------------------------------------------------- |
| `<file>...` | VFS paths to file nodes (several with --lat/--lng) |
| `<lat>`     | latitude (positional; use --lat= if negative)      |
| `<lng>`     | longitude (positional; use --lng= if negative)     |

| Option           | What it does                                                         |
| ---------------- | -------------------------------------------------------------------- |
| `--lat=<string>` | latitude, as --lat=\<n> — required form for a negative coordinate.   |
| `--lng=<string>` | longitude, as --lng=\<n> — required form for a negative coordinate.  |
| `--clear`        | take away the position and the location link instead of setting one. |

```bash
file-set-position /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg 59.0000 18.0000
```

With `JSON_OUTPUT=1`: nothing; a manual location is written onto the file, or its location is taken away.

### `file-set-speaker`

Say who speaks from one second to another of a video or a recording, over what was heard.

<small>changes things</small>

```text
file-set-speaker <file> <lines>...
```

| Argument     | What it is                                                                                                                                   |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `<file>`     | VFS path to a video or a recording with a transcript.                                                                                        |
| `<lines>...` | \<start>-\<end>=\<who>, in seconds; who is a voice of the recording (s1), a person's path, new:\<name>, none, or auto for whoever was heard. |

```bash
file-set-speaker /archive/albums/Exempelalbum_2019/files/MVI_0042.MOV 12.3-15.2=/archive/people/Anna_Exempel 15.2-17=s1
file-set-speaker /archive/albums/Exempelalbum_2019/files/MVI_0042.MOV '20-22.5=new:Disa Exempel' 30-31=none
```

With `JSON_OUTPUT=1`: nothing; the voices speak as said from then on, through later voiceprints and recognition.

### `file-set-time`

Set, annotate or clear a hand-typed capture time (whenManual) on one or more files.

<small>changes things</small>

```text
file-set-time [--note=<string>] [--clear] <file> <when>
```

| Argument | What it is                                                                |
| -------- | ------------------------------------------------------------------------- |
| `<file>` | VFS path to file node.                                                    |
| `<when>` | Capture time, YYYY[-MM[-DD[THH:MM[:SS]]]] (repeatable as file/time pairs) |

| Option            | What it does                                                              |
| ----------------- | ------------------------------------------------------------------------- |
| `--note=<string>` | Why this time is what it is — shown beside the date.                      |
| `--clear`         | Remove the manual time and note, letting the exif-derived date win again. |

```bash
file-set-time /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg 2019-06-01T12:00
file-set-time --clear /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: FileSetTimeAnswer: each file with the capture time it now resolves to and its source.

### `find-within`

Find positions inside a geographic bounding box: media points and locations.

<small>reads only</small>

```text
find-within [--north=<string>] [--south=<string>] [--east=<string>] [--west=<string>] [--limit=<string>] [--cursor=<string>] [--from=<string>] [--to=<string>] [--cell=<string>] [--include-hits] [--covers] [--facets] [--dir=<string>] [--person=<string>] [--location=<string>] [--tag=<string>] [-q <string>] [--under=<path>]
```

| Option                | What it does                                                                 |
| --------------------- | ---------------------------------------------------------------------------- |
| `--north=<string>`    | north edge latitude.                                                         |
| `--south=<string>`    | south edge latitude.                                                         |
| `--east=<string>`     | east edge longitude.                                                         |
| `--west=<string>`     | west edge longitude.                                                         |
| `--limit=<string>`    | page size (default: 100); not with --cell.                                   |
| `--cursor=<string>`   | resume after this row, from a previous answer's cursor.                      |
| `--from=<string>`     | taken at/after this date (2020, 2020-05, 2020-05-01)                         |
| `--to=<string>`       | taken before this date, exclusive (--to 2000 includes all of 2000)           |
| `--cell=<string>`     | cluster media into a grid of this many degrees and report counts.            |
| `--include-hits`      | with --cell, include members when the filtered answer has at most 500 media. |
| `--covers`            | with --cell, give each cell of several pictures one of them as its cover.    |
| `--facets`            | answer with per-day, per-month and per-year counts instead of contents.      |
| `--dir=<string>`      | which way to page from the cursor: desc, asc (default desc, back in time)    |
| `--person=<string>`   | only media this person is tagged in (slug or path)                           |
| `--location=<string>` | only media linked to this location (slug or path)                            |
| `--tag=<string>`      | only media carrying this label.                                              |
| `-q <string>`         | only media matching this text, searched inside the box.                      |
| `--under=<path>`      | only media in this album or folder, as `members` lists it.                   |

## G

### `gedcom-import`

Import a GEDCOM file's people and relations: match each individual to a person of the archive or make one, add missing parents, partners, events with the sources they cite, homes and descriptions, and keep the file in /archive/sources/genealogy, linked from every person it describes.

<small>changes things</small>

```text
gedcom-import [--match=<string>] [--new=<string>] [--skip=<string>] [--dry-run] <file>
```

| Argument | What it is              |
| -------- | ----------------------- |
| `<file>` | the GEDCOM (.ged) file. |

| Option             | What it does                                                                                              |
| ------------------ | --------------------------------------------------------------------------------------------------------- |
| `--match=<string>` | who an individual is: '\<xref>=\<person>', the person a path or a name under /archive/people (repeatable) |
| `--new=<string>`   | make the individual with this xref a new person, whoever they fit (repeatable)                            |
| `--skip=<string>`  | leave the individual with this xref, and their relations, out (repeatable)                                |
| `--dry-run`        | say who would be matched, made and related, and what would be added, and write nothing.                   |

```bash
gedcom-import /home/ruby/wrenfield.ged --dry-run
gedcom-import /home/ruby/wrenfield.ged
gedcom-import /home/ruby/staging/files/inbox/upload-2026-11-01/wrenfield.ged --match @I3@=Ruby_Wrenfield --new @I4@ --skip @I9@
```

With `JSON_OUTPUT=1`: the kept file, who each individual was found to be or was made, what was skipped, and how many relations, events and homes were added.

### `gedcom-read`

Read a GEDCOM file and say who each of its individuals would be if it were imported now: matched to a person, made one or left out, with the people who could be them.

<small>reads only</small>

```text
gedcom-read [--match=<string>] [--new=<string>] [--skip=<string>] <file>
```

| Argument | What it is              |
| -------- | ----------------------- |
| `<file>` | the GEDCOM (.ged) file. |

| Option             | What it does                                                                      |
| ------------------ | --------------------------------------------------------------------------------- |
| `--match=<string>` | who an individual is: '\<xref>=\<person>', as gedcom-import takes it (repeatable) |
| `--new=<string>`   | make the individual with this xref a new person (repeatable)                      |
| `--skip=<string>`  | leave the individual with this xref out (repeatable)                              |

```bash
gedcom-read /home/ruby/staging/files/inbox/upload-2026-11-01/wrenfield.ged
gedcom-read /home/ruby/staging/files/inbox/upload-2026-11-01/wrenfield.ged --match @I3@=Ruby_Wrenfield
```

With `JSON_OUTPUT=1`: each individual with their names, dates and relatives in the file, whether they would be matched, made or left out, and their candidates; and the archive's people named, with their relatives.

### `gedcom-stage`

Mark a GEDCOM file staged in a category as GEDCOM, where it waits to be looked over and imported.

<small>changes things</small>

```text
gedcom-stage <file>
```

| Argument | What it is                     |
| -------- | ------------------------------ |
| `<file>` | the staged GEDCOM (.ged) file. |

```bash
gedcom-stage /home/ruby/staging/files/inbox/upload-2026-11-01/wrenfield.ged
```

With `JSON_OUTPUT=1`: where the file waits, and how many individuals and families it holds.

### `geocode-files`

Batch reverse geocode the position nodes of the files under a directory.

<small>changes things</small>

```text
geocode-files [-r] [-f] [-v] <path>
```

| Argument | What it is          |
| -------- | ------------------- |
| `<path>` | VFS directory path. |

| Option | What it does                     |
| ------ | -------------------------------- |
| `-r`   | Recurse into subdirectories.     |
| `-f`   | Force re-geocode even if cached. |
| `-v`   | Verbose output.                  |

```bash
geocode-files -r /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: how many position nodes were geocoded.

### `geocode-location`

Resolve a location's written address to coordinates (Nominatim forward geocoding)

<small>changes things</small>

```text
geocode-location [--force] [--dry-run] [--radius=<string>] [--countrycodes=<string>] [--query=<string>] [--verbose] [--background] [--accept=<number>] [--drawn] <path>
```

| Argument | What it is                                               |
| -------- | -------------------------------------------------------- |
| `<path>` | VFS path to a location (e.g. /archive/locations/\<slug>) |

| Option                    | What it does                                                                                                                     |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `--force`                 | Re-geocode even if already placed or attempted.                                                                                  |
| `--dry-run`               | Report the query without calling the geocoder.                                                                                   |
| `--radius=<string>`       | Radius in meters for the resulting circle (default 50)                                                                           |
| `--countrycodes=<string>` | Restrict to these ISO country codes (default: se; empty to disable)                                                              |
| `--query=<string>`        | Override the address text to look up.                                                                                            |
| `--verbose`               | Print skipped locations too.                                                                                                     |
| `--background`            | Let lookups someone waits for go first at OpenStreetMap's own server, and keep to its limit for long runs.                       |
| `--accept=<number>`       | Take the geocoder's suggestion with this index (from the location's geocodeCandidates) instead of looking up; --radius sizes it. |
| `--drawn`                 | Record that the location's shape was drawn by hand, answering any pending review.                                                |

```bash
geocode-location /archive/locations/Exempelstad
geocode-location /archive/locations/Exempelstad --accept 0 --radius 150
```

With `JSON_OUTPUT=1`: the coordinates the location's address resolved to.

### `geocode-position`

Reverse geocode a file's position node using Nominatim (OSM)

<small>changes things</small>

```text
geocode-position [-f] [--own] [-v] <path>
```

| Argument | What it is                                     |
| -------- | ---------------------------------------------- |
| `<path>` | VFS path to a position node, \<file>/position. |

| Option  | What it does                                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------------------------- |
| `-f`    | Force re-geocode even if cached.                                                                                    |
| `--own` | Ask only the servers listed before OpenStreetMap's public one, and leave a point they have no address for as it is. |
| `-v`    | Verbose output.                                                                                                     |

```bash
geocode-position /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg/position
```

With `JSON_OUTPUT=1`: the address the coordinates resolved to.

### `geocode-status`

Say whether many pictures wait for their street address at OpenStreetMap's public server.

<small>reads only</small>

```text
geocode-status
```

With `JSON_OUTPUT=1`: HealthCheck[]: a warning while they do, with how many are left and how long they can take; empty otherwise.

### `gpx-info`

Say what GPX files hold without importing them: size, name, description, time, creator, tracks, points and their time span, and the tracks of the devices each names.

<small>reads only</small>

```text
gpx-info <gpx>...
```

| Argument   | What it is              |
| ---------- | ----------------------- |
| `<gpx>...` | VFS paths to GPX files. |

```bash
gpx-info /home/anna/staging/files/inbox/upload-2026-10-16/hike.gpx
gpx-info /home/anna/staging/files/inbox/upload-2026-10-16/*.gpx
```

With `JSON_OUTPUT=1`: one entry per file, in the order given; a file that could not be read gives its error instead.

## H

### `hello`

Say hello (example TypeScript module command)

<small>reads only</small>

```text
hello <name>
```

| Argument | What it is     |
| -------- | -------------- |
| `<name>` | name to greet. |

### `highlights`

Choose a period's highlights, a few pictures of each of its most memorable events, and make an album of them.

<small>reads only</small>

```text
highlights [--owner=<string>] [--camera=<string>] [--not-camera=<string>] [--staging] [--exclude=<string>] [--include=<string>] [--events] [--count=<number>] [--album] [--update=<string>] [--name=<string>] [--access=<string>] [<period>]
```

| Argument     | What it is                                                                    |
| ------------ | ----------------------------------------------------------------------------- |
| `[<period>]` | a year, a month or a day, as YYYY, YYYY-MM or YYYY-MM-DD (default: this year) |

| Option                  | What it does                                                                                                                                                                                                                                               |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--owner=<string>`      | only what the cameras of this person took while they were theirs, favouring pictures the person is in; a path or a slug (repeatable)                                                                                                                       |
| `--camera=<string>`     | only what this camera took, beside those of each --owner; a path or a slug (repeatable)                                                                                                                                                                    |
| `--not-camera=<string>` | nothing this camera took, starred or not; a path or a slug (repeatable)                                                                                                                                                                                    |
| `--staging`             | choose from your own staging area too; what is chosen stays there, and others see it in the album once it is filed.                                                                                                                                        |
| `--exclude=<string>`    | leave out an event: an album's path or slug, the path of a picture in it, words of a title, a label, or a date (repeatable). Funerals and the like are left out by themselves.                                                                             |
| `--include=<string>`    | keep an event that would be left out as a funeral or the like, named as for --exclude (repeatable)                                                                                                                                                         |
| `--events`              | list the events chosen, with their scores, instead of the pictures.                                                                                                                                                                                        |
| `--count=<number>`      | how many to choose at most (default 90 of a year, 30 of a month, 12 of a day; at most 1000)                                                                                                                                                                |
| `--album`               | make a new album that links what was chosen.                                                                                                                                                                                                               |
| `--update=<string>`     | choose again for an album --album made, by its path or slug: as it was made, but for the options given here. --exclude and --include add to those it has. What was added to or removed from the album by hand stays so, and --count is of the whole album. |
| `--name=<string>`       | the album's name (default: Highlights and the period)                                                                                                                                                                                                      |
| `--access=<string>`     | who has access to the album (default, private, shared, everyone; default: as your new albums are)                                                                                                                                                          |

```bash
highlights 2025
highlights 2025 --owner Anna_Andersson --owner Bo_Andersson --album
highlights --staging --album
highlights 2025 --events --exclude 2025-01-01
highlights --update Highlights_2025 --exclude 2025-08
highlights 2025-07 --camera Sailboat_Camera --count 40 --album --name 'Juli'
```

With `JSON_OUTPUT=1`: HighlightsAnswer: the first and last day, how many there were to choose from, how many were left out for their camera, the events left out and those shown with their scores, what was chosen, oldest first, and the album made of it or chosen for again, with what changed in it.

## L

### `label-model`

Learn labels from their pictures, so search --like /archive/tags/\<label> can suggest where else they belong.

<small>reads only</small>

```text
label-model [--all] [-v] [--if-stale] <subcommand> <label> <paths>...
```

| Argument       | What it is                                                |
| -------------- | --------------------------------------------------------- |
| `<subcommand>` | train \| show \| list \| reject \| unreject.              |
| `<label>`      | the label (train takes several)                           |
| `<paths>...`   | reject, unreject: files or albums that are not the label. |

| Option       | What it does                                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `--all`      | train: every label in use, and every word of the vocabulary in the archive's language.                                     |
| `-v`         | train: report how long each phase took.                                                                                    |
| `--if-stale` | train: only labels whose members or rejections changed since they were trained, or that were trained more than a week ago. |

```bash
label-model train exempeletikett
label-model train --all --if-stale
label-model reject exempeletikett /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
search --like /archive/tags/exempeletikett --kind photo,video
```

With `JSON_OUTPUT=1`: for `train`, each label's LabelTrainResult; for `show`, the LabelModelSummary; for `list`, every kept model's LabelModelSummary; for `reject` and `unreject`, how many the label has rejected.

### `latest`

List the most recently captured media, newest first.

<small>reads only</small>

```text
latest <count>
```

| Argument  | What it is                              |
| --------- | --------------------------------------- |
| `<count>` | number of results (default 10, max 500) |

```bash
latest
latest 20
```

With `JSON_OUTPUT=1`: the most recently captured media, newest first, with capture time and dimensions.

### `location-link-media`

Link geotagged media files to the location whose shape contains them (\<file>/location softlink)

<small>changes things</small>

```text
location-link-media [--location=<path>] [--point=<path>] [--root=<string>] [--dry-run] [--force] [--verbose]
```

| Option              | What it does                                                                |
| ------------------- | --------------------------------------------------------------------------- |
| `--location=<path>` | only the files inside this location's shape, and those it no longer covers. |
| `--point=<path>`    | only the file owning this \<file>/position node.                            |
| `--root=<string>`   | media root to scan (default: /archive/albums)                               |
| `--dry-run`         | report without creating or removing links.                                  |
| `--force`           | replace links made by hand or by the import too.                            |
| `--verbose`         | print each link.                                                            |

```bash
location-link-media
location-link-media --location /archive/locations/Exempelparken
```

With `JSON_OUTPUT=1`: how many files were linked, unlinked, skipped and left outside every location.

### `location-list`

List locations with their saved coordinates.

<small>reads only</small>

```text
location-list [--without-coordinates] [--count] <root>
```

| Argument | What it is                                       |
| -------- | ------------------------------------------------ |
| `<root>` | Location directory (default: /archive/locations) |

| Option                  | What it does                               |
| ----------------------- | ------------------------------------------ |
| `--without-coordinates` | skip the position-registry scan.           |
| `--count`               | with how many pictures are linked to each. |

With `JSON_OUTPUT=1`: the locations, each with its address, its coordinates, the town it is in, where the photo chosen for it is, and with --count how many pictures it has, as JSON (LocationEntry[]).

### `location-locate`

Give a location coordinates from its linked media, falling back to geocoding its address.

<small>changes things</small>

```text
location-locate [--all] [--root=<string>] [--limit=<string>] [--min-points=<string>] [--max-spread=<string>] [--radius=<string>] [--no-geocode] [--force] [--refresh] [--dry-run] [--verbose] <path>
```

| Argument | What it is                                                                 |
| -------- | -------------------------------------------------------------------------- |
| `<path>` | VFS path to a location (e.g. /archive/locations/\<slug>); omit with --all. |

| Option                  | What it does                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `--all`                 | Process every location under --root.                                                             |
| `--root=<string>`       | Locations root (default: /archive/locations)                                                     |
| `--limit=<string>`      | Stop after this many locations.                                                                  |
| `--min-points=<string>` | Fewest geotagged files a centroid may rest on (default 2)                                        |
| `--max-spread=<string>` | Reject a centroid whose media spread wider than this, in meters (default 25000)                  |
| `--radius=<string>`     | Fixed radius in meters, instead of one derived from the media spread.                            |
| `--no-geocode`          | Centroid only — never fall back to the address geocoder.                                         |
| `--force`               | Re-locate locations that already have a shape.                                                   |
| `--refresh`             | Re-derive a placed location too, writing only what moved; never touches coordinates set by hand. |
| `--dry-run`             | Report what would be applied without writing anything.                                           |
| `--verbose`             | Print each location.                                                                             |

### `location-region`

Turn a location name (a city, a country, an area) into the region search --bbox filters on.

<small>reads only</small>

```text
location-region [--countrycodes=<string>] [--bbox-only] <name>...
```

| Argument    | What it is                                          |
| ----------- | --------------------------------------------------- |
| `<name>...` | the location as the user named it, in any language. |

| Option                    | What it does                                                          |
| ------------------------- | --------------------------------------------------------------------- |
| `--countrycodes=<string>` | limit the match to these countries, comma-separated ISO codes (se,no) |
| `--bbox-only`             | print only the box, for search --bbox=$(…)                            |

```bash
location-region Exempelstad
search --bbox=$(location-region Exempelstad --bbox-only) --group-by album
```

With `JSON_OUTPUT=1`: the location's full name and its bounding box as north,south,east,west — the form search --bbox= takes.

### `location-rename`

Give a location another slug, moving every link to it along (photos, residents, tracks, suggested albums)

<small>changes things</small>

```text
location-rename [--slug=<string>] [--all] [--dry-run] [--verbose] [<location...>]
```

| Argument          | What it is                                                |
| ----------------- | --------------------------------------------------------- |
| `[<location...>]` | path of a location, or its slug under /archive/locations. |

| Option            | What it does                                                                            |
| ----------------- | --------------------------------------------------------------------------------------- |
| `--slug=<string>` | the new slug, written as Capital_Underscore (default: derived from the name it has now) |
| `--all`           | every location whose slug is not Capital_Underscore, instead of the locations named.    |
| `--dry-run`       | report what would change without changing anything.                                     |
| `--verbose`       | list each link too.                                                                     |

```bash
location-rename /archive/locations/Exempelgatan_1 --slug Mormors_Hus
location-rename --all --dry-run
```

With `JSON_OUTPUT=1`: RenameAnswer: each location renamed, its old and new path, how many links followed, how many of those took the new slug as their name, and what else kept its path; with --dry-run, what would change.

### `location-timeline`

What happened at one location as a chronological feed: residents moving in and out, its events and the albums with photos from it.

<small>reads only</small>

```text
location-timeline [--no-albums] <target>
```

| Argument   | What it is                 |
| ---------- | -------------------------- |
| `<target>` | VFS path to location node. |

| Option        | What it does                                 |
| ------------- | -------------------------------------------- |
| `--no-albums` | skip the albums, which are most of the cost. |

```bash
location-timeline /archive/locations/Ekbacksvagen
```

With `JSON_OUTPUT=1`: the location's history in order: moves in and out, its events and the albums with photos taken there.

### `location-update`

Change a location's name, address, description, city or country.

<small>changes things</small>

```text
location-update [--name=<string>] [--address=<string>] [--description=<string>] [--city=<string>] [--country=<string>] [--clear=<string>] <target>
```

| Argument   | What it is                 |
| ---------- | -------------------------- |
| `<target>` | VFS path to location node. |

| Option                   | What it does                                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `--name=<string>`        | what the location is called; its slug follows, and a name given here is never looked up again (track-places --rename) |
| `--address=<string>`     | the written address; a change is geocoded again by location-upkeep.                                                   |
| `--description=<string>` | free text about the location.                                                                                         |
| `--city=<string>`        | city.                                                                                                                 |
| `--country=<string>`     | country.                                                                                                              |
| `--clear=<string>`       | remove a field (repeatable): address, description, city or country.                                                   |

```bash
location-update /archive/locations/Ekbacksvagen --address 'Ekbacksvägen 4, 123 45 Exempelby'
location-update /archive/locations/Ekbacksvagen --clear description
```

With `JSON_OUTPUT=1`: which fields changed, and where the location is: at another path when its name changed.

### `look-alike-repair`

Check staged photos' look-alikes again, so those an earlier version found among different shots, edits, animations and camera RAWs are no longer listed.

<small>administrators only · reads only</small>

```text
look-alike-repair [--apply]
```

| Option    | What it does                              |
| --------- | ----------------------------------------- |
| `--apply` | write what changed (default is a dry run) |

```bash
look-alike-repair
look-alike-repair --apply
```

With `JSON_OUTPUT=1`: how many staged files with look-alikes it checked, how many of their findings changed, or would, and how many could not be checked.

## M

### `media-details`

Read description, time, location, camera with owners, albums, tagged people (with age), comments and versions for a media file.

<small>reads only</small>

```text
media-details [--album=<path>] [--fields=<string>] <file>
```

| Argument | What it is             |
| -------- | ---------------------- |
| `<file>` | VFS path to file node. |

| Option              | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `--album=<path>`    | album context for stack membership and exclusion details. |
| `--fields=<string>` | extra fields to include: raw (the full exiftool dump)     |

```bash
media-details /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: the file's description, when and where it was taken, its albums, the people in it with their ages, and its versions.

### `media-heal`

Start a pass of media-scan over the albums or a staging area when one is due, and none while a pass runs.

<small>changes things</small>

```text
media-heal [--rest=<number>] [-n]
```

| Option            | What it does                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| `--rest=<number>` | Seconds after a pass that found nothing before the next (default CFG_MEDIA_HEAL_REST, else 21600) |
| `-n`              | Dry run — say whether a pass is due without announcing it.                                        |

```bash
media-heal -n
media-heal --rest 0
```

With `JSON_OUTPUT=1`: whether a pass was announced, and why or why not.

### `media-resolve-time`

Re-resolve media originals' capture times from their stored exif, sidecar and manual sources.

<small>changes things</small>

```text
media-resolve-time [--dry-run] [--under=<path>] [--camera=<path>] [-v]
```

| Option            | What it does                                                                |
| ----------------- | --------------------------------------------------------------------------- |
| `--dry-run`       | report what would change, write nothing.                                    |
| `--under=<path>`  | only the files in the tree under this directory or album, or this one file. |
| `--camera=<path>` | only files linked to this camera (its cameraPath)                           |
| `-v`              | print every file that changes.                                              |

```bash
media-resolve-time --dry-run
media-resolve-time --under /archive/albums/Exempelalbum_2019
media-resolve-time --camera /archive/cameras/Exempelkamera --dry-run
```

With `JSON_OUTPUT=1`: how many files had their capture time re-resolved, and from which source.

### `media-scan`

Emit media events for files the bridge never saw (backfill / gap recovery)

<small>changes things</small>

```text
media-scan [--limit=<number>] [--max-active=<number>] [--depth=<number>] [--scan-limit=<number>] [--restart] [--no-gaps] [--if-idle] [--only=<string>] [-n] [-v] <root>
```

| Argument | What it is                                |
| -------- | ----------------------------------------- |
| `<root>` | Subtree to scan (default /archive/albums) |

| Option                  | What it does                                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--limit=<number>`      | Maximum events to emit per run; 0 emits every gap found (default 1000)                                                                                                               |
| `--max-active=<number>` | Cap running media-ingest instances plus queued triggers; 0 adds no cap (default 500)                                                                                                 |
| `--depth=<number>`      | Maximum directory depth (default 12)                                                                                                                                                 |
| `--scan-limit=<number>` | Maximum files examined per run; 0 walks the whole subtree (default 20000)                                                                                                            |
| `--restart`             | Ignore the stored resume point and start the pass at the top.                                                                                                                        |
| `--no-gaps`             | Only discover unindexed files; skip half-indexed ones.                                                                                                                               |
| `--if-idle`             | Hold back the facts whose pipelines have work ready, in the trigger pool or the media pool, and name them; scan nothing when all wait, or when EMS cannot be asked what it runs now. |
| `--only=<string>`       | Emit only these fact types, comma-separated (e.g. media.faces.stale); the cursor still moves, so follow with a --restart pass for the rest.                                          |
| `-n`                    | Dry run — report what would be emitted.                                                                                                                                              |
| `-v`                    | Verbose output.                                                                                                                                                                      |

```bash
media-scan /archive/albums/Exempelalbum_2019
media-scan --limit 500 /archive/albums
media-scan --only media.faces.stale --scan-limit 0 /archive/albums
```

With `JSON_OUTPUT=1`: how many files were announced to the media pipeline.

### `media-sidecars`

Pair the Google Photos Takeout JSON and XMP sidecars in a folder with their files, as \<file>/sidecar, carry over their dates, places, captions and favourites, and file the files an XMP names as made from under \<file>/versions.

<small>changes things</small>

```text
media-sidecars [--dry-run] <folder>
```

| Argument   | What it is                                                                                    |
| ---------- | --------------------------------------------------------------------------------------------- |
| `<folder>` | the folder whose sidecars are paired, at any depth; the working directory when none is given. |

| Option      | What it does                                                   |
| ----------- | -------------------------------------------------------------- |
| `--dry-run` | count what would be paired and carried over, changing nothing. |

```bash
media-sidecars /home/anna/staging/files/google-photos/upload-2026-10-18
media-sidecars '/home/anna/staging/files/google-photos/Takeout/Google Photos/Sommar i Exempelstad' --dry-run
```

With `JSON_OUTPUT=1`: MediaSidecarsAnswer: the sidecars found, paired, shared and unmatched, what the files were given, and how many files were filed as versions.

### `members-album`

List an album's media by the album's own rules: an imported album's files/ folder, links followed, the cover left out, stacks of similar photos folded.

<small>reads only</small>

```text
members-album [--include-stacked] <album>
```

| Argument  | What it is  |
| --------- | ----------- |
| `<album>` | album path. |

| Option              | What it does                                            |
| ------------------- | ------------------------------------------------------- |
| `--include-stacked` | text output: also list the photos folded under a stack. |

```bash
members-album /archive/albums/Exempelalbum_2019
members-album /archive/albums/Exempelalbum_2019 --include-stacked
```

With `JSON_OUTPUT=1`: every member, stacked ones included: its path, node id, the link it is a member through, and for a stacked photo the front that stands for it and the stack size.

### `merge-duplicates`

Keep one file of a set of duplicates, fill it in from the others, and move them to the trash as one batch.

<small>changes things</small>

```text
merge-duplicates [--batch=<string>] [--label=<string>] [--dry-run] <keep> <drop>...
```

| Argument    | What it is                             |
| ----------- | -------------------------------------- |
| `<keep>`    | the file kept.                         |
| `<drop>...` | the duplicates dropped into the trash. |

| Option             | What it does                                                                   |
| ------------------ | ------------------------------------------------------------------------------ |
| `--batch=<string>` | trash into this batch (an id from trash put --batch), or with no id a new one. |
| `--label=<string>` | what the batch is called in the trash.                                         |
| `--dry-run`        | say what would be filled in and trashed, changing nothing.                     |

```bash
merge-duplicates /archive/albums/Exempelalbum/files/IMG_0001.jpg /home/anna/staging/files/inbox/IMG_0001.jpg
merge-duplicates --label 'Copies of a sailboat' /archive/albums/Exempelalbum/files/IMG_0002.jpg /home/anna/staging/files/inbox/IMG_0002.jpg --dry-run
```

With `JSON_OUTPUT=1`: MergeDuplicatesResult: the fields filled in, how many were trashed, and the batch that trash restore takes back.

## N

### `news-albums`

Recently created albums, newest first, with who made them, as news entries (core news gathers them)

<small>reads only</small>

```text
news-albums [--limit=<number>] [--preview=<number>] [--albums=<path>]
```

| Option               | What it does                                 |
| -------------------- | -------------------------------------------- |
| `--limit=<number>`   | albums returned (default 8)                  |
| `--preview=<number>` | pictures kept per album (default 5)          |
| `--albums=<path>`    | album root to read (default /archive/albums) |

```bash
news-albums
news-albums --limit 20 --preview 0
```

With `JSON_OUTPUT=1`: the newest albums by creation time as news entries: when, who made it, a title, the album, and the route that draws it with the member count and a few pictures.

## O

### `onthisday-media`

The years with pictures taken on a day (MM-DD, default today), as onthisday entries (core onthisday gathers them)

<small>reads only</small>

```text
onthisday-media [--limit=<string>] [<day>]
```

| Argument  | What it is                                      |
| --------- | ----------------------------------------------- |
| `[<day>]` | day as MM-DD (default today in EiN's time zone) |

| Option             | What it does                                             |
| ------------------ | -------------------------------------------------------- |
| `--limit=<string>` | years returned, newest first, or all of them (default 8) |

```bash
onthisday-media
onthisday-media 06-21 --limit 20
onthisday-media --limit all
```

With `JSON_OUTPUT=1`: one onthisday entry per year with pictures taken on that day, newest year first: the year, a title, the year's first picture, and the route that draws it as a ring.

## P

### `parse-eval`

Score the search parse (archive-parse) against the filters each question means.

<small>reads only</small>

```text
parse-eval [--questions=<path>] [--limit=<number>]
```

| Option               | What it does                                         |
| -------------------- | ---------------------------------------------------- |
| `--questions=<path>` | a JSON array of {text, people, locations, from, to}. |
| `--limit=<number>`   | stop after this many questions.                      |

```bash
parse-eval --questions /tmp/parse-questions.json
```

With `JSON_OUTPUT=1`: per question: people, locations and years right of those asked for, names made up, and the time; totals and p50/p90.

### `person`

People and family tree management.

```text
person <subcommand>
```

| Argument       | What it is         |
| -------------- | ------------------ |
| `<subcommand>` | Subcommand to run. |

```bash
person info /archive/people/Anna_Exempel
person create /archive/people/Cecilia_Exempel --name 'Cecilia Exempel'
```

With `JSON_OUTPUT=1`: whatever the subcommand answers with.

### `person-add-event`

Add an event (blob) to a person, album, location or camera.

<small>changes things</small>

```text
person-add-event [--type=<string>] [--date=<string>] [--qualifier=<string>] [--body=<string>] [--lat=<string>] [--lng=<string>] [--writer=<path>] <target> [<name>]
```

| Argument   | What it is                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------ |
| `<target>` | VFS path to the person, album, location or camera.                                         |
| `[<name>]` | optional event name (e.g. birth, wedding); without one, it is made from the type and date. |

| Option                 | What it does                                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `--type=<string>`      | event type: birth, death, marriage, engagement, generic; a dated birth/death also sets born/died.                      |
| `--date=<string>`      | event date (YYYY[-MM[-DD]])                                                                                            |
| `--qualifier=<string>` | the date is about, before or after the day it names: about, before or after; a birth/death sets the same on born/died. |
| `--body=<string>`      | event body text (markdown); - reads it from stdin.                                                                     |
| `--lat=<string>`       | latitude for the event position node.                                                                                  |
| `--lng=<string>`       | longitude for the event position node.                                                                                 |
| `--writer=<path>`      | the person who wrote the text, linked as the event's `writer`; without it, whoever adds the event.                     |

```bash
person-add-event --date 1998-06 --body 'Flyttade till Lund' /archive/people/Anna_Exempel
person-add-event --type marriage --date 1972-05-20 /archive/people/Anna_Exempel wedding
person-add-event --date 2019-07-14 --body 'A day on the water' --writer /archive/people/Anna_Exempel /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: the event path; the event is written, and for a dated birth/death the born/died attr.

### `person-check`

Check family-tree integrity (dangling links, reciprocity, cycles, dates, birth/death events not on born/died, faces on photos from before the birth)

<small>reads only</small>

```text
person-check [--json] <root>
```

| Argument | What it is                            |
| -------- | ------------------------------------- |
| `<root>` | people root (default /archive/people) |

| Option   | What it does |
| -------- | ------------ |
| `--json` | JSON output. |

```bash
person-check /archive/people
```

With `JSON_OUTPUT=1`: every dangling link, missing reciprocal, cycle, impossible date, birth/death event not mirrored onto born/died and face on a photo taken before its person was born it found.

### `person-children`

List a person's children (children/ dir)

<small>reads only</small>

```text
person-children <target>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<target>` | VFS path to person node. |

```bash
person-children /archive/people/Bo_Exempel
```

With `JSON_OUTPUT=1`: each child's name and slug.

### `person-cover`

Give a named person without a cover the crop of one of their own faces (coverPhoto softlink)

<small>changes things</small>

```text
person-cover [--all] [--file=<path>] [--repick] [--limit=<number>] [--verbose] <person>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<person>` | person path (repeatable) |

| Option             | What it does                                                                        |
| ------------------ | ----------------------------------------------------------------------------------- |
| `--all`            | every named person.                                                                 |
| `--file=<path>`    | the people whose faces are in this image.                                           |
| `--repick`         | choose again over a cover this command picked earlier; never over one somebody set. |
| `--limit=<number>` | stop after this many people.                                                        |
| `--verbose`        | print each person as it is written.                                                 |

```bash
person-cover /archive/people/Anna_Exempel
person-cover --file /archive/media/2019/IMG_0001.jpg
person-cover --all --limit 50
person-cover --all --repick
```

With `JSON_OUTPUT=1`: nothing; a coverPhoto softlink to a face crop is written for each named person that had no usable cover.

### `person-create`

Create a person node.

<small>changes things</small>

```text
person-create [--name=<string>] [--fullname=<string>] [--gender=<string>] [--born=<string>] [--died=<string>] [--allergies=<string>] <target>
```

| Argument   | What it is                    |
| ---------- | ----------------------------- |
| `<target>` | VFS path for the person node. |

| Option                       | What it does                          |
| ---------------------------- | ------------------------------------- |
| `--name=<string>`, `-n`      | Display name.                         |
| `--fullname=<string>`, `-f`  | Full name.                            |
| `--gender=<string>`, `-g`    | Gender: male, female, other, unknown. |
| `--born=<string>`, `-b`      | Birth date (YYYY[-MM[-DD]])           |
| `--died=<string>`, `-d`      | Death date (YYYY[-MM[-DD]])           |
| `--allergies=<string>`, `-a` | Allergy notes.                        |

```bash
person-create /archive/people/Disa_Exempel --name 'Disa Exempel' --born 2019-01-01
```

With `JSON_OUTPUT=1`: nothing; the person node is created.

### `person-detach`

Take faces off a person: to a new unnamed person, to an existing one, or off identity entirely.

<small>changes things</small>

```text
person-detach [--to=<string>] [--to-new-person] [--rematch] [--before-birth] [--dry-run] [--verbose] <facePath...>
```

| Argument        | What it is                                            |
| --------------- | ----------------------------------------------------- |
| `<facePath...>` | regions or voices, e.g. /albums/x.jpg/regions/face-0. |

| Option            | What it does                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| `--to=<string>`   | move the faces to this person (path or bare unknown id)                                        |
| `--to-new-person` | mint one unnamed person and move the faces there.                                              |
| `--rematch`       | not this person: let recognition place each face again, never back on the person it left.      |
| `--before-birth`  | with --to: move faces from photos taken before that person was born too; without it they stay. |
| `--dry-run`       | report what would move without changing anything.                                              |
| `--verbose`       | print each face.                                                                               |

```bash
person-detach --rematch /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg/regions/face-1
person-detach --to-new-person /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg/regions/face-1
```

With `JSON_OUTPUT=1`: which faces moved, and to whom, and the unnamed people left empty and removed.

### `person-discard`

Say unidentified people are not a person at all: unassign and lock everything they hold, and remove them.

<small>changes things</small>

```text
person-discard [--dry-run] <person...>
```

| Argument      | What it is                                  |
| ------------- | ------------------------------------------- |
| `<person...>` | unnamed people, by path or bare unknown id. |

| Option      | What it does                                    |
| ----------- | ----------------------------------------------- |
| `--dry-run` | report what would go without changing anything. |

```bash
person-discard /archive/people/unknown/01J0EXAMPLE
person-discard --dry-run 01J0EXAMPLE 01J0EXAMPLF
```

With `JSON_OUTPUT=1`: the people removed, with how many regions and voices each let go, and the ones refused.

### `person-faces`

Every face and tag assigned to a person, with the photo each came from.

<small>reads only</small>

```text
person-faces [--limit=<string>] [--offset=<string>] [--sort=<string>] [--at=<string>] [--spread=<string>] [--doubtful] <person>
```

| Argument   | What it is                                               |
| ---------- | -------------------------------------------------------- |
| `<person>` | person path, or a bare id under /archive/people/unknown. |

| Option              | What it does                                                                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `--limit=<string>`  | max faces to return (default: all as text, 500 as JSON)                                                                             |
| `--offset=<string>` | skip this many (default 0)                                                                                                          |
| `--sort=<string>`   | 'confidence' (default), 'file', chronological 'date', 'newest' first, or 'doubt' (the ones a person asked about, then the clearest) |
| `--at=<string>`     | with --sort newest: start at this year, month or day, in place of --offset.                                                         |
| `--spread=<string>` | that many, spread evenly over the whole list in its order, instead of a page of it.                                                 |
| `--doubtful`        | only the faces in question: questioned by somebody, or found looking like somebody else.                                            |

```bash
person-faces /archive/people/Anna_Exempel
person-faces --limit 20 --sort date /archive/people/Anna_Exempel
person-faces --sort newest --at 2012-06 /archive/people/Anna_Exempel
person-faces --sort date --spread 10 /archive/people/Anna_Exempel
person-faces --doubtful --sort doubt /archive/people/Anna_Exempel
```

With `JSON_OUTPUT=1`: the faces assigned to the person, with the photo each came from; JSON pages, and nextOffset starts the next page.

### `person-family-tree`

Display ancestors and descendants of a person.

<small>reads only</small>

```text
person-family-tree [--up=<number>] [--down=<number>] <target>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<target>` | VFS path to person node. |

| Option            | What it does                       |
| ----------------- | ---------------------------------- |
| `--up=<number>`   | ancestor generations (default 3)   |
| `--down=<number>` | descendant generations (default 2) |

```bash
person-family-tree --up 2 --down 2 /archive/people/Anna_Exempel
```

With `JSON_OUTPUT=1`: the person's ancestors and descendants to the given depth.

### `person-fixup`

Repair family-tree links (recreate missing reciprocals, rewrite stale reciprocal paths, drop dangling)

<small>changes things</small>

```text
person-fixup [--dry-run=<string>] [--delete-orphans] <root>
```

| Argument | What it is                            |
| -------- | ------------------------------------- |
| `<root>` | people root (default /archive/people) |

| Option               | What it does                              |
| -------------------- | ----------------------------------------- |
| `--dry-run=<string>` | report without changing.                  |
| `--delete-orphans`   | delete unnamed people left with no faces. |

```bash
person-fixup --dry-run /archive/people
```

With `JSON_OUTPUT=1`: which family links would be recreated, rewritten or dropped; exits 1 when a person could not be repaired.

### `person-graph`

Family graph around a person as nodes and edges, for drawing a tree.

<small>reads only</small>

```text
person-graph [--up=<number>] [--down=<number>] [--only=<path>] [--to=<path>] <target>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<target>` | VFS path to person node. |

| Option            | What it does                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `--up=<number>`   | ancestor generations (default 2, max 8)                                                      |
| `--down=<number>` | descendant generations (default 2, max 8)                                                    |
| `--only=<path>`   | draw only the person and these people, no walk (repeatable)                                  |
| `--to=<path>`     | draw the line of relations from the person to this one: how the two are related (repeatable) |

```bash
person-graph --up 2 --down 2 /archive/people/Anna_Exempel
person-graph /archive/people/Anna_Exempel --only /archive/people/Bo_Exempel --only /archive/people/Cecilia_Exempel
person-graph /archive/people/Anna_Exempel --to /archive/people/Bo_Exempel
```

With `JSON_OUTPUT=1`: the family graph around the person as nodes and edges, for drawing.

### `person-how-related`

Compute the kinship term between two persons (English/Swedish)

<small>reads only</small>

```text
person-how-related [--lang=<string>] [--json] <a> <b>
```

| Argument | What it is     |
| -------- | -------------- |
| `<a>`    | first person.  |
| `<b>`    | second person. |

| Option            | What it does                         |
| ----------------- | ------------------------------------ |
| `--lang=<string>` | en\|sv (default $CFG_LANGUAGE or en) |
| `--json`          | JSON output.                         |

```bash
person-how-related /archive/people/Anna_Exempel /archive/people/Bo_Exempel
person-how-related --lang sv /archive/people/Anna_Exempel /archive/people/Bo_Exempel
```

With `JSON_OUTPUT=1`: the kinship term in English and Swedish, as a sentence to repeat as it comes.

### `person-info`

Show person details, relationships, and events.

<small>reads only</small>

```text
person-info <target>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<target>` | VFS path to person node. |

```bash
person-info /archive/people/Bo_Exempel
```

With `JSON_OUTPUT=1`: the person's name, birth and death dates, their parents, partners and children, their events, and how many files are kept with them.

### `person-list`

List the named people, with how many files of the library each is seen or heard in.

<small>reads only</small>

```text
person-list [--sort=<string>] [--limit=<number>] [--min=<number>]
```

| Option             | What it does                                                                                                                                              |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--sort=<string>`  | name (default; placeholder names last), count (most pictured first) or family (you and your close family, then the others by name; files are not counted) |
| `--limit=<number>` | at most this many people.                                                                                                                                 |
| `--min=<number>`   | only people in at least this many files.                                                                                                                  |

With `JSON_OUTPUT=1`: the named people with the number of files each is in and where their portrait is, as JSON (PersonListEntry[]).

### `person-merge`

Merge people into another (faces, voices, events, relations, homes, measurements, comments, files and links to them move; the sources are removed)

<small>changes things</small>

```text
person-merge [--dry-run] [--force] [--before-birth] [--verbose] <src...> <dst>
```

| Argument   | What it is            |
| ---------- | --------------------- |
| `<src...>` | people to merge away. |
| `<dst>`    | person to keep.       |

| Option           | What it does                                                                                                                                                                        |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--dry-run`      | report what would move without changing anything.                                                                                                                                   |
| `--force`        | merge even if a source has what the destination cannot take (children this cannot move, a home it has with other dates, a folder you may not write in), which goes with the source. |
| `--before-birth` | move faces from photos taken before the destination was born too; without it they stay on the source, and one in a trash or out of your reach is left without a person.             |
| `--verbose`      | print detail.                                                                                                                                                                       |

```bash
person-merge /archive/people/unnamed-1 /archive/people/Anna_Exempel
```

With `JSON_OUTPUT=1`: what moved; with --dry-run, what would move.

### `person-name`

Name an unidentified person and move them into /people.

<small>changes things</small>

```text
person-name [--name=<string>] [--slug=<string>] [--fullname=<string>] [--birthname=<string>] [--gender=<string>] [--born=<string>] [--died=<string>] <person>
```

| Argument   | What it is                              |
| ---------- | --------------------------------------- |
| `<person>` | path (or bare id) of an unnamed person. |

| Option                 | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `--name=<string>`      | display name (required)                       |
| `--slug=<string>`      | path segment (default: derived from the name) |
| `--fullname=<string>`  | full name.                                    |
| `--birthname=<string>` | name at birth.                                |
| `--gender=<string>`    | male, female, other, unknown.                 |
| `--born=<string>`      | birth date (YYYY[-MM[-DD]])                   |
| `--died=<string>`      | death date (YYYY[-MM[-DD]])                   |

```bash
person-name --name 'Anna Exempel' --born 1970-01-01 /archive/people/unnamed-1
```

With `JSON_OUTPUT=1`: the named person and their new path under /archive/people.

### `person-prune`

Take away the unidentified people whose every face the detector was too unsure of to start a person, and leave those faces without a person.

<small>administrators only · reads only</small>

```text
person-prune [--apply] [--verbose]
```

| Option      | What it does                                                   |
| ----------- | -------------------------------------------------------------- |
| `--apply`   | take them away; without it the command only says who would go. |
| `--verbose` | print each person who goes, or would go, and each one kept.    |

```bash
person-prune
person-prune --apply
```

With `JSON_OUTPUT=1`: how many unidentified people went, or would go, and how many faces that leaves without a person, and how many with only such faces were kept: for a face somebody placed, a voice, something written on or linked to them, or a face out of reach (in a trash, say), or for having changed meanwhile; exits 1 when one could not be removed.

### `person-relatives`

Who a kin phrase reaches from a person through the family tree: 'moster', 'mammas syster', 'barn', 'my father's brother'.

<small>reads only</small>

```text
person-relatives [--relation=<string>] [--age=<number>] <person>
```

| Argument   | What it is                                                             |
| ---------- | ---------------------------------------------------------------------- |
| `<person>` | the person to start from: a VFS path, or a slug under the people root. |

| Option                | What it does                                                                    |
| --------------------- | ------------------------------------------------------------------------------- |
| `--relation=<string>` | kin word or chain in Swedish or English, as the user said it.                   |
| `--age=<number>`      | also give the capture-date span in which each relative was this many years old. |

```bash
person-relatives /archive/people/Anna_Exempel --relation moster
person-relatives Anna_Exempel --relation 'mammas syster'
person-relatives Anna_Exempel --relation dotter --age 6
```

With `JSON_OUTPUT=1`: each relative the phrase reaches, with their path, name, birth and death dates and what they are to the person in Swedish and English; with --age, the capture-date span to search in.

### `person-remove`

Remove a relationship between two persons (both sides)

<small>changes things</small>

```text
person-remove <a> <b>
```

| Argument | What it is     |
| -------- | -------------- |
| `<a>`    | first person.  |
| `<b>`    | second person. |

```bash
person-remove /archive/people/Anna_Exempel /archive/people/Bo_Exempel
```

With `JSON_OUTPUT=1`: nothing; the relation is removed from both sides.

### `person-remove-home`

Remove a person↔location residence relation (both halves)

<small>changes things</small>

```text
person-remove-home <person> <location>
```

| Argument     | What it is               |
| ------------ | ------------------------ |
| `<person>`   | VFS path to person node. |
| `<location>` | VFS path to a location.  |

```bash
person-remove-home /archive/people/Anna_Exempel /archive/locations/Exempelstad
```

With `JSON_OUTPUT=1`: nothing; the residence relation is removed from both sides.

### `person-rename`

Give a person another slug, moving every link to them along (photos, relatives, homes, cameras, accounts)

<small>changes things</small>

```text
person-rename [--slug=<string>] [--all] [--dry-run] [--verbose] [<person...>]
```

| Argument        | What it is                                                   |
| --------------- | ------------------------------------------------------------ |
| `[<person...>]` | path of a named person, or their slug under /archive/people. |

| Option            | What it does                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `--slug=<string>` | the new slug, written as Capital_Underscore (default: derived from the name they have now) |
| `--all`           | every person whose slug is not Capital_Underscore, instead of the people named.            |
| `--dry-run`       | report what would change without changing anything.                                        |
| `--verbose`       | list each link too.                                                                        |

```bash
person-rename /archive/people/Anna_Exempel --slug Anna_Exempelsson
person-rename --all --dry-run
```

With `JSON_OUTPUT=1`: RenameAnswer: each person renamed, their old and new path, how many links followed, how many of those took the new slug as their name, and what else kept their path; with --dry-run, what would change.

### `person-set-home`

Record where a person lived, and when (dated relation pair)

<small>changes things</small>

```text
person-set-home [--from=<string>] [--to=<string>] [--update] <person> <location>
```

| Argument     | What it is               |
| ------------ | ------------------------ |
| `<person>`   | VFS path to person node. |
| `<location>` | VFS path to a location.  |

| Option            | What it does                                                                           |
| ----------------- | -------------------------------------------------------------------------------------- |
| `--from=<string>` | moved in (YYYY[-MM[-DD]])                                                              |
| `--to=<string>`   | moved out (YYYY[-MM[-DD]])                                                             |
| `--update`        | rewrite the span of a residence that already exists; the flags given are the new span. |

```bash
person-set-home --from 2001-01 /archive/people/Anna_Exempel /archive/locations/Exempelstad
```

With `JSON_OUTPUT=1`: nothing; the residence relation is written on both sides.

### `person-set-parent`

Add a parent relationship (parents/ ↔ children/)

<small>changes things</small>

```text
person-set-parent [--kind=<string>] <child> <parent>
```

| Argument   | What it is                     |
| ---------- | ------------------------------ |
| `<child>`  | VFS path of the child person.  |
| `<parent>` | VFS path of the parent person. |

| Option            | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `--kind=<string>` | blood (default) \| adoptive \| step \| foster. |

```bash
person-set-parent /archive/people/Cecilia_Exempel /archive/people/Anna_Exempel
person-set-parent --kind adoptive /archive/people/Disa_Exempel /archive/people/Bo_Exempel
```

With `JSON_OUTPUT=1`: nothing; the link is written.

### `person-set-partner`

Add or update a partner relationship (partners/, both directions)

<small>changes things</small>

```text
person-set-partner [--kind=<string>] [--from=<string>] [--to=<string>] <a> <b>
```

| Argument | What it is                 |
| -------- | -------------------------- |
| `<a>`    | VFS path of first person.  |
| `<b>`    | VFS path of second person. |

| Option            | What it does                  |
| ----------------- | ----------------------------- |
| `--kind=<string>` | partner (default) \| married. |
| `--from=<string>` | partnership start date.       |
| `--to=<string>`   | partnership end date.         |

```bash
person-set-partner --kind married --from 2001-01-01 /archive/people/Anna_Exempel /archive/people/Bo_Exempel
```

With `JSON_OUTPUT=1`: nothing; the link is written in both directions.

### `person-stats`

Count births, engagements, marriages and deaths by calendar month across all years.

<small>reads only</small>

```text
person-stats
```

```bash
person-stats
```

With `JSON_OUTPUT=1`: months (twelve rows of counts per kind), totals, and withoutMonth for dates known only to the year.

### `person-timeline`

One person's life as a chronological feed: events, homes, partnerships, children and albums.

<small>reads only</small>

```text
person-timeline [--no-albums] <target>
```

| Argument   | What it is               |
| ---------- | ------------------------ |
| `<target>` | VFS path to person node. |

| Option        | What it does                                                                        |
| ------------- | ----------------------------------------------------------------------------------- |
| `--no-albums` | skip the albums, which are most of the cost — the life itself in a few round trips. |

```bash
person-timeline /archive/people/Anna_Exempel
```

With `JSON_OUTPUT=1`: the person's life in order: events, homes, partnerships, children and the albums they appear in.

### `person-unknown`

List auto-created people nobody has named yet, with face counts and crops.

<small>reads only</small>

```text
person-unknown [--limit=<string>] [--offset=<string>] [--faces=<string>] [--sort=<string>] [--min-faces=<string>] [--person=<string>]
```

| Option                 | What it does                                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `--limit=<string>`     | max people to return (default 200)                                                                                |
| `--offset=<string>`    | skip this many (default 0)                                                                                        |
| `--faces=<string>`     | crops per person (default 4)                                                                                      |
| `--sort=<string>`      | 'faces' (default) or 'created'.                                                                                   |
| `--min-faces=<string>` | only people with at least this many faces and recordings together; one with none the reader sees is never listed. |
| `--person=<string>`    | return one person by node id or path.                                                                             |

```bash
person-unknown --limit 20 --sort faces
person-unknown --sort created --min-faces 5
```

With `JSON_OUTPUT=1`: auto-created people nobody has named, with their face counts and crops; JSON pages, and nextOffset starts the next page.

### `person-update`

Change a person's profile: names, birth and death dates, gender, allergies, description, contact details, details. An empty value clears the field.

<small>changes things</small>

```text
person-update [--name=<string>] [--fullname=<string>] [--birthname=<string>] [--born=<string>] [--died=<string>] [--born-qualifier=<string>] [--died-qualifier=<string>] [--gender=<string>] [--allergies=<string>] [--description=<string>] [--contact=<string>] [--details=<string>] <person>
```

| Argument   | What it is  |
| ---------- | ----------- |
| `<person>` | the person. |

| Option                      | What it does                                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------------------------- |
| `--name=<string>`           | the name shown everywhere (cannot be empty); a changed one changes their slug too.                      |
| `--fullname=<string>`       | full name.                                                                                              |
| `--birthname=<string>`      | name at birth.                                                                                          |
| `--born=<string>`           | birth date, YYYY[-MM[-DD]].                                                                             |
| `--died=<string>`           | death date, YYYY[-MM[-DD]].                                                                             |
| `--born-qualifier=<string>` | the birth date is about, before or after the day given: about, before or after; --born alone clears it. |
| `--died-qualifier=<string>` | the death date is about, before or after the day given: about, before or after; --died alone clears it. |
| `--gender=<string>`         | male, female, other or unknown.                                                                         |
| `--allergies=<string>`      | allergy notes.                                                                                          |
| `--description=<string>`    | a few words about the person.                                                                           |
| `--contact=<string>`        | contact details as a JSON list of { "type", "data" }.                                                   |
| `--details=<string>`        | facts that are not events, such as an occupation, as a JSON list of { "key", "value" }.                 |

```bash
person-update /archive/people/Anna_Andersson --born=1970-01-01 --died=''
person-update /archive/people/Anna_Andersson --born=1890 --born-qualifier=about
person-update /archive/people/Anna_Andersson --contact '[{"type":"email","data":"anna@example.com"}]'
```

With `JSON_OUTPUT=1`: where the person is: at another path when the name changed. The fields given are written, empty ones cleared.

### `person-voices`

Every recording a person is heard in, with how long they speak and a moment to hear them.

<small>reads only</small>

```text
person-voices [--limit=<string>] [--offset=<string>] [--sort=<string>] <person>
```

| Argument   | What it is                                               |
| ---------- | -------------------------------------------------------- |
| `<person>` | person path, or a bare id under /archive/people/unknown. |

| Option              | What it does                                                              |
| ------------------- | ------------------------------------------------------------------------- |
| `--limit=<string>`  | max voices to return (default: all)                                       |
| `--offset=<string>` | skip this many (default 0)                                                |
| `--sort=<string>`   | 'duration' (most spoken first, default), 'file', or chronological 'date'. |

```bash
person-voices /archive/people/Anna_Exempel
```

With `JSON_OUTPUT=1`: every recording voice assigned to the person, with its talk time and the moment to play.

### `phone-category-repair`

Have the staging categories phones already send to take away photos the phone sends again, and write down which photos they were sent.

<small>administrators only · reads only</small>

```text
phone-category-repair [--apply]
```

| Option    | What it does                                |
| --------- | ------------------------------------------- |
| `--apply` | write what was found (default is a dry run) |

```bash
phone-category-repair
phone-category-repair --apply
```

With `JSON_OUTPUT=1`: how many categories it set, or would, how many photos it wrote down as sent, and how many accounts could not be repaired.

### `phone-uploads`

The staging category a phone's photo backup goes into: yours called what the phone is, made when there is none.

<small>changes things</small>

```text
phone-uploads <phone>...
```

| Argument     | What it is                |
| ------------ | ------------------------- |
| `<phone>...` | What the phone is called. |

```bash
phone-uploads 'Pixel 9'
```

With `JSON_OUTPUT=1`: PhoneUploads.

## R

### `raw`

Detect RAW image files and report (or --sort) the non-RAW file(s) they are related to.

<small>reads only</small>

```text
raw [--sort] [-n <string>] [--unmatched] [-v] <path>
```

| Argument | What it is                                           |
| -------- | ---------------------------------------------------- |
| `<path>` | file, album, subtree, or omit for the whole library. |

| Option        | What it does                                                                                                                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--sort`      | move each RAW under the versions/ dir of its partner of the same name or capture, and delete its regions; a RAW with no such partner is left as is. On a non-RAW file, sort its RAWs under it. |
| `-n <string>` | max partner candidates per file (default 5)                                                                                                                                                    |
| `--unmatched` | scan: list only RAW files with no partner found.                                                                                                                                               |
| `-v`          | verbose output.                                                                                                                                                                                |

```bash
raw /archive/albums/Exempelalbum_2019/files/DSC_0001.NEF
raw --sort /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: the non-RAW files the RAW is related to; with --sort, what became of each RAW.

### `regenerate-face-crops`

Re-encode a bounded, resumable batch of existing face crops without re-detecting faces, or with --missing cut the ones that have no bytes.

<small>changes things</small>

```text
regenerate-face-crops [--limit=<string>] [--after=<string>] [--file=<path>] [--missing] [--dry-run] [--verbose]
```

| Option             | What it does                                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `--limit=<string>` | maximum face nodes to scan (default 100, every face of --file)                                                   |
| `--after=<string>` | resume after the node id returned as nextAfter.                                                                  |
| `--file=<path>`    | restrict the batch to one source image.                                                                          |
| `--missing`        | cut the crops that were lost, that an interrupted write left without bytes, or that were never created, instead. |
| `--dry-run`        | report the crops without writing them.                                                                           |
| `--verbose`        | print each crop considered.                                                                                      |

```bash
regenerate-face-crops --limit 200
regenerate-face-crops --missing --file /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: how many face crops were re-encoded, and where to resume.

## S

### `search-album`

Search albums by name, description and what their pictures show.

<small>reads only</small>

```text
search-album [--kinds] [-l <number>] [--root=<string>] [--like=<path>] [--not-within=<path>] <query>
```

| Argument  | What it is         |
| --------- | ------------------ |
| `<query>` | Search query text. |

| Option                | What it does                                                                                                                            |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `--kinds`             | print the content kinds this provider can return, and exit.                                                                             |
| `-l <number>`         | Max results per channel (default 10)                                                                                                    |
| `--root=<string>`     | Albums root (default: /archive/albums)                                                                                                  |
| `--like=<path>`       | albums whose pictures look like the label of this tag directory, by its model (label-model)                                             |
| `--not-within=<path>` | leave the pictures under this directory out of what albums are scored by; may be given more than once (how `search` leaves out staging) |

```bash
search-album 'kalas' -l 10
search-album --like /archive/tags/exempeletikett -l 10
```

With `JSON_OUTPUT=1`: matching albums, one row per channel that found it (name, description, members), best first within each channel.

### `search-camera`

Search cameras by name, make, model or serial number.

<small>reads only</small>

```text
search-camera [--kinds] [-l <number>] [--root=<string>] <query>
```

| Argument  | What it is         |
| --------- | ------------------ |
| `<query>` | Search query text. |

| Option            | What it does                                                |
| ----------------- | ----------------------------------------------------------- |
| `--kinds`         | print the content kinds this provider can return, and exit. |
| `-l <number>`     | Max results per channel (default 10)                        |
| `--root=<string>` | Cameras root (default: /archive/cameras)                    |

```bash
search-camera 'exempelkamera' -l 10
```

With `JSON_OUTPUT=1`: matching cameras, one row per channel that found it (name, description), best first within each.

### `search-document`

Search documents (PDF, Word, text) by what their text is about, using semantic similarity.

<small>reads only</small>

```text
search-document [--kinds] [--within=<path>] [--not-within=<path>] [-l <number>] <query>
```

| Argument  | What it is                          |
| --------- | ----------------------------------- |
| `<query>` | what the documents should be about. |

| Option                | What it does                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `--kinds`             | print the content kinds this provider can return, and exit.                                                 |
| `--within=<path>`     | rank only among the documents in this JSON array of file ids (what `search` writes)                         |
| `--not-within=<path>` | leave out the documents under this directory; may be given more than once (how `search` leaves out staging) |
| `-l <number>`         | Max results (default 10)                                                                                    |

```bash
search-document 'ett protokoll från styrelsemötet' -l 10
```

With `JSON_OUTPUT=1`: matching documents, best first, each with its path and score: 0 at the text space's floor, 1 at its strict level.

### `search-location`

Search locations by name.

<small>reads only</small>

```text
search-location [--kinds] [-l <number>] [--root=<string>] <query>
```

| Argument  | What it is         |
| --------- | ------------------ |
| `<query>` | Search query text. |

| Option            | What it does                                                |
| ----------------- | ----------------------------------------------------------- |
| `--kinds`         | print the content kinds this provider can return, and exit. |
| `-l <number>`     | Max results (default 10)                                    |
| `--root=<string>` | Locations root directory (default: /locations)              |

```bash
search-location 'Exempelstad' -l 10
```

With `JSON_OUTPUT=1`: matching locations, best first.

### `search-media`

Search media files by what they show, the text in them, what is said in them, their written descriptions and their names, or by likeness to a picture or a label.

<small>reads only</small>

```text
search-media [--kinds] [-l <number>] [--within=<path>] [--not-within=<path>] [--like=<path>] <query>
```

| Argument  | What it is                                       |
| --------- | ------------------------------------------------ |
| `<query>` | Search query text or keywords (none with --like) |

| Option                | What it does                                                                                                                                                                                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--kinds`             | print the content kinds this provider can return, and exit.                                                                                                                                                                                                      |
| `-l <number>`         | Max results per channel (default 10)                                                                                                                                                                                                                             |
| `--within=<path>`     | rank only these files: a JSON array of file ids (how `search` narrows text to a person, location or album)                                                                                                                                                       |
| `--not-within=<path>` | leave out what lies under this directory; may be given more than once (how `search` leaves out the unlisted trees, such as staging)                                                                                                                              |
| `--like=<path>`       | answer the picture channel only, by likeness to this photo or video: its stored picture vectors, or for a file without them (one put in /tmp) the embedder asked now; or to a label's tag directory, by its model (label-model), without what carries the label. |

```bash
search-media 'segelbåt' -l 10
search-media --like /archive/albums/Exempelalbum/files/IMG_0001.jpg -l 10
search-media --like /archive/tags/exempeletikett -l 10
```

With `JSON_OUTPUT=1`: matching media, one row per channel that found it, best first within each channel, with its path, channel and score on that channel's scale.

### `search-people`

Search people by partial name; every query word must match the same person.

<small>reads only</small>

```text
search-people [--kinds] [-l <number>] [--root=<string>] <query>
```

| Argument  | What it is         |
| --------- | ------------------ |
| `<query>` | Search query text. |

| Option            | What it does                                                |
| ----------------- | ----------------------------------------------------------- |
| `--kinds`         | print the content kinds this provider can return, and exit. |
| `-l <number>`     | Max results (default 10)                                    |
| `--root=<string>` | People root directory (default: /people)                    |

```bash
search-people 'Anna Exempel'
search-people -l 5 Anna
```

With `JSON_OUTPUT=1`: matching people, best first, each with a name, a slug and a score.

### `search-track`

Search tracks by the device they belong to, or their description.

<small>reads only</small>

```text
search-track [--kinds] [-l <number>] [--root=<string>] <query>
```

| Argument  | What it is         |
| --------- | ------------------ |
| `<query>` | Search query text. |

| Option            | What it does                                                |
| ----------------- | ----------------------------------------------------------- |
| `--kinds`         | print the content kinds this provider can return, and exit. |
| `-l <number>`     | Max results per channel (default 10)                        |
| `--root=<string>` | where to look for tracks (default: /dev)                    |

```bash
search-track 'exempeltur' -l 10
```

With `JSON_OUTPUT=1`: matching tracks, one row per channel that found it (name, description), best first within each.

### `see-speakers`

Tie a video's voices to the faces seen speaking them, the video's own face regions first.

<small>changes things</small>

```text
see-speakers [-v] <video>
```

| Argument  | What it is                        |
| --------- | --------------------------------- |
| `<video>` | VFS path to a voiceprinted video. |

| Option | What it does    |
| ------ | --------------- |
| `-v`   | Verbose output. |

```bash
see-speakers /archive/albums/Exempelalbum_2019/files/MVI_0042.MOV
```

With `JSON_OUTPUT=1`: nothing; each voice's asdRegionId, asdPersonId and asdScore are written.

### `source-add`

Keep a file as a source of a node, such as a scanned record of a person: moved to /archive/sources/documents, kept once, and linked from the node's sources/.

<small>changes things</small>

```text
source-add [--copy] [--name=<string>] <node> <file>
```

| Argument | What it is                                              |
| -------- | ------------------------------------------------------- |
| `<node>` | the node it describes, such as /archive/people/\<slug>. |
| `<file>` | the file to keep.                                       |

| Option            | What it does                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------------- |
| `--copy`          | copy the file and leave it where it is, instead of moving it, as is always done for a softlink. |
| `--name=<string>` | the name to keep it under, instead of its own.                                                  |

```bash
source-add /archive/people/Ruby_Wrenfield /tmp/upload-3f2a.pdf --name baptism-1962.pdf
source-add /archive/people/Harold_Wrenfield /archive/sources/documents/baptism-1962.pdf
```

With `JSON_OUTPUT=1`: where the file is kept, the link made in the node's sources/, and whether the same bytes were kept already.

### `source-list`

List the files a node was read from: the links in its sources/, such as a track's GPX files or a person's GEDCOM files.

<small>reads only</small>

```text
source-list <node>
```

| Argument | What it is                                                                   |
| -------- | ---------------------------------------------------------------------------- |
| `<node>` | the node, such as /archive/cameras/\<slug>/track or /archive/people/\<slug>. |

```bash
source-list /archive/cameras/Ruby_Iphone/track
source-list /archive/people/Ruby_Wrenfield
```

With `JSON_OUTPUT=1`: one row per kept file: its link name, path, size, type, when written, and the GEDCOM record for a person.

### `source-rm`

Take a source away from a node: its link to a file, and the file kept in /archive/sources/documents when you added it and no other link names it, one in a trash included.

<small>changes things</small>

```text
source-rm <node> <file>
```

| Argument | What it is                                                       |
| -------- | ---------------------------------------------------------------- |
| `<node>` | the node, such as /archive/people/\<slug>.                       |
| `<file>` | the kept file's path, or the link's name in the node's sources/. |

```bash
source-rm /archive/people/Ruby_Wrenfield baptism-1962.pdf
```

With `JSON_OUTPUT=1`: the link taken away, and the kept file removed with it, if it was.

### `staging`

Manage a user's private staging area: its categories and where a newly arrived folder looks like it came from, their suggested groups and the organizer that makes them, the edits that change them, and the decisions that file them into the library or discard them, each journaled and undoable.

<small>reads only</small>

```text
staging [--user=<string>] [--all] [--stale] [--since=<string>] [--full] [--queue] [--if-pending] [--at=<path>] [--new] [--to=<string>] [--name=<string>] [--into=<path>] [--access=<string>] [--except=<path>] [--expect=<string>] [--confidence=<string>] [--action=<string>] [--limit=<string>] [--cursor=<string>] [--refresh] [--force] [--repair] [--counts] [--where=<string>] [--by=<string>] [--keep=<string>] [--keep-in=<path>] [--from=<path>] [--apply] [--off] [--list] [--mutual] [--exact] [--near] [--loose-batch=<string>] [--layout-only] [--idle-minutes=<string>] [--dry-run] [--create] [--remove] [--label=<string>] [--resent=<string>] <subcommand> <path>...
```

| Argument       | What it is                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<subcommand>` | One of `init`, `status`, `check`, `detect`, `category`, `organize`, `promote`, `discard`, `accept`, `undo`, `journal`, `move`, `split`, `regroup`, `merge`, `delete`, `rename`, `pin`, `reject`, `match`, `dedupe`, `duplicates`, `resent`, `separate`, `replace`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `<path>...`    | a category's name, or suggested groups by path or slug in the default category of --user, as required; status takes the categories to count (every one by default); detect takes at most 20 folders, of staging or not (by default the folders newly arrived in the default category); organize takes the categories to organize (every one by default); discard also takes staged files and folders; accept takes at most 20 groups (50 with --dry-run); undo takes at most 20 journal entries; move takes what to move, then the folder; regroup takes the group, then the staged files to move into it (at most 2000), or with --new the files alone; merge takes the group to keep, then the groups to fold into it; rename takes the new name after it; reject takes the group, then the library album it does not go into; match takes groups (every group of the user's by default); duplicates takes a category, a folder of staged files (all of them by default), a suggested group, staged files (at most 200) for the sets they belong to, or sets by key (at most 200); dedupe takes the sets to resolve (exact:\<id> or near:\<id>), with a category, a folder in one or a suggested group to drop their files from (the default category by default); resent takes the categories to look in (every one by default); separate takes a staged file, then the look-alikes that are not the same picture as it; replace takes a library photo, then the staged file to have in its place. |

| Option                    | What it does                                                                                                                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--user=<string>`         | act on this user (defaults to the current user)                                                                                                                                                                                                   |
| `--all`                   | init, organize, match, resent, duplicates --repair: act on every user who has a staging area (administrator only)                                                                                                                                 |
| `--stale`                 | match: only the groups due a match: none for their members as they are, by another model, or older than a candidate profile.                                                                                                                      |
| `--since=<string>`        | match: only the groups around the days of the library albums whose profile changed after this time.                                                                                                                                               |
| `--full`                  | organize: plan the whole category again, not only what changed since the last run.                                                                                                                                                                |
| `--queue`                 | organize: ask for a run rather than run one; the organizer's pipeline runs it within minutes. A user may ask for their own categories.                                                                                                            |
| `--if-pending`            | organize --queue: only for a category something waits for: changes since its last run, edits, a first run, or a week since its last full build (administrator only)                                                                               |
| `--at=<path>`             | split: the first file of the new group; the front of a stack takes the whole stack along.                                                                                                                                                         |
| `--new`                   | regroup: the files make a new group of their own.                                                                                                                                                                                                 |
| `--to=<string>`           | promote: the directory a new album is made in (default /archive/albums)                                                                                                                                                                           |
| `--name=<string>`         | promote: the new album's title, its path made from it (default the first group's name); split, regroup --new: the new group's name; merge: the kept group's new name.                                                                             |
| `--into=<path>`           | promote: file into this library album instead of a new one.                                                                                                                                                                                       |
| `--access=<string>`       | promote: 'private' makes the new album yours alone; 'unshared' too, until you share it with access-set; 'default' gives it the access your new albums get.                                                                                        |
| `--except=<path>`         | promote, discard: leave this member in its group, which is then pinned (repeatable)                                                                                                                                                               |
| `--expect=<string>`       | promote, discard, accept, split, regroup, merge, delete: the member key each group must still have, in group order (repeatable)                                                                                                                   |
| `--confidence=<string>`   | accept: the least sure proposal to apply (high, medium, low; default medium)                                                                                                                                                                      |
| `--action=<string>`       | journal: only decisions of this kind (promote, file, discard, dedupe, replace, edit, reject)                                                                                                                                                      |
| `--limit=<string>`        | journal: entries per page (default 50, at most 200); duplicates: sets per page (default 50, at most 200); duplicates --refresh: files announced per call (default 5000); dedupe --apply: files dropped per call.                                  |
| `--cursor=<string>`       | journal, duplicates, duplicates --refresh, dedupe --apply: go on after this one's cursor.                                                                                                                                                         |
| `--refresh`               | duplicates: announce each staged media file whose duplicate finding is missing, from another inbox or for other bytes, for media-duplicates to record; takes a folder of the user's staging files (default all of them)                           |
| `--force`                 | duplicates --refresh: announce every staged media file.                                                                                                                                                                                           |
| `--repair`                | duplicates: check each duplicate finding against where its file is now, and fix it (with --all, every user's)                                                                                                                                     |
| `--counts`                | duplicates: how many staged copies and look-alikes the scope holds, each by where what they copy or look like lies.                                                                                                                               |
| `--where=<string>`        | duplicates, dedupe --apply: only copies or look-alikes of library photos (library), or of files within the inbox (inbox); both, in that order, by default.                                                                                        |
| `--by=<string>`           | duplicates: `folder` tells every exact copy of the scope by the folders it lies in, those of library photos and those within the inbox apart, with the sets by key.                                                                               |
| `--keep=<string>`         | dedupe: keep this file (its id) of the one set named, instead of the one the rules keep: a staged one, or of look-alikes one in the library too.                                                                                                  |
| `--keep-in=<path>`        | dedupe: of each set of copies named, keep the file that lies directly in this folder; a set with none there is left alone.                                                                                                                        |
| `--from=<path>`           | dedupe: drop only the files of the sets named that lie directly in this folder.                                                                                                                                                                   |
| `--apply`                 | dedupe: resolve every set of the scope that resolves unasked, at most 500 sets and --limit files (default and most 2000) a call.                                                                                                                  |
| `--off`                   | pin: unpin, so the organizer manages the group again; separate: no longer keep the files apart.                                                                                                                                                   |
| `--list`                  | status: the categories alone, without counting what they hold.                                                                                                                                                                                    |
| `--mutual`                | separate: no two of the files named are the same picture, not only the first and each other one.                                                                                                                                                  |
| `--exact`                 | duplicates, dedupe --apply: only byte copies.                                                                                                                                                                                                     |
| `--near`                  | duplicates, dedupe --apply: only look-alikes: the same picture in other bytes.                                                                                                                                                                    |
| `--loose-batch=<string>`  | init: the default category's folder that loose entries of files/ move into (default unsorted)                                                                                                                                                     |
| `--layout-only`           | init: make the directories and categories only; move nothing.                                                                                                                                                                                     |
| `--idle-minutes=<string>` | init: leave the loose files of files/ changed within this many minutes, which may still be being copied; resent: leave the photos that arrived within this many minutes, which the app that sent them may still ask for.                          |
| `--dry-run`               | init, organize, promote, discard, accept, dedupe, replace, duplicates --refresh: say what would be done, and do none of it.                                                                                                                       |
| `--create`                | category: make it, with its directory of groups.                                                                                                                                                                                                  |
| `--remove`                | category: remove it, which only an empty one other than the default can be.                                                                                                                                                                       |
| `--label=<string>`        | category: what a page calls it.                                                                                                                                                                                                                   |
| `--resent=<string>`       | category: what becomes of a photo that is sent here again, as by a phone that was reset: `remove` has staging resent take away one EiN has or that was discarded or deleted since, `keep` leaves it. A phone's category removes, any other keeps. |

```bash
staging init --all --loose-batch old-scans --dry-run
staging status --user anna
staging status inbox
staging status --list
staging check
staging detect
staging detect /home/anna/staging/files/inbox/upload-2026-10-18/Takeout
staging category scans --create --label "Box 3"
staging category scans --label 'Family prints'
staging category scans --remove
staging category helens-phone --resent keep
staging resent helens-phone
staging resent --all --idle-minutes 10
staging organize --all
staging organize inbox --user anna --full --dry-run
staging organize inbox --queue
staging organize --all --queue --if-pending
staging split 2019-06-14 --at /home/anna/staging/files/inbox/upload-2019-06-20/IMG_0412.jpg
staging regroup 2019-06-14 /home/anna/staging/files/inbox/upload-2019-06-20/IMG_0415.jpg
staging regroup --new --name 'Lake swim' /home/anna/staging/files/inbox/upload-2019-06-20/IMG_0420.jpg /home/anna/staging/files/inbox/upload-2019-06-20/IMG_0421.jpg
staging merge 2019-06-14 2019-06-15
staging delete 2019-07-02
staging rename 2019-06-14 'Lake weekend'
staging reject 2019-06-14 /archive/albums/Summer_2019
staging match 2019-06-14 2019-06-15
staging match --all
staging match --all --stale
staging match --since 2026-10-18T10:00:00Z
staging promote 2019-06-14 --name 'Lake weekend' --expect 0f3a9c2b4d5e6f70
staging promote 2019-06-16 --into /archive/albums/Lake_Trip_2019
staging promote 2019-06-20 --name 'Cottage notes' --access private
staging discard 2019-06-21
staging discard /home/anna/staging/files/inbox/upload-2026-10-01/blurry
staging accept 2019-06-14 2019-06-16 --dry-run
staging journal inbox --limit 50
staging undo 01JA2B3C4D5E6F7G8H9J0K1M2N
staging move /home/anna/staging/files/inbox/box-3 /home/anna/staging/files/scans
staging duplicates inbox --where library --limit 30
staging duplicates --counts
staging duplicates inbox --by folder
staging duplicates inbox exact:01JA2B3C4D5E6F7G8H9J0K1M2N near:01JA2B3C4D5E6F7G8H9J0K1M2P
staging dedupe inbox exact:01JA2B3C4D5E6F7G8H9J0K1M2N
staging dedupe inbox exact:01JA2B3C4D5E6F7G8H9J0K1M2N --keep-in '/home/anna/staging/files/inbox/takeout/Lake weekend'
staging dedupe inbox exact:01JA2B3C4D5E6F7G8H9J0K1M2N --from /home/anna/staging/files/inbox/old-phone/DCIM/Camera
staging dedupe inbox --apply --where library
staging duplicates --refresh --user anna --dry-run
staging duplicates --repair --all
staging duplicates inbox --near --where library
staging duplicates /home/anna/staging/albums/inbox/2019-06-14
staging duplicates /home/anna/staging/files/inbox/upload/IMG_0001.jpg /home/anna/staging/files/inbox/upload/IMG_0002.jpg
staging dedupe inbox near:01JA2B3C4D5E6F7G8H9J0K1M2N --keep 01JA2B3C4D5E6F7G8H9J0K1M2P
staging dedupe inbox --apply --near --where library
staging separate /home/anna/staging/files/inbox/IMG_0001.jpg /home/anna/staging/files/inbox/IMG_0002.jpg
staging separate --mutual /home/anna/staging/files/inbox/IMG_0001.jpg /home/anna/staging/files/inbox/IMG_0002.jpg /home/anna/staging/files/inbox/IMG_0003.jpg
staging replace /archive/albums/Lake_Trip_2019/IMG_0001-small.jpg /home/anna/staging/files/inbox/IMG_0001.jpg --dry-run
staging replace /archive/albums/Lake_Trip_2019/IMG_0001-small.jpg /home/anna/staging/files/inbox/IMG_0001.jpg
```

With `JSON_OUTPUT=1`: promote: StagingPromoteResult; discard: StagingDiscardResult; accept: StagingAcceptResult; undo: StagingUndoResult; journal: StagingJournalPage; move: StagingMoveResult; split, regroup, merge, delete, rename, pin, reject: StagingEditResult; match: StagingMatchResult; organize: StagingOrganizeReport, with --queue StagingQueueReport; init: StagingInitAnswer; status: StagingStatus, with --list StagingList; check: StagingCheckAnswer; detect: StagingDetectAnswer; category: StagingCategoryAnswer; duplicates: DuplicatePage; duplicates --counts: DuplicateCounts; duplicates --by folder: DuplicateFolders; dedupe: DuplicateResolveResult; resent: StagingResentAnswer; separate: DuplicateSeparateResult; replace: StagingReplaceResult; duplicates --refresh: DuplicateRefreshResult; duplicates --repair: DuplicateRepairResult.

### `staging-hold`

Decide a file's duplicate finding before the media module reads it: a staged exact copy of a file its owner can read is held unread (deferred) unless forced, another staged file's finding is recorded, and one left on a file no longer staged is taken off.

<small>changes things</small>

```text
staging-hold [-f] <file>
```

| Argument | What it is                             |
| -------- | -------------------------------------- |
| `<file>` | VFS path to the file about to be read. |

| Option | What it does                                                 |
| ------ | ------------------------------------------------------------ |
| `-f`   | The reading is forced: record the finding, and hold nothing. |

```bash
staging-hold /home/helen/staging/files/Inbox/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: whether the file is held, and the original it is a copy of.

### `staging-link-repair`

Take out of albums the links to hidden photos in staging that an earlier version left there when a suggested group became the album.

<small>administrators only · reads only</small>

```text
staging-link-repair [--apply] [--verbose]
```

| Option      | What it does                       |
| ----------- | ---------------------------------- |
| `--apply`   | remove them (default is a dry run) |
| `--verbose` | name each link.                    |

```bash
staging-link-repair
staging-link-repair --apply
```

With `JSON_OUTPUT=1`: how many links to hidden things it looked at, how many it removed, or would remove, and how many failed. The photos stay in staging, hidden as they are.

### `staging-owner-repair`

Give the files and folders in a staging area that are someone else's to the person whose staging area it is.

<small>administrators only · reads only</small>

```text
staging-owner-repair [--user=<string>] [--apply] [--verbose]
```

| Option            | What it does                                                  |
| ----------------- | ------------------------------------------------------------- |
| `--user=<string>` | only this person's staging area (default: every one there is) |
| `--apply`         | give them (default is a dry run)                              |
| `--verbose`       | name each file and folder.                                    |

```bash
staging-owner-repair --user ruby --verbose
staging-owner-repair --user ruby --apply
```

With `JSON_OUTPUT=1`: how many staging areas it looked at, how many files and folders it gave, or would give, to the owner of the area, how many it left as they have a name elsewhere too, and how many failed. What it gives is private to them.

### `subcluster-faces`

Re-cluster one person's faces with average linkage, to find two people fused into one.

<small>reads only</small>

```text
subcluster-faces [--threshold=<string>] [-k <string>] [--verbose] <person>
```

| Argument   | What it is                                               |
| ---------- | -------------------------------------------------------- |
| `<person>` | person path, or a bare id under /archive/people/unknown. |

| Option                 | What it does                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------ |
| `--threshold=<string>` | min average similarity to keep faces together (default: the largest gap in the dendrogram) |
| `-k <string>`          | cut into exactly this many groups instead of by threshold.                                 |
| `--verbose`            | list the photos in each group.                                                             |

```bash
subcluster-faces /archive/people/Anna_Exempel
```

With `JSON_OUTPUT=1`: the sub-clusters the person's faces fall into, which is how two people fused into one show up.

### `subcluster-voices`

Re-cluster one person's voices with average linkage, to find two people fused into one.

<small>reads only</small>

```text
subcluster-voices [--threshold=<string>] [-k <string>] [--verbose] <person>
```

| Argument   | What it is                                               |
| ---------- | -------------------------------------------------------- |
| `<person>` | person path, or a bare id under /archive/people/unknown. |

| Option                 | What it does                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `--threshold=<string>` | min average similarity to keep voices together (default: the largest gap in the dendrogram) |
| `-k <string>`          | cut into exactly this many groups instead of by threshold.                                  |
| `--verbose`            | list the recordings in each group.                                                          |

```bash
subcluster-voices /archive/people/Anna_Exempel
```

With `JSON_OUTPUT=1`: the sub-clusters the person's voices fall into, which is how two speakers fused into one show up.

### `subject-camera`

What `search --subject camera:<ref>` asks: the media a camera produced, as the attr equality the store answers.

<small>reads only</small>

```text
subject-camera [--of=<path>] <ref>...
```

| Argument   | What it is                       |
| ---------- | -------------------------------- |
| `<ref>...` | camera slug or path (repeatable) |

| Option        | What it does                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------- |
| `--of=<path>` | a JSON array of media ids: answer with the camera that took each, for `search --group-by camera`. |

```bash
JSON_OUTPUT=1 subject-camera Exempelkamera_X100
JSON_OUTPUT=1 subject-camera --of /tmp/ids.json
```

With `JSON_OUTPUT=1`: per ref, the path of the camera and its media as an attr match, or why the ref names no camera; with --of, the cameras that took them once each and per media id the ones it has.

### `subject-location`

What `search --subject location:<ref>` asks: the media linked to a location node.

<small>reads only</small>

```text
subject-location [--of=<path>] <ref>...
```

| Argument   | What it is                         |
| ---------- | ---------------------------------- |
| `<ref>...` | location slug or path (repeatable) |

| Option        | What it does                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `--of=<path>` | a JSON array of media ids: answer with the location each is linked to, for `search --group-by location`. |

```bash
JSON_OUTPUT=1 subject-location exempelstad-torget
JSON_OUTPUT=1 subject-location --of /tmp/ids.json
```

With `JSON_OUTPUT=1`: per ref, the path of the location and its media as node ids, truncated past 20000, or why the ref names no location; with --of, their locations once each and per media id the ones it has.

### `subject-person`

What `search --subject person:<ref>` asks: the media a person is in: tagged with a box (a face or a drawn region) or without one.

<small>reads only</small>

```text
subject-person [--of=<path>] <ref>...
```

| Argument   | What it is                       |
| ---------- | -------------------------------- |
| `<ref>...` | person slug or path (repeatable) |

| Option        | What it does                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `--of=<path>` | a JSON array of media ids: answer with the people in each, named or not, for `search --group-by person`. |

```bash
JSON_OUTPUT=1 subject-person Anna_Exempel
JSON_OUTPUT=1 subject-person --of /tmp/ids.json
```

With `JSON_OUTPUT=1`: per ref, the path of the person and its media as node ids, truncated past 20000, or why the ref names no person; with --of, the people in them once each and per media id the ones it has.

### `subjects-in`

Who and what the media in an album or folder have: the people in them, their locations, the cameras that took them and the photographers, counted.

<small>reads only</small>

```text
subjects-in <path>
```

| Argument | What it is           |
| -------- | -------------------- |
| `<path>` | the album or folder. |

```bash
subjects-in /archive/albums/Exempelalbum_2019
JSON_OUTPUT=1 subjects-in /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: how many media the container shows and how many carry a position; its people, locations, cameras and photographers, each with its path, name and how many of the media have it, the most first.

## T

### `takeout-album`

List the albums of the Google Photos exports in staging, and make library albums of them.

<small>reads only</small>

```text
takeout-album [--user=<string>] [--ignored] [--all] [--limit=<string>] [--cursor=<string>] [--name=<string>] [--description=<string>] [--access=<string>] [--off] [--dry-run] <subcommand> <albums>...
```

| Argument       | What it is                                                                                                                                                                                              |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<subcommand>` | list \| create \| add \| ignore.                                                                                                                                                                        |
| `<albums>...`  | list: the category or folder to look in, the whole staging area by default; create, ignore: the albums, each by its folder in staging; add: an album's folder, then the library album its photos go to. |

| Option                   | What it does                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------- |
| `--user=<string>`        | list: this user's staging area (defaults to the current user)                                            |
| `--ignored`              | list: the albums that were ignored, instead of those to decide on.                                       |
| `--all`                  | list: every album, those ignored and those in the library already among them.                            |
| `--limit=<string>`       | list: albums per page (default 25, max 200)                                                              |
| `--cursor=<string>`      | list: the page after the one whose answer's cursor this is.                                              |
| `--name=<string>`        | create: the title, instead of the one in Google Photos.                                                  |
| `--description=<string>` | create: the description, instead of the one in Google Photos.                                            |
| `--access=<string>`      | create: private, yours alone; unshared, yours alone until it is shared; default, as your new albums are. |
| `--off`                  | ignore: bring the albums back.                                                                           |
| `--dry-run`              | create, add: say what would be filed and linked, changing nothing.                                       |

```bash
takeout-album list /home/anna/staging/files/google-photos
takeout-album create '/home/anna/staging/files/google-photos/Takeout/Google Photos/Sommar i Exempelstad'
takeout-album add '/home/anna/staging/files/google-photos/Takeout/Google Photos/Sommar i Exempelstad' /archive/albums/Sommar_2019
takeout-album ignore '/home/anna/staging/files/google-photos/Takeout/Google Photos/Sommar i Exempelstad'
```

With `JSON_OUTPUT=1`: for `list`, each album with where its photos are now, the first of them, the library album that holds most of them and what was decided on it, and the cursor of the next page (TakeoutAlbumPage); for `create` and `add`, per album the library album, how many photos were filed, linked, there already or not to be found, and the staging journal entry that undoes it (TakeoutAlbumFileAnswer); for `ignore`, the albums (TakeoutAlbumIgnoreAnswer).

### `takeout-album-repair`

List which photos each album of a staged Google Photos export holds, for exports staged by a version that noted only its title.

<small>administrators only · reads only</small>

```text
takeout-album-repair [--apply]
```

| Option    | What it does                                |
| --------- | ------------------------------------------- |
| `--apply` | write what was found (default is a dry run) |

```bash
takeout-album-repair
takeout-album-repair --apply
```

With `JSON_OUTPUT=1`: how many albums it checked, how many got photos they did not list, or would, how many photos those are, how many albums are in the library already, and how many could not be repaired.

### `timeline`

Chronological feed of albums, life events, birthdays and tracks, newest first.

<small>reads only</small>

```text
timeline [--limit=<number>] [--kind=<string>] [--at=<string>] [--year=<string>] [--cursor=<string>] [--dir=<string>] [--birthdays=<string>] [--anniversaries=<string>] [-q <string>] [--person=<string>] [--location=<string>] [--tag=<string>] [--no-cover] [--today=<string>]
```

| Option                     | What it does                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------- |
| `--limit=<number>`         | entries per page (default 40, max 200)                                                               |
| `--kind=<string>`          | restrict to these kinds: album, auto-album, anniversary, birth, death, birthday, event, move, track. |
| `--at=<string>`            | start the feed at this date instead of now (YYYY[-MM[-DD]], the whole period included)               |
| `--year=<string>`          | only this year (YYYY): albums holding media taken in it, tracks and everything else dated in it.     |
| `--cursor=<string>`        | resume token from a previous page.                                                                   |
| `--dir=<string>`           | which way to page from the cursor: desc, asc (default desc, back in time)                            |
| `--birthdays=<string>`     | which recurring birthdays to show: all, milestone, none (default milestone)                          |
| `--anniversaries=<string>` | which wedding anniversaries to show: all, milestone, none (default milestone)                        |
| `-q <string>`              | only entries whose title or description contains this text.                                          |
| `--person=<string>`        | only entries about, or holding media of, this person (slug or path)                                  |
| `--location=<string>`      | only entries at, or holding media from, this location (slug or path)                                 |
| `--tag=<string>`           | only albums holding media with this label.                                                           |
| `--no-cover`               | skip cover lookups.                                                                                  |
| `--today=<string>`         | override the current date (testing)                                                                  |

### `timeline-facets`

Per-day, per-month and per-year counts for the timeline scrubber.

<small>reads only</small>

```text
timeline-facets [--kind=<string>] [--birthdays=<string>] [--anniversaries=<string>] [--today=<string>] [-q <string>] [--person=<string>] [--location=<string>] [--tag=<string>]
```

| Option                     | What it does                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------- |
| `--kind=<string>`          | restrict to these kinds: album, auto-album, anniversary, birth, death, birthday, event, move, track. |
| `--birthdays=<string>`     | which recurring birthdays to count: all, milestone, none (default milestone)                         |
| `--anniversaries=<string>` | which wedding anniversaries to count: all, milestone, none (default milestone)                       |
| `--today=<string>`         | override the current date (testing)                                                                  |
| `-q <string>`              | size the rail for a text-filtered feed.                                                              |
| `--person=<string>`        | size the rail for one person (slug or path)                                                          |
| `--location=<string>`      | size the rail for one location (slug or path)                                                        |
| `--tag=<string>`           | size the rail for one label.                                                                         |

### `track-append`

Append coordinate points to a track.

<small>changes things</small>

```text
track-append [--lat=<string>] [--lng=<string>] [--ts=<string>] [--alt=<string>] [--speed=<string>] [--course=<string>] [--json=<string>] <track> <lat> <lng>
```

| Argument  | What it is                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------ |
| `<track>` | the track that takes the points: the track's path, or a device or a camera linked to one, by its path or its name. |
| `<lat>`   | latitude (positional; use --lat= if negative)                                                                      |
| `<lng>`   | longitude (positional; use --lng= if negative)                                                                     |

| Option              | What it does                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `--lat=<string>`    | latitude, as --lat=\<n> — required form for a negative coordinate.   |
| `--lng=<string>`    | longitude, as --lng=\<n> — required form for a negative coordinate.  |
| `--ts=<string>`     | ISO timestamp of the fix (default: now)                              |
| `--alt=<string>`    | altitude in meters.                                                  |
| `--speed=<string>`  | speed in m/s.                                                        |
| `--course=<string>` | course over ground in degrees.                                       |
| `--json=<string>`   | JSON point or array of points (batch mode); - reads them from stdin. |

### `track-home`

List or change a track's home bases, where arriving ends a trip.

<small>reads only</small>

```text
track-home [--add=<string>] [--remove=<string>] <track>
```

| Argument  | What it is                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `<track>` | the track's path, or a device or a camera linked to one, by its path or its name. |

| Option              | What it does                                                             |
| ------------------- | ------------------------------------------------------------------------ |
| `--add=<string>`    | make a location a home base, by its path or its slug (repeatable)        |
| `--remove=<string>` | take a location off the home bases, by its path or its slug (repeatable) |

```bash
track-home sailboat
track-home sailboat --add exempelhamnen
track-home /dev/sailboat/position --remove /archive/locations/Exempelhamnen
```

With `JSON_OUTPUT=1`: without a change: the home bases, each with its location, name, source (track, or owner with the span) and point when it has one.

### `track-import`

Import GPX track points into a track, keeping a copy of the file in the track's routes/.

<small>changes things</small>

```text
track-import <track> <gpx>
```

| Argument  | What it is                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------ |
| `<track>` | the track that takes the points: the track's path, or a device or a camera linked to one, by its path or its name. |
| `<gpx>`   | VFS path to uploaded GPX file.                                                                                     |

### `track-list`

List the devices' tracks, with their name, device, kind, point count, span and extent.

<small>reads only</small>

```text
track-list <within>
```

| Argument   | What it is                               |
| ---------- | ---------------------------------------- |
| `<within>` | where to look for tracks (default: /dev) |

```bash
track-list
track-list /dev/sailboat
```

With `JSON_OUTPUT=1`: one row per track.

### `track-mark`

Reject or accept the fixes of a time range of a track by hand, overruling its rules, or clear that.

<small>changes things</small>

```text
track-mark [--from=<string>] [--to=<string>] [--near=<string>] [--within=<string>] [--marked=<string>] [--reject] [--accept] [--clear] <track>
```

| Argument  | What it is                                                                                           |
| --------- | ---------------------------------------------------------------------------------------------------- |
| `<track>` | the track to mark: the track's path, or a device or a camera linked to one, by its path or its name. |

| Option              | What it does                                                               |
| ------------------- | -------------------------------------------------------------------------- |
| `--from=<string>`   | only fixes at or after this ISO timestamp.                                 |
| `--to=<string>`     | only fixes before this ISO timestamp.                                      |
| `--near=<string>`   | only fixes near this point, lat,lng (--near=-33.9,18.4 for a negative one) |
| `--within=<string>` | how near --near, in metres (default 40)                                    |
| `--marked=<string>` | only fixes a person gave this verdict: reject or accept.                   |
| `--reject`          | leave the fixes out, whatever the rules say.                               |
| `--accept`          | keep the fixes, whatever the rules say.                                    |
| `--clear`           | hand the fixes back to the rules.                                          |

```bash
track-mark sailboat --from=2025-07-01T00:00:00Z --to=2025-07-02T00:00:00Z --near=57.70,11.97 --reject
track-mark sailboat --from=2025-07-01T00:00:00Z --to=2025-07-02T00:00:00Z --marked=reject --clear
```

### `track-move`

Move the fixes of a time range from one track to another, for a trip recorded into the wrong track.

<small>changes things</small>

```text
track-move [--from=<string>] [--to=<string>] <track> <to-track>
```

| Argument     | What it is                                                                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| `<track>`    | the track the fixes are on: the track's path, or a device or a camera linked to one, by its path or its name. |
| `<to-track>` | the track to move them to: the track's path, or a device or a camera linked to one, by its path or its name.  |

| Option            | What it does                               |
| ----------------- | ------------------------------------------ |
| `--from=<string>` | only fixes at or after this ISO timestamp. |
| `--to=<string>`   | only fixes before this ISO timestamp.      |

```bash
track-move anna-phone sailboat --from=2025-07-01T06:00:00Z --to=2025-07-03T18:00:00Z
```

### `track-places`

Put each of a track's stays at a location, naming the ones it makes after the harbour, island, bay or town there.

<small>changes things</small>

```text
track-places [--rename] [--dry-run] <track>
```

| Argument  | What it is                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `<track>` | the track's path, or a device or a camera linked to one, by its path or its name. |

| Option      | What it does                                                                                          |
| ----------- | ----------------------------------------------------------------------------------------------------- |
| `--rename`  | ask Overpass and Nominatim again for the names of the stays' locations, except names changed by hand. |
| `--dry-run` | look the places up and show them without making locations or writing .trips.                          |

```bash
track-places sailboat
track-places /dev/sailboat/position --dry-run
```

### `track-read`

Read a track as drawable segments ({segments, points, truncated})

<small>reads only</small>

```text
track-read [--from=<string>] [--to=<string>] [--bbox=<string>] [--margin=<string>] [--tolerance=<string>] [--limit=<string>] [--still] [--max-speed=<string>] [--rejected] [--only-rejected] <track>
```

| Argument  | What it is                                                                                           |
| --------- | ---------------------------------------------------------------------------------------------------- |
| `<track>` | the track to read: the track's path, or a device or a camera linked to one, by its path or its name. |

| Option                 | What it does                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------ |
| `--from=<string>`      | only fixes at or after this ISO timestamp.                                           |
| `--to=<string>`        | only fixes before this ISO timestamp.                                                |
| `--bbox=<string>`      | only points near north,south,east,west.                                              |
| `--margin=<string>`    | how far outside --bbox to read, as a fraction of it (default 0.25)                   |
| `--tolerance=<string>` | simplification tolerance in degrees (level of detail)                                |
| `--limit=<string>`     | max points to return.                                                                |
| `--still`              | drop GPS spikes and draw each stay as two points, by the track's kind.               |
| `--max-speed=<string>` | with --still, a jump faster than this (m/s) is a spike (default by the track's kind) |
| `--rejected`           | read the fixes the track's rules or a person rejected too, each marked 'rejected'.   |
| `--only-rejected`      | read the rejected fixes alone, each run of them a segment.                           |

### `track-stage`

Import a staged GPX file into the device it names, and move the file to its track's routes/; mark it pending, where it is, when no single device matches.

<small>changes things</small>

```text
track-stage [--track=<path>] [--name=<string>] <gpx>
```

| Argument | What it is                |
| -------- | ------------------------- |
| `<gpx>`  | VFS path to the GPX file. |

| Option            | What it does                                                                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--track=<path>`  | the track it belongs to, instead of the one of the device it names: the track's path, or a device or a camera linked to one, by its path or its name. |
| `--name=<string>` | the name to keep the file under in the track's routes/, instead of its own.                                                                           |

```bash
track-stage /home/anna/staging/files/inbox/upload-2026-10-16/hike.gpx
track-stage /home/anna/staging/files/inbox/upload-2026-10-16/hike.gpx --track hiking-gps
```

With `JSON_OUTPUT=1`: imported, with the track, the number of new fixes and where the file is kept; or pending, with why.

### `track-trips`

Derive a track's trips and stays, into \<track>/.trips.

<small>changes things</small>

```text
track-trips [--full] [--dry-run] <track>
```

| Argument  | What it is                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `<track>` | the track's path, or a device or a camera linked to one, by its path or its name. |

| Option      | What it does                                                     |
| ----------- | ---------------------------------------------------------------- |
| `--full`    | read the whole track, not only from where its trips are settled. |
| `--dry-run` | derive and show them without writing .trips.                     |

```bash
track-trips sailboat
track-trips /dev/sailboat/position --full --dry-run
```

### `track-update`

Change how a track travels: its kind, the timezone its trips are cut in, its description.

<small>changes things</small>

```text
track-update [--kind=<string>] [--timezone=<string>] [--description=<string>] [--clear=<string>] <track>
```

| Argument  | What it is                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `<track>` | the track's path, or a device or a camera linked to one, by its path or its name. |

| Option                   | What it does                                                                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `--kind=<string>`        | how it travels, which sets how it is read and the units it is shown in: boat, car, bike, foot. |
| `--timezone=<string>`    | IANA timezone its trips are cut into days in, e.g. Europe/Stockholm.                           |
| `--description=<string>` | free-text note.                                                                                |
| `--clear=<string>`       | remove a field: kind, timezone or description (repeatable)                                     |

```bash
track-update sailboat --kind boat --timezone Europe/Stockholm
track-update /dev/sailboat/position --clear timezone
```

### `track-weather`

Give a track's trips and their days the weather along it: wind, temperature and cloud cover.

<small>changes things</small>

```text
track-weather [--full] [--dry-run] <track>
```

| Argument  | What it is                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `<track>` | the track's path, or a device or a camera linked to one, by its path or its name. |

| Option      | What it does                                                                            |
| ----------- | --------------------------------------------------------------------------------------- |
| `--full`    | sample every trip again, not only those without weather or with a day in the last week. |
| `--dry-run` | look the weather up and count it without writing .trips.                                |

```bash
track-weather sailboat
track-weather /dev/sailboat/position --full
```

With `JSON_OUTPUT=1`: TrackWeather: how many days and hours it sampled, how many it left for the next run and why, and how many requests it sent.

### `trip-album`

Make a trip of a track an album, a new one or one that is there, or take it from its album.

<small>changes things</small>

```text
trip-album [--new] [--name=<string>] [--description=<string>] [--access=<string>] [--album=<path>] [--detach] <track> <trip>
```

| Argument  | What it is                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `<track>` | the track's path, or a device or a camera linked to one, by its path or its name. |
| `<trip>`  | the trip: its id from trip-list, or its first day.                                |

| Option                   | What it does                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `--new`                  | make a new album of the trip.                                                      |
| `--name=<string>`        | the new album's name; by default where the trip got farthest, or the track's name. |
| `--description=<string>` | the new album's description.                                                       |
| `--access=<string>`      | who has access to the new album, as in `album create --access`.                    |
| `--album=<path>`         | make this album the album of the trip.                                             |
| `--detach`               | take the trip off its album.                                                       |

```bash
trip-album sailboat 2025-06-10 --new
trip-album sailboat 2025-06-10 --album=/archive/albums/Exempelalbum_2019
trip-album sailboat 2025-06-10 --detach
```

With `JSON_OUTPUT=1`: the album the trip was made, or the one it was taken from.

### `trip-edit`

Join a track's trip to the one before it, or part the track on a day, and derive its trips again.

<small>changes things</small>

```text
trip-edit [--merge] [--split] <track> <trip>
```

| Argument  | What it is                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `<track>` | the track's path, or a device or a camera linked to one, by its path or its name. |
| `<trip>`  | the trip (its id, or its first day) to join, or the day to part on.               |

| Option    | What it does                                                 |
| --------- | ------------------------------------------------------------ |
| `--merge` | join the trip to the one before it.                          |
| `--split` | part a trip joined on this day again, or start a trip on it. |

```bash
trip-edit sailboat 2025-06-10 --merge
trip-edit sailboat 2025-06-10 --split
```

### `trip-list`

A track's trips and stays, as track-trips last derived them.

<small>reads only</small>

```text
trip-list <track>
```

| Argument  | What it is                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `<track>` | the track's path, or a device or a camera linked to one, by its path or its name. |

```bash
trip-list sailboat
```

## U

### `user-set-person`

Link an account to the person in the archive it is, or take the link away.

<small>changes things</small>

```text
user-set-person [--none] <user> [<person>]
```

| Argument     | What it is                                         |
| ------------ | -------------------------------------------------- |
| `<user>`     | username of the account.                           |
| `[<person>]` | VFS path to the person node; left out with --none. |

| Option   | What it does                                      |
| -------- | ------------------------------------------------- |
| `--none` | take the account's link away; the person is kept. |

```bash
user set-person helen /archive/people/Helen_Okafor
user set-person helen --none
```

With `JSON_OUTPUT=1`: nothing; the account's `person` softlink is written, replaced or removed. --json: {user, person?, previous?}.

## V

### `video-faces-repair`

Find the interlaced videos, such as digitised tapes, whose faces were detected by a media service that may have seen only one picture of them, and have those detected again.

<small>reads only</small>

```text
video-faces-repair [--apply] [-v] [<path>]
```

| Argument   | What it is                      |
| ---------- | ------------------------------- |
| `[<path>]` | The tree to look in (default /) |

| Option    | What it does                                                      |
| --------- | ----------------------------------------------------------------- |
| `--apply` | Have the faces detected again (default is to say how many videos) |
| `-v`      | Name each video whose faces are detected again.                   |

```bash
video-faces-repair
video-faces-repair --apply
video-faces-repair -v /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: how many interlaced videos have had their faces detected, how many of those it had detected again, and how many videos nothing has read for being interlaced.

### `voiceprint-file`

Find the voices of an audio or video recording: who speaks when, with one voiceprint per voice.

<small>changes things</small>

```text
voiceprint-file [-v] [-f] [--no-video] <input>
```

| Argument  | What it is                          |
| --------- | ----------------------------------- |
| `<input>` | VFS path to an audio or video file. |

| Option       | What it does                                   |
| ------------ | ---------------------------------------------- |
| `-v`         | Verbose output.                                |
| `-f`         | Force re-voiceprinting even if speakers exist. |
| `--no-video` | Skip the faces seen speaking; voices only.     |

```bash
voiceprint-file /archive/albums/Exempelalbum_2019/files/MVI_0042.MOV
```

With `JSON_OUTPUT=1`: nothing; one speaker node per voice is written under the file.

## W

### `weather`

The weather at a place and time, or every hour of a span with --to: temperature, wind and cloud cover from the nearest SMHI station, or from Open-Meteo.

<small>reads only</small>

```text
weather [--lat=<string>] [--lng=<string>] [--place=<string>] [--from=<string>] [--days=<string>] [--to=<string>] <lat> <lng> <time>
```

| Argument | What it is                                     |
| -------- | ---------------------------------------------- |
| `<lat>`  | latitude (positional; use --lat= if negative)  |
| `<lng>`  | longitude (positional; use --lng= if negative) |
| `<time>` | when, ISO 8601; UTC unless it gives an offset. |

| Option             | What it does                                                                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `--lat=<string>`   | latitude, as --lat=\<n>, the form a negative one needs.                                                               |
| `--lng=<string>`   | longitude, as --lng=\<n>, the form a negative one needs.                                                              |
| `--place=<string>` | the place by name instead of coordinates, as --place=Göteborg: the first hit of a Nominatim search.                   |
| `--from=<string>`  | \<time> as a flag: the first hour of a span with --to.                                                                |
| `--days=<string>`  | every hour of the last \<n> days, up to now, instead of \<time> and --to.                                             |
| `--to=<string>`    | every hour from \<time> to this one, at most 744: a line each, \<hour> TAB {"temperature":…}, as cat -t prints a log. |

```bash
weather 59.33 18.07 2024-07-14T15:00
weather 57.71 11.97 2024-07-08T00:00 --to=2024-07-14T23:00
weather --place=Göteborg --days=7
weather --lat=48.85 --lng=-3.01 2023-08-02T09:30+02:00
```

With `JSON_OUTPUT=1`: WeatherReading: each parameter with its value, the hour it holds for and where it came from; one neither source has is left out. With --to, a WeatherReading an hour.

### `weather-forecast`

The weather at a place now and in the hours and days ahead, from Open-Meteo.

<small>reads only</small>

```text
weather-forecast [--lat=<string>] [--lng=<string>] [--place=<string>] [--days=<string>] [--hours=<string>] <lat> <lng>
```

| Argument | What it is                                     |
| -------- | ---------------------------------------------- |
| `<lat>`  | latitude (positional; use --lat= if negative)  |
| `<lng>`  | longitude (positional; use --lng= if negative) |

| Option             | What it does                                                                                        |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| `--lat=<string>`   | latitude, as --lat=\<n>, the form a negative one needs.                                             |
| `--lng=<string>`   | longitude, as --lng=\<n>, the form a negative one needs.                                            |
| `--place=<string>` | the place by name instead of coordinates, as --place=Göteborg: the first hit of a Nominatim search. |
| `--days=<string>`  | the days ahead from today, 1 to 16 (default 7)                                                      |
| `--hours=<string>` | the hours ahead from the one under way (default 24)                                                 |

```bash
weather-forecast 57.71 11.97
weather-forecast --place=Göteborg --days=3 --hours=12
weather-forecast --lat=48.85 --lng=-3.01
```

With `JSON_OUTPUT=1`: WeatherForecast: the weather now, an entry per hour ahead and per day ahead, each with its WMO weather code, temperature, rain and snow, and wind.

### `weather-photo`

Look up the weather a photo was taken in, at its point and capture time, and write it on its position node.

<small>changes things</small>

```text
weather-photo [-f] <position>
```

| Argument     | What it is                                     |
| ------------ | ---------------------------------------------- |
| `<position>` | the position node of a file, \<file>/position. |

| Option | What it does                                                                |
| ------ | --------------------------------------------------------------------------- |
| `-f`   | Look it up again even when the weather held is for the same point and time. |

```bash
weather-photo /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg/position
```

With `JSON_OUTPUT=1`: WeatherPhotoResult: the weather written, or why none was.

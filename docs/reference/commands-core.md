<!-- Written by tools/reference.ts from `docs commands` on a running EiN: make reference, never by hand. -->

# Core commands

The commands every EiN has, whatever modules it runs. 263 of them, by name. Every command also says this with `--help`; [Commands](commands.md) explains how to read an entry.

[abspath](#abspath) · [access](#access) · [access-info](#access-info) · [access-log](#access-log) · [access-log-purge](#access-log-purge) · [access-set](#access-set) · [acl](#acl) · [admin](#admin) · [app-password](#app-password) · [app-sign-in](#app-sign-in) · [attrs](#attrs) · [audit](#audit) · [awk](#awk) · [base64](#base64) · [basename](#basename) · [bash](#bash) · [cat](#cat) · [chmod](#chmod) · [chown](#chown) · [clear](#clear) · [comment](#comment) · [comments-repair](#comments-repair) · [completion](#completion) · [completion-arg](#completion-arg) · [completion-commands](#completion-commands) · [completion-entity](#completion-entity) · [completion-group](#completion-group) · [completion-path](#completion-path) · [completion-subcommand](#completion-subcommand) · [completion-user](#completion-user) · [config](#config) · [config-get](#config-get) · [config-list](#config-list) · [config-publish](#config-publish) · [config-set](#config-set) · [config-unset](#config-unset) · [cp](#cp) · [curl](#curl) · [cut](#cut) · [date](#date) · [detach](#detach) · [device-app](#device-app) · [device-config](#device-config) · [device-create](#device-create) · [device-forget](#device-forget) · [device-history](#device-history) · [device-key](#device-key) · [device-label](#device-label) · [device-show](#device-show) · [devices](#devices) · [df](#df) · [dirname](#dirname) · [dmesg](#dmesg) · [docs](#docs) · [docs-commands](#docs-commands) · [docs-env](#docs-env) · [docs-find](#docs-find) · [docs-node-types](#docs-node-types) · [du](#du) · [edit](#edit) · [env](#env) · [events](#events) · [facets](#facets) · [file-stat](#file-stat) · [file-sync](#file-sync) · [find](#find) · [find-containing](#find-containing) · [find-nearby](#find-nearby) · [find-similar](#find-similar) · [fold](#fold) · [gauges](#gauges) · [grep](#grep) · [group](#group) · [group-add-member](#group-add-member) · [group-create](#group-create) · [group-delete](#group-delete) · [group-exists](#group-exists) · [group-home](#group-home) · [group-info](#group-info) · [group-is-member](#group-is-member) · [group-list](#group-list) · [group-members](#group-members) · [group-remove-member](#group-remove-member) · [group-rename](#group-rename) · [group-resolve](#group-resolve) · [group-set-role](#group-set-role) · [group-update](#group-update) · [gunzip](#gunzip) · [gzip](#gzip) · [head](#head) · [health](#health) · [hidden](#hidden) · [hidden-repair](#hidden-repair) · [host-metrics](#host-metrics) · [http-server](#http-server) · [info](#info) · [jq](#jq) · [label](#label) · [labels](#labels) · [ln](#ln) · [log-append](#log-append) · [log-read](#log-read) · [login](#login) · [logout](#logout) · [ls](#ls) · [members](#members) · [metrics-sampler](#metrics-sampler) · [mime](#mime) · [mkbuf](#mkbuf) · [mkdir](#mkdir) · [mkfile](#mkfile) · [mklog](#mklog) · [mknode](#mknode) · [mkpool](#mkpool) · [mkqueue](#mkqueue) · [mkrouter](#mkrouter) · [mod](#mod) · [mod-cache](#mod-cache) · [mod-changelog](#mod-changelog) · [mod-groups](#mod-groups) · [mod-info](#mod-info) · [mod-install](#mod-install) · [mod-list](#mod-list) · [mod-outdated](#mod-outdated) · [mod-remove](#mod-remove) · [mod-search](#mod-search) · [mod-setup](#mod-setup) · [mod-status](#mod-status) · [mount](#mount) · [mv](#mv) · [news](#news) · [nohup](#nohup) · [onthisday](#onthisday) · [parse-search](#parse-search) · [path-follower](#path-follower) · [path-moved](#path-moved) · [pipeline](#pipeline) · [pipeline-cancel](#pipeline-cancel) · [pipeline-define](#pipeline-define) · [pipeline-engine](#pipeline-engine) · [pipeline-heal](#pipeline-heal) · [pipeline-instances](#pipeline-instances) · [pipeline-list](#pipeline-list) · [pipeline-overview](#pipeline-overview) · [pipeline-prune](#pipeline-prune) · [pipeline-remove](#pipeline-remove) · [pipeline-repair](#pipeline-repair) · [pipeline-rerun](#pipeline-rerun) · [pipeline-restart](#pipeline-restart) · [pipeline-start](#pipeline-start) · [pipeline-status](#pipeline-status) · [pipeline-step-restart](#pipeline-step-restart) · [pipeline-undefine](#pipeline-undefine) · [pipeline-worker](#pipeline-worker) · [pool](#pool) · [pool-add](#pool-add) · [pool-cancel](#pool-cancel) · [pool-claim](#pool-claim) · [pool-list](#pool-list) · [pool-purge](#pool-purge) · [pool-retry](#pool-retry) · [pool-stat](#pool-stat) · [pool-wake](#pool-wake) · [position-get](#position-get) · [position-set](#position-set) · [props](#props) · [ps](#ps) · [queue-dead](#queue-dead) · [queue-peek](#queue-peek) · [reach-check](#reach-check) · [relate](#relate) · [relations-guard](#relations-guard) · [renditions](#renditions) · [repairs](#repairs) · [resolve-id](#resolve-id) · [restore-check](#restore-check) · [rev](#rev) · [rm](#rm) · [rmdir](#rmdir) · [runas](#runas) · [scp](#scp) · [search](#search) · [search-device](#search-device) · [sed](#sed) · [seq](#seq) · [service](#service) · [service-add](#service-add) · [service-disable](#service-disable) · [service-enable](#service-enable) · [service-list](#service-list) · [service-remove](#service-remove) · [service-restart](#service-restart) · [service-start](#service-start) · [service-start-all](#service-start-all) · [service-status](#service-status) · [service-stop](#service-stop) · [service-stop-all](#service-stop-all) · [session-reap](#session-reap) · [sftp-ls](#sftp-ls) · [sh](#sh) · [share-link](#share-link) · [show-as](#show-as) · [sleep](#sleep) · [sort](#sort) · [ssh](#ssh) · [ssh-copy-id](#ssh-copy-id) · [ssh-keygen](#ssh-keygen) · [ssh-keyscan](#ssh-keyscan) · [ssh-server](#ssh-server) · [star](#star) · [stat](#stat) · [stats-overview](#stats-overview) · [stream-file](#stream-file) · [stream-page](#stream-page) · [supervisor](#supervisor) · [supervisor-install](#supervisor-install) · [supervisor-remove](#supervisor-remove) · [supervisor-status](#supervisor-status) · [supervisor-update](#supervisor-update) · [system-info](#system-info) · [tail](#tail) · [tar](#tar) · [tier-move](#tier-move) · [tier-rename](#tier-rename) · [tier-repair](#tier-repair) · [top](#top) · [tr](#tr) · [trash](#trash) · [truncate](#truncate) · [ui-build](#ui-build) · [ui-icons](#ui-icons) · [ui-nav](#ui-nav) · [ui-notice](#ui-notice) · [uniq](#uniq) · [unmount](#unmount) · [unrelate](#unrelate) · [unzip](#unzip) · [user](#user) · [user-create](#user-create) · [user-delete](#user-delete) · [user-disable](#user-disable) · [user-elevate](#user-elevate) · [user-enable](#user-enable) · [user-exists](#user-exists) · [user-groups](#user-groups) · [user-id](#user-id) · [user-info](#user-info) · [user-invite](#user-invite) · [user-invite-accept](#user-invite-accept) · [user-list](#user-list) · [user-passwd](#user-passwd) · [user-rename](#user-rename) · [user-resolve](#user-resolve) · [user-set-primary-group](#user-set-primary-group) · [user-update](#user-update) · [user-whoami](#user-whoami) · [uuid](#uuid) · [volatile-check](#volatile-check) · [wc](#wc) · [who](#who) · [words-repair](#words-repair) · [www](#www) · [xargs](#xargs)

## A

### `abspath`

Ensure path is abspath.

<small>reads only</small>

```text
abspath <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | the path to make absolute. |

### `access`

Show and set who has access to a node, and read the access log.

```text
access <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `access-info`

Show who has access to a node, and through what.

<small>reads only</small>

```text
access-info [--new=<string>] [--inherit] [-L] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

| Option | What it does |
| --- | --- |
| `--new=<string>` | the access something new of this type would have if you made it in the folder. |
| `--inherit` | with --new: start from what the folder gives what is made in it, rather than yours alone. |
| `-L` | do not follow symbolic links. |

### `access-log`

Show who signed in or out, opened a share link or downloaded what, from where, and when (administrators only)

<small>administrators only · reads only</small>

```text
access-log [--user=<string>] [--event=<string>] [--sid=<string>] [--from=<string>] [--link=<string>] [--record=<string>] [--since=<string>] [--until=<string>] [--after=<string>] [-n <string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | only downloads and share links of this path or below it. |

| Option | What it does |
| --- | --- |
| `--user=<string>` | only events of this user (name or uid) |
| `--event=<string>` | only this event (repeatable): sign-in, sign-in-failed, sign-out, elevate, elevate-failed, hidden-on, hidden-on-failed, show-as, show-as-stop, show-as-stop-failed, link-open, download, download-archive. |
| `--sid=<string>` | only events of this session or SSH connection, as `audit -v` shows it. |
| `--from=<string>` | only events from this client address. |
| `--link=<string>` | only events through this share link (its id) |
| `--record=<string>` | only the record with this id. |
| `--since=<string>` | from this time on (ISO date/time or epoch ms) |
| `--until=<string>` | before this time (ISO date/time or epoch ms) |
| `--after=<string>` | only the records after this record id, oldest first: pass the last id read to follow the log. |
| `-n <string>` | at most this many records, the latest, or with --after the first (default: 100) |

```bash
access-log --event sign-in-failed --since 2026-11-01
access-log /archive --event download --event download-archive
access-log --user anna -n 20
```

### `access-log-purge`

Remove access-log records older than a given age, so the access log does not grow without bound (administrators only)

<small>administrators only · changes things</small>

```text
access-log-purge [--older-than=<string>]
```

| Option | What it does |
| --- | --- |
| `--older-than=<string>` | remove the records written longer ago than this, e.g. 90d. |

```bash
access-log-purge --older-than 90d
```

### `access-set`

Set who has access to nodes and everything below them.

<small>changes things</small>

```text
access-set [--mode=<string>] [--owner=<string>] [--group=<string>] [--default-owner] [--reference=<path>] [-m <string>] [-x <string>] [-b] [--drop-links] [--pin] [--unpin] [--pinned-below] [--hide] [--unhide] [--no-recursive] [--strict] [-L] <path>...
```

| Argument | What it is |
| --- | --- |
| `<path>...` | paths to nodes. |

| Option | What it does |
| --- | --- |
| `--mode=<string>` | mode to set, octal or symbolic (e.g. 0750 or g+rx) |
| `--owner=<string>` | user to own the node, by name or uid (administrator only) |
| `--group=<string>` | group for the node, by name or gid (one the caller is in, unless administrator) |
| `--default-owner` | give the node the configured default owner and group (CFG_DEFAULT_ACCESS_OWNER, CFG_DEFAULT_ACCESS_GROUP) |
| `--reference=<path>` | give the node the access this one has: its group, mode and acl (the owner stays) |
| `-m <string>` | add or modify an entry (u:\<user>:\<perms> or g:\<group>:\<perms>) |
| `-x <string>` | remove an entry (u:\<user> or g:\<group>) |
| `-b` | remove the user and group entries before applying -m (share links stay) |
| `--drop-links` | remove the share links' entries too, so no link opens the nodes. |
| `--pin` | hold this node against access changes made further up. |
| `--unpin` | let access changes from further up reach this node again. |
| `--pinned-below` | change the nodes below each path that hold their own access (--pin), not the path itself; hidden nodes are left alone. |
| `--hide` | hide the nodes: only a sign-in showing hidden things (hidden on) sees them, whatever else grants them. |
| `--unhide` | show hidden nodes again, what was added to a hidden folder too, and say how many files that is (needs hidden on, as a hidden node is out of reach otherwise) |
| `--no-recursive` | change only this node, not what is below it. |
| `--strict` | exit non-zero when any node below could not be changed. |
| `-L` | do not follow symbolic links. |

### `acl`

Display or modify a node access control list.

<small>reads only</small>

```text
acl [-m <string>] [-x <string>] [-b] [-r] [-L] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

| Option | What it does |
| --- | --- |
| `-m <string>` | add or modify an entry (u:\<user>:\<perms> or g:\<group>:\<perms>) |
| `-x <string>` | remove an entry (u:\<user> or g:\<group>) |
| `-b` | remove the user and group entries (share links stay: share-link removes them) |
| `-r` | apply to the whole subtree, skipping nodes that hold their own access. |
| `-L` | do not follow symbolic links. |

### `admin`

Become the administrator in this terminal, for a member of the sudo group (user-elevate)

<small>changes things</small>

```text
admin
```

```bash
admin
admin --off
```

With `JSON_OUTPUT=1`: nothing; this terminal acts as the administrator until admin --off or signing out.

### `app-password`

The app passwords an account has: each signs one app or phone in over WebDAV or as Nextcloud's apps do, never to the Web UI or a shell, so none needs the account's own; made (--new), listed, or taken back (--remove)

<small>reads only</small>

```text
app-password [--user=<user>] [--new=<string>] [--remove=<string>]
```

| Option | What it does |
| --- | --- |
| `--user=<user>` | another account, for an administrator. |
| `--new=<string>` | make one for the app or phone called this; the password is shown this once. |
| `--remove=<string>` | take the one with this id back, which signs the app out. |

```bash
app-password
app-password --new 'FolderSync'
app-password --remove 01KD3Z8Q4T7M2V5X9B1C6F0GHJ
```

With `JSON_OUTPUT=1`: AppPassword[].

### `app-sign-in`

The app that waits at /connect/\<token> to act as you, which is how Nextcloud's apps sign in: which it is and where it asked from; let in (--allow) or refused (--refuse)

<small>reads only</small>

```text
app-sign-in [--allow=<string>] [--refuse] <token>
```

| Argument | What it is |
| --- | --- |
| `<token>` | the token after /connect/ in the address the app opened. |

| Option | What it does |
| --- | --- |
| `--allow=<string>` | let the app act as you, called this among your app passwords; a phone gets a folder of its own for its photos. |
| `--refuse` | do not let it in. |

```bash
app-sign-in AbCdEfGhIjKlMnOpQrStUv
app-sign-in AbCdEfGhIjKlMnOpQrStUv --allow 'Pixel 9'
```

With `JSON_OUTPUT=1`: AppSignIn.

### `attrs`

Display or set node attributes.

<small>reads only</small>

```text
attrs [-L] [-s <string>] [-d <string>] [-J <string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

| Option | What it does |
| --- | --- |
| `-L` | do not follow symbolic links. |
| `-s <string>` | set attribute as string. |
| `-d <string>` | unset attribute. |
| `-J <string>` | set attribute as JSON. |

```bash
attrs /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
attrs -s 'description=Ett exempel' /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: every attribute on the node, or nothing when setting one.

### `audit`

Show who created, changed, moved, linked or removed which node, and when (administrators only). Reads the last 14 days unless given --all, a time range, or a record, node, session, cause or decision to find.

<small>administrators only · reads only</small>

```text
audit [--user=<string>] [--id=<string>] [--record=<string>] [--sid=<string>] [--no-pipeline] [--cause=<string>] [--decision=<string>] [--op=<string>] [--since=<string>] [--until=<string>] [--type=<string>] [--after=<string>] [--all] [-n <string>] [-v] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | only writes to this path or below it (moves match on either side) |

| Option | What it does |
| --- | --- |
| `--user=<string>` | only writes by this user (name or uid) |
| `--id=<string>` | only writes to this node id. |
| `--record=<string>` | only the record with this id. |
| `--sid=<string>` | only writes of this session, SSH connection or pipeline run, as -v and access-log show it. |
| `--no-pipeline` | leave out the writes of pipeline runs: only what people, imports and services wrote. |
| `--cause=<string>` | only writes set off by the write with this record id: what its pipeline runs wrote. |
| `--decision=<string>` | only writes made for the decision with this id, as -v shows it: all that one decision changed. |
| `--op=<string>` | only this operation: create, update, move, link, unlink, delete. |
| `--since=<string>` | from this time on (ISO date/time or epoch ms) |
| `--until=<string>` | before this time (ISO date/time or epoch ms) |
| `--type=<string>` | only writes to nodes of this type (repeatable) |
| `--after=<string>` | only the records after this record id, oldest first: pass the last id read to follow the trail. |
| `--all` | read the whole trail, not only the last 14 days: slower, and slowest with only a path to narrow on. |
| `-n <string>` | at most this many records, the latest, or with --after the first (default: 100) |
| `-v` | show each record's id, session or pipeline run, cause, decision, and the values it changed. |

### `awk`

Pattern scanning and text processing language (fields, patterns, arrays, printf)

<small>reads only</small>

```text
awk [-F <string>] [-v <string>] [-f <string>] <PROGRAM> <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<PROGRAM>` | awk program, e.g. '{ print $1 }' or 'BEGIN { FS=":" } $3 > 10 { n++ } END { print n }'; omit when using -f. |
| `<FILE>...` | files to process, or var=value assignments (reads stdin if no files) |

| Option | What it does |
| --- | --- |
| `-F <string>` | field separator (a character, "t" for tab, or a regex) |
| `-v <string>` | assign var=value before the program starts (repeatable) |
| `-f <string>` | read the program from this file (repeatable) |

## B

### `base64`

Encode bytes as base64 text, or decode it with -d.

<small>reads only</small>

```text
base64 [-d] [-i] [-w <number>] <FILE>
```

| Argument | What it is |
| --- | --- |
| `<FILE>` | the file to encode or decode (reads from stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-d` | decode (--decode) |
| `-i` | when decoding, drop what is not of the alphabet (--ignore-garbage) |
| `-w <number>` | wrap encoded lines at COLS characters, 0 for none (--wrap; default 76) |

```bash
echo 'aGVsbG8K' | base64 -d > ~/hello.txt
base64 -w 0 ~/photo.jpg
```

With `JSON_OUTPUT=1`: the encoded text, or the decoded bytes.

### `basename`

Strip directory and suffix from filenames.

<small>reads only</small>

```text
basename [-s <string>] [-a] [-z] <NAME> [<SUFFIX>]
```

| Argument | What it is |
| --- | --- |
| `<NAME>` | the path to extract basename from. |
| `[<SUFFIX>]` | optional suffix to remove. |

| Option | What it does |
| --- | --- |
| `-s <string>` | remove a trailing SUFFIX. |
| `-a` | support multiple arguments. |
| `-z` | end each output line with NUL, not newline. |

### `bash`

Run a script in a shell of its own.

<small>changes things</small>

```text
bash [-c] [-s] [-e] [-o <string>] [<script>] [<argument>]
```

| Argument | What it is |
| --- | --- |
| `[<script>]` | with -c the script itself, else the file it is in; from stdin if omitted. |
| `[<argument>]` | the script's $1, $2 and on; with -c the first is its $0. |

| Option | What it does |
| --- | --- |
| `-c` | run the first argument as the script. |
| `-s` | read the script from stdin, every argument being one of its own. |
| `-e` | end at the first command that fails; the other letters of set work too (-u, -x, -n) |
| `-o <string>` | turn on an option of set by its name, such as pipefail. |

```bash
bash -c 'echo "$1"' bash hello
bash -e ~/sweep.sh
```

## C

### `cat`

Print nodes' contents, one after the other: a text file, a log (one JSON entry a line), a position or an embedding (JSON), a stream (its bytes from now on, to a file); a picture, video or recording is a preview on a terminal and its bytes to a file or a pipe.

<small>reads only</small>

```text
cat [-s] [-l] [-t] [--timestamps] [<path>...]
```

| Argument | What it is |
| --- | --- |
| `[<path>...]` | nodes to output, one after the other; without one, or for -, stdin is copied. |

| Option | What it does |
| --- | --- |
| `-s` | small media preview (mediaLines / 2) |
| `-l` | large media preview (mediaLines * 2) |
| `-t` | log: each entry's time (ISO 8601, UTC) first, a tab, then the entry. |
| `--timestamps` | log: each entry's time (ISO 8601, UTC) first, a tab, then the entry. |

```bash
cat /archive/albums/Exempelalbum_2019/files/notes.txt
cat -t /archive/people/Anna_Exempel/measurements/weight
```

With `JSON_OUTPUT=1`: the node's contents; with -t on a log, lines like 2016-09-04T16:13:27.739Z\<TAB>{"value":83.4}.

### `chmod`

Change file mode bits.

<small>changes things</small>

```text
chmod [-L] [-r] <mode> <path>
```

| Argument | What it is |
| --- | --- |
| `<mode>` | mode to set. |
| `<path>` | node(s) to change. |

| Option | What it does |
| --- | --- |
| `-L` | do not follow symbolic links. |
| `-r` | apply to the whole subtree, skipping nodes that hold their own access. |

### `chown`

Change file owner and group.

<small>changes things</small>

```text
chown [-L] [-r] <usergroup> <path>
```

| Argument | What it is |
| --- | --- |
| `<usergroup>` | user or group to set. |
| `<path>` | node(s) to change. |

| Option | What it does |
| --- | --- |
| `-L` | do not follow symbolic links. |
| `-r` | apply to the whole subtree, skipping nodes that hold their own access. |

### `clear`

Clear the terminal screen.

<small>reads only</small>

```text
clear
```

### `comment`

Manage comments on a node (list, add, remove)

<small>reads only</small>

```text
comment [--body=<string>] <subcommand> <path> <slug>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | list \| add \| remove. |
| `<path>` | node the comment belongs to. |
| `<slug>` | comment slug (remove) |

| Option | What it does |
| --- | --- |
| `--body=<string>` | comment body (add); - reads it from stdin. |

### `comments-repair`

Close the comments an earlier release left readable, by their path, by someone who is not signed in, by way of any share link, and those on a document to whoever is not signed in at all; whoever else reads what a comment is on, by the link of an album or a photo too, reads it as before.

<small>administrators only · reads only</small>

```text
comments-repair [--apply] [-v]
```

| Option | What it does |
| --- | --- |
| `--apply` | Close them (default is a dry run) |
| `-v` | Name each comment. |

```bash
comments-repair -v
comments-repair --apply
```

With `JSON_OUTPUT=1`: how many comments it looked at, how many it closed, the folders of comments on documents counted with them, and how many failed. One in a trash is not looked at.

### `completion`

Spec-driven completion helpers.

```text
completion <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `completion-arg`

Autocomplete a command argument.

<small>reads only</small>

```text
completion-arg [--word=<string>]
```

| Option | What it does |
| --- | --- |
| `--word=<string>` | Word to autocomplete. |

### `completion-commands`

Autocomplete a command name, without the subcommands of groups.

<small>reads only</small>

```text
completion-commands [--word=<string>]
```

| Option | What it does |
| --- | --- |
| `--word=<string>` | Word to autocomplete. |

### `completion-entity`

Complete a person, location, album or device by name.

<small>reads only</small>

```text
completion-entity [--kind=<string>] [--limit=<string>] <query>
```

| Argument | What it is |
| --- | --- |
| `<query>` | the partial name typed so far. |

| Option | What it does |
| --- | --- |
| `--kind=<string>` | restrict to these kinds, comma-separated: device, and whichever the installed modules declare (person, location, album) |
| `--limit=<string>` | maximum suggestions (default 8) |

### `completion-group`

Autocomplete a group.

<small>reads only</small>

```text
completion-group [--word=<string>]
```

| Option | What it does |
| --- | --- |
| `--word=<string>` | Word to autocomplete. |

### `completion-path`

Autocomplete a path.

<small>reads only</small>

```text
completion-path [--word=<string>]
```

| Option | What it does |
| --- | --- |
| `--word=<string>` | Word to autocomplete. |

### `completion-subcommand`

Autocomplete a command.

<small>reads only</small>

```text
completion-subcommand [--word=<string>] <command>
```

| Argument | What it is |
| --- | --- |
| `<command>` | Command to which the subcommand belongs. |

| Option | What it does |
| --- | --- |
| `--word=<string>` | Word to autocomplete. |

### `completion-user`

Autocomplete a user.

<small>reads only</small>

```text
completion-user [--word=<string>]
```

| Option | What it does |
| --- | --- |
| `--word=<string>` | Word to autocomplete. |

### `config`

Read and change system and personal settings.

<small>visitors too</small>

```text
config <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `config-get`

Print the effective value of one setting; for a key, only whether it is set.

<small>reads only</small>

```text
config-get <key>
```

| Argument | What it is |
| --- | --- |
| `<key>` | setting name. |

### `config-list`

List settings with their effective values.

<small>visitors too · reads only</small>

```text
config-list [--scope=<string>]
```

| Option | What it does |
| --- | --- |
| `--scope=<string>` | limit to 'system' or 'user' settings. |

### `config-publish`

Copy settings from this process's environment into /etc/environment, and move values saved under a setting's former name to its name.

<small>changes things</small>

```text
config-publish
```

### `config-set`

Change a setting, or several at once, and restart the services that read them only at start.

<small>changes things</small>

```text
config-set <key> [<value>...]
```

| Argument | What it is |
| --- | --- |
| `<key>` | setting name, or KEY=VALUE for each of several settings. |
| `[<value>...]` | new value, after a setting name alone. |

```bash
config set CFG_TRASH_RETENTION_DAYS 60
config set CFG_LANGUAGE=sv CFG_TIME_LOCALE=sv-SE
```

With `JSON_OUTPUT=1`: settings (each key with the value in force, its scope and source; a key comes back empty), restarted, failed, notes.

### `config-unset`

Reset settings to what the deployment or the default says.

<small>changes things</small>

```text
config-unset <key>...
```

| Argument | What it is |
| --- | --- |
| `<key>...` | setting name. |

```bash
config unset CFG_TRASH_RETENTION_DAYS
config unset CFG_LANGUAGE CFG_TIME_LOCALE
```

With `JSON_OUTPUT=1`: settings (each key with the value it falls back to, its scope and source), restarted, failed, notes.

### `cp`

Copy files and directories.

<small>changes things</small>

```text
cp [-r] [-f] <source> <dest>
```

| Argument | What it is |
| --- | --- |
| `<source>` | source file(s) or directories to copy. |
| `<dest>` | destination: an existing directory (or other node that is not a file) to copy into, or the path of a single source, replacing a file there. |

| Option | What it does |
| --- | --- |
| `-r` | copy directories recursively. |
| `-f` | replace a node of the same name in the destination directory; a file named as DEST is replaced without it. |

```bash
cp /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg /archive/albums/Exempelalbum_2019/files/IMG_0007_copy.jpg
cp -r /archive/albums/Exempelalbum_A /archive/albums/Exempelalbum_B
```

With `JSON_OUTPUT=1`: nothing.

### `curl`

Fetch a URL over HTTP or HTTPS, to stdout or into a file (administrator only)

<small>changes things</small>

```text
curl [-o <path>] [-O] [-L] [-f] [-s] [-H <string>] <url>
```

| Argument | What it is |
| --- | --- |
| `<url>` | an http:// or https:// URL. |

| Option | What it does |
| --- | --- |
| `-o <path>` | write the body to this file instead of stdout. |
| `-O` | write the body to a file named as the URL's last part, in the current directory. |
| `-L` | follow redirects. |
| `-f` | fail with status 22, writing nothing, when the server answers with an error (400 or above) |
| `-s` | no progress meter. |
| `-H <string>` | a request header, "Name: value". |

```bash
curl -fLO https://example.com/files/sailboat.jpg
curl -fL -o /home/anna/report.pdf https://example.com/download?id=7
curl -s https://example.com/status.json | jq .version
```

With `JSON_OUTPUT=1`: the body on stdout, or nothing with -o or -O; 22 for an HTTP error with -f, 1 when the request failed.

### `cut`

Remove sections from each line of files.

<small>reads only</small>

```text
cut [-d <string>] [-f <string>] [-c <string>] [-s] <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<FILE>...` | files to cut, one after the other (stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-d <string>` | use DELIM instead of TAB for field delimiter. |
| `-f <string>` | select only these fields (e.g., -f1, -f1-3, -f1,3) |
| `-c <string>` | select only these characters (e.g., -c1-5) |
| `-s` | do not print lines not containing delimiters. |

## D

### `date`

Print or set the system date and time.

<small>reads only</small>

```text
date [-d <string>] [-u] [-I <string>] [-R] <+FORMAT>
```

| Argument | What it is |
| --- | --- |
| `<+FORMAT>` | output format (strftime-style) |

| Option | What it does |
| --- | --- |
| `-d <string>` | display time described by STRING, not now. |
| `-u` | print or set UTC time. |
| `-I <string>` | output in ISO 8601 format (date, hours, minutes, seconds, ns) |
| `-R` | output in RFC 5322 format. |

### `detach`

detach a job so it keeps running after the shell closes.

<small>changes things</small>

```text
detach [--list] <job>
```

| Argument | What it is |
| --- | --- |
| `<job>` | job spec (%n), job number, or pid; defaults to the most recent job. |

| Option | What it does |
| --- | --- |
| `--list` | list your detached jobs instead (an administrator's lists everyone's), from their records under /var/logs/jobs. |

### `device-app`

The EiN app's pairing with a phone: shown, a one-time pairing code as a QR code for the app to scan (--pair), or taken away (--off), which signs the app out at once. The app acts as whoever paired it.

<small>changes things</small>

```text
device-app [--pair] [--off] [--origin=<string>] <device>
```

| Argument | What it is |
| --- | --- |
| `<device>` | the phone's name. |

| Option | What it does |
| --- | --- |
| `--pair` | a new pairing code, which works once for 15 minutes; the app paired before keeps working until it is used. |
| `--off` | take the pairing away: the app is signed out and its token stops working. |
| `--origin=<string>` | this EiN's address as the app reaches it (https://ein.example), for the QR code. |

```bash
device-app ruby-phone
device-app ruby-phone --pair --origin https://ein.example
device-app ruby-phone --off
```

With `JSON_OUTPUT=1`: DeviceAppAnswer.

### `device-config`

Show what a device's driver was given, or change it (name=value, name= to take one away) and have the driver take it up; changing is for members of the devices group.

<small>reads only</small>

```text
device-config <device> [<field>...]
```

| Argument | What it is |
| --- | --- |
| `<device>` | the device's name. |
| `[<field>...]` | name=value for its driver; name= takes it away; none shows the config. |

```bash
device-config front-door
device-config front-door password='n3w pass'
device-config front-door sub=
```

With `JSON_OUTPUT=1`: DeviceConfigAnswer.

### `device-create`

Make a device by hand, which no driver announces: a phone or GPS logger (--driver tracker), something that posts its readings to a webhook (--driver webhook)

<small>changes things</small>

```text
device-create [--label=<string>] [--class=<string>] [--driver=<string>] [--manufacturer=<string>] [--model=<string>] [--config=<string>] <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | what to call it; its name under /dev is made from it. |

| Option | What it does |
| --- | --- |
| `--label=<string>` | what its page calls it, when not the name. |
| `--class=<string>` | what it is: phone, tracker, boat, car, sensor, …. |
| `--driver=<string>` | the driver that reads what is written to it: tracker, webhook, or a module's (devices --drivers) |
| `--manufacturer=<string>` | who made it. |
| `--model=<string>` | its model. |
| `--config=<string>` | name=value for its driver; again for each. |

```bash
device-create 'Ruby phone' --driver tracker --class phone
device-create 'Old logger' --driver tracker --class tracker --model 'eTrex 30'
device-create 'Porch' --driver webhook --class button --config events=button
```

With `JSON_OUTPUT=1`: DeviceCreated: device, path.

### `device-forget`

Remove a device and everything under it, its history included; for members of the devices group.

<small>changes things</small>

```text
device-forget <device>
```

| Argument | What it is |
| --- | --- |
| `<device>` | the device's name. |

```bash
device-forget old-sensor
```

With `JSON_OUTPUT=1`: { device, forgotten }.

### `device-history`

An endpoint's history, oldest first: a log's or control's values, or with --bucket summed up per interval; a track's fixes.

<small>reads only</small>

```text
device-history [-n <string>] [--since=<string>] [--until=<string>] [--bucket=<string>] [--agg=<string>] <endpoint>
```

| Argument | What it is |
| --- | --- |
| `<endpoint>` | \<device>/\<endpoint>, or its path under /dev. |

| Option | What it does |
| --- | --- |
| `-n <string>` | at most this many values or intervals, the latest (100 when not given) |
| `--since=<string>` | from this time on: ISO 8601, or a duration such as 24h or 7d meaning that long ago. |
| `--until=<string>` | before this time, as --since takes it. |
| `--bucket=<string>` | sum the values up per interval of this length: 10m, 1h, 1d; a day is a calendar day. |
| `--agg=<string>` | with --bucket, how: avg, min, max, sum, count, first, last (avg when not given); on and off count as 1 and 0. |

```bash
device-history hall-sensor/temperature -n 10
device-history hall-plug/power --since 7d --bucket 1h
device-history ruby-phone/position --since 1d
```

With `JSON_OUTPUT=1`: DeviceHistory.

### `device-key`

The key that lets a device report to /file/dev/\<device>, its logs and its tracks without signing in, never write a control, and the URL a phone or tracker is given (its track's, /file/dev/\<device>/position): shown, made new (--new) or taken away (--off)

<small>changes things</small>

```text
device-key [--new] [--off] [--origin=<string>] <device>
```

| Argument | What it is |
| --- | --- |
| `<device>` | the device's name. |

| Option | What it does |
| --- | --- |
| `--new` | make a new key; a URL given out before stops working. |
| `--off` | take the key away: nothing writes to the device without signing in. |
| `--origin=<string>` | this EiN's address as the device reaches it (https://ein.example), for the whole URL and a QR code. |

```bash
device-key ruby-phone
device-key ruby-phone --new --origin https://ein.example
device-key old-sensor --off
```

With `JSON_OUTPUT=1`: DeviceKeyAnswer.

### `device-label`

Name a device or one of its endpoints, as its page and cards show it; for members of the devices group.

<small>changes things</small>

```text
device-label <target> <label>...
```

| Argument | What it is |
| --- | --- |
| `<target>` | \<device> or \<device>/\<endpoint>. |
| `<label>...` | the name to show. |

```bash
device-label hall-plug 'Hall lamp'
device-label hall-sensor/temperature 'Hall temperature'
```

With `JSON_OUTPUT=1`: { path, label }.

### `device-show`

A device and each of its endpoints: a log's or control's latest value, a track's fixes, a stream's size and codec, and whether you may write a control.

<small>reads only</small>

```text
device-show <device>
```

| Argument | What it is |
| --- | --- |
| `<device>` | the device's name, or its path under /dev. |

```bash
device-show hall-plug
device-show /dev/ruby-phone
```

With `JSON_OUTPUT=1`: DeviceInfo.

### `devices`

Every device under /dev you may see, or those a word names: its name, label, whether it answers and its main value; or the drivers.

<small>reads only</small>

```text
devices [--online] [--class=<string>] [--endpoint=<string>] [--drivers] [<word>...]
```

| Argument | What it is |
| --- | --- |
| `[<word>...]` | only the devices whose name or label holds this word, or any of several: lamp, hall. |

| Option | What it does |
| --- | --- |
| `--online` | only the devices that answer now. |
| `--class=<string>` | only the devices of these classes, separated by commas: host,storage. |
| `--endpoint=<string>` | only the devices with this endpoint, which you may write and, for a control, whose driver runs now: show for the screens and speakers. |
| `--drivers` | the drivers running now instead: core's, and those modules' services registered. |

```bash
devices
devices lamp
devices --online
devices --class host,storage
devices --endpoint show
devices --drivers
```

With `JSON_OUTPUT=1`: DeviceSummary[], or with --drivers DriverSummary[].

### `df`

Free space per storage tier, the size of its files, its growth per day and when it fills, and the database size and its largest tables.

<small>reads only</small>

```text
df
```

### `dirname`

Strip last component from file name.

<small>reads only</small>

```text
dirname [-z] <NAME>
```

| Argument | What it is |
| --- | --- |
| `<NAME>` | the path to extract directory from. |

| Option | What it does |
| --- | --- |
| `-z` | end each output line with NUL, not newline. |

### `dmesg`

Print system log.

<small>reads only</small>

```text
dmesg [-n <string>] [--level=<string>] [<path>]
```

| Argument | What it is |
| --- | --- |
| `[<path>]` | log node path (default: /var/logs/system) |

| Option | What it does |
| --- | --- |
| `-n <string>` | show last N lines. |
| `--level=<string>` | only lines at this level or above: debug, info, warn, error. |

### `docs`

Describe what this installation is made of: its commands, node types and environment variables.

```text
docs <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `docs-commands`

List every command on your PATH with its full spec and the module it comes from.

<small>reads only</small>

```text
docs-commands
```

```bash
docs commands
```

With `JSON_OUTPUT=1`: One entry per command: name, module (core or the module whose bin it is) and its whole spec.

### `docs-env`

List the environment variables EiN and its modules read, with their values in this shell.

<small>reads only</small>

```text
docs-env
```

```bash
docs env
docs env | grep PATH
```

With `JSON_OUTPUT=1`: One entry per variable: key, kind, description, default, owner module, and its value in this shell where it has one.

### `docs-find`

Commands by what they do, best first: by the command CFG_COMMAND_FINDER names, else by their words.

<small>reads only</small>

```text
docs-find [--limit=<number>] <words>...
```

| Argument | What it is |
| --- | --- |
| `<words>...` | What the command should do. |

| Option | What it does |
| --- | --- |
| `--limit=<number>` | How many commands. |

### `docs-node-types`

List every node type, described or in use, with what it is for and how many exist.

<small>reads only</small>

```text
docs-node-types
```

```bash
docs node-types
```

With `JSON_OUTPUT=1`: One entry per type: type, count, and label, description, category and owner module where it is described.

### `du`

Estimate file usage in node structures.

<small>reads only</small>

```text
du [-c] [-h] [-s] [<path>]
```

| Argument | What it is |
| --- | --- |
| `[<path>]` | one or more structures to measure (default: .) |

| Option | What it does |
| --- | --- |
| `-c` | print a grand total. |
| `-h` | print sizes in units of 1024 (e.g. 1.5 KB) |
| `-s` | print only a total for each argument. |

```bash
du -sh /archive/albums/Exempelalbum_2019
```

With `JSON_OUTPUT=1`: the size of each path, and a total with -c.

## E

### `edit`

Edit a text file, with syntax highlighting and checks for JSON, YAML, bash and Markdown.

<small>changes things</small>

```text
edit <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to file to edit. |

### `env`

Print environment variables.

<small>reads only</small>

```text
env
```

### `events`

What falls on the days around a date, from every events-* command on PATH.

<small>reads only</small>

```text
events [--today=<string>] [--days-ahead=<number>] [--days-past=<number>] [--limit=<number>] [--source=<string>]
```

| Option | What it does |
| --- | --- |
| `--today=<string>` | the date to look around, YYYY-MM-DD (default today in EiN's time zone) |
| `--days-ahead=<number>` | how far forward to look (default 30) |
| `--days-past=<number>` | how far back to look (default 7) |
| `--limit=<number>` | entries returned across all providers; milestones, then the nearest, survive the cut (default 16) |
| `--source=<string>` | ask only this provider, the name after events- such as anniversaries (repeatable) |

```bash
events
events --days-ahead 0 --days-past 0
events --today 2026-12-24 --days-ahead 7
events --source anniversaries --source todo
```

With `JSON_OUTPUT=1`: the entries of every events-* provider, or of those --source names, in the window, in date order: the day, what, whether it is a milestone, the node it is about, which provider, and the route that draws it.

## F

### `facets`

Bucket counts (per year, per kind) for sizing search filters.

<small>reads only</small>

```text
facets [--kind=<string>] [--from=<string>] [--to=<string>]
```

| Option | What it does |
| --- | --- |
| `--kind=<string>` | restrict to content kinds: photo, video, audio, document, or node types. |
| `--from=<string>` | only count media taken at/after this date. |
| `--to=<string>` | only count media taken before this date, exclusive. |

```bash
facets --kind photo --from 2015 --to 2020
```

With `JSON_OUTPUT=1`: per-year and per-kind counts for the filters given.

### `file-stat`

Stat for on disk file.

<small>reads only</small>

```text
file-stat [-f] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

| Option | What it does |
| --- | --- |
| `-f` | return full information, including mimetype, sha256, much slower. |

```bash
file-stat /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: the file's size, mode and times as they are on disk.

### `file-sync`

Sync for on disk file.

<small>changes things</small>

```text
file-sync <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

```bash
file-sync /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: nothing; the node's size and checksum are brought in line with the bytes on disk.

### `find`

Search for nodes under a path, as GNU find does: starting points, then an expression of tests (-name -iname -path -ipath GLOB, -regex -iregex RE on the whole path, -type f\|d\|l\|\<node type>, -empty, -size [+-]N[cwbkMG], -user -group NAME, -uid -gid N, -newer PATH, -mmin and -mtime [+-]N), operators (! -not -a -o and parentheses), options (-maxdepth -mindepth N, -depth) and actions (-print -print0 -printf FORMAT -prune -quit -delete, -exec CMD {} ';' and -exec CMD {} +); -printf knows %p %f %h %P %d %s %y %m %u %g %U %G %t %c and %Tk %Ck %Bk for k in @YymdHMSFTDab+; the flags below are the same tests.

<small>reads only</small>

```text
find [--name=<string>] [--iname=<string>] [--type=<string>] [--maxdepth=<string>] [--mindepth=<string>] [<path>]
```

| Argument | What it is |
| --- | --- |
| `[<path>]` | starting point, printed itself at depth 0; several may be given (default: .) |

| Option | What it does |
| --- | --- |
| `--name=<string>` | match the name by glob pattern (-name) |
| `--iname=<string>` | match the name by glob pattern, ignoring case (-iname) |
| `--type=<string>` | node type: f, d, l or one such as person; several comma-separated (-type) |
| `--maxdepth=<string>` | descend at most this many levels: 0 is the starting point alone (-maxdepth) |
| `--mindepth=<string>` | match nothing shallower than this level: 1 leaves out the starting point (-mindepth) |

```bash
find /archive/albums/Exempelalbum_2019 -name '*.jpg' -type f
find /archive/people -mindepth 1 -maxdepth 2 -type person
find /home/anna/staging -name '.tmp*' -prune -o -type f -mmin -60 -print
find /home/anna/staging -type f -size +10M -printf '%s %p\n'
find /home/anna/staging -name '*.tmp' -exec rm {} +
```

With `JSON_OUTPUT=1`: every path -print selects; in JSON each with its type, name and number of children. With -printf, -print0 or -exec the output is text.

### `find-containing`

Find positions whose shape contains a point.

<small>reads only</small>

```text
find-containing [--lat=<string>] [--lng=<string>] [--limit=<string>] <lat> <lng>
```

| Argument | What it is |
| --- | --- |
| `<lat>` | latitude of the point. |
| `<lng>` | longitude of the point. |

| Option | What it does |
| --- | --- |
| `--lat=<string>` | latitude, as --lat=\<n> — required form for a negative coordinate. |
| `--lng=<string>` | longitude, as --lng=\<n> — required form for a negative coordinate. |
| `--limit=<string>` | max results (default: 10) |

### `find-nearby`

Find positions near a position node, by distance.

<small>reads only</small>

```text
find-nearby [--radius=<string>] [--limit=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path of a position node. |

| Option | What it does |
| --- | --- |
| `--radius=<string>` | search radius in meters (default: 10000) |
| `--limit=<string>` | max results (default: 10) |

### `find-similar`

Find similar nodes by embedding.

<small>reads only</small>

```text
find-similar [--limit=<number>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path of embedding node. |

| Option | What it does |
| --- | --- |
| `--limit=<number>` | at most this many matches. |

With `JSON_OUTPUT=1`: the nearest embeddings with their similarity and paths, as JSON (SimilarAnswer).

### `fold`

Wrap each input line to fit a width (fold -w1: one character per line)

<small>reads only</small>

```text
fold [-w <number>] [-s] [-b] <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<FILE>...` | files to fold (reads from stdin if omitted) |

| Option | What it does |
| --- | --- |
| `-w <number>` | width in columns (default 80) |
| `-s` | break at the last blank that fits. |
| `-b` | count characters, not columns (tabs count one) |

## G

### `gauges`

List the gauges running services draw beside the host's (a card's memory, say)

<small>reads only</small>

```text
gauges
```

### `grep`

Search for patterns in input.

<small>reads only</small>

```text
grep [-i] [-v] [-c] [-n] [-o] [-E] [-F] [-q] <PATTERN> <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<PATTERN>` | the pattern to search for. |
| `<FILE>...` | files to search (stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-i` | ignore case distinctions. |
| `-v` | select non-matching lines. |
| `-c` | print only a count of matching lines. |
| `-n` | prefix each line with line number. |
| `-o` | show only the matching part of lines. |
| `-E` | interpret pattern as extended regexp. |
| `-F` | interpret pattern as fixed string. |
| `-q` | quiet mode, exit with 0 on match, 1 otherwise. |

```bash
grep -n exempelord /archive/albums/Exempelalbum_2019/files/notes.txt
```

With `JSON_OUTPUT=1`: the matching lines.

### `group`

Manage groups.

```text
group <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `group-add-member`

Add a user to a group, or with --admin as an admin of it; to users (everyone), put back an account taken out of it. The administrator's, and a group's admins' where its membership is not the administrator's alone.

<small>changes things</small>

```text
group-add-member [--admin] <group> <user>
```

| Argument | What it is |
| --- | --- |
| `<group>` | group to add the user to. |
| `<user>` | user to add to the group. |

| Option | What it does |
| --- | --- |
| `--admin` | make the user an admin of the group, a member already or not. |

### `group-create`

Create a new group.

<small>administrators only · changes things</small>

```text
group-create [--gid=<string>] [--title=<string>] [--description=<string>] [--home] <groupname>
```

| Argument | What it is |
| --- | --- |
| `<groupname>` | name of the group to create: lower-case letters, digits and . _ -, starting with a letter or _. |

| Option | What it does |
| --- | --- |
| `--gid=<string>` | numeric group ID. |
| `--title=<string>` | display title for the group. |
| `--description=<string>` | description of the group. |
| `--home` | give it a home its members share, as group-home does. |

### `group-delete`

Delete a group: what it owned goes to another group, and ACL entries naming it are dropped.

<small>administrators only · changes things</small>

```text
group-delete [--to=<group>] [--force] [--remove-home] <groupname>
```

| Argument | What it is |
| --- | --- |
| `<groupname>` | name of the group to delete. |

| Option | What it does |
| --- | --- |
| `--to=<group>` | group that takes over the nodes it owned (default admin) |
| `--force` | delete it even if it is a primary group; those users go back to their own group. |
| `--remove-home` | delete it even if it has a home, which goes to the administrator's trash. |

### `group-exists`

Check if a group exists.

<small>reads only</small>

```text
group-exists <groupname>
```

| Argument | What it is |
| --- | --- |
| `<groupname>` | group name to check. |

### `group-home`

Give a group a home, a directory its members share and nobody else sees, or with --off move it to the administrator's trash.

<small>administrators only · changes things</small>

```text
group-home [--off] <groupname>
```

| Argument | What it is |
| --- | --- |
| `<groupname>` | the group. |

| Option | What it does |
| --- | --- |
| `--off` | take the group's home away, into the trash. |

### `group-info`

Display group information: how many members it has, its admins, and whether you may change who is in it.

<small>reads only</small>

```text
group-info <groupname>
```

| Argument | What it is |
| --- | --- |
| `<groupname>` | group name to look up. |

### `group-is-member`

Check if a user is a member of a group.

<small>reads only</small>

```text
group-is-member <group> <user>
```

| Argument | What it is |
| --- | --- |
| `<group>` | group to check if the user is member of. |
| `<user>` | user to check. |

### `group-list`

List the groups; as JSON with each one's description, built-in role and whether it has a home.

<small>reads only</small>

```text
group-list [--members]
```

| Option | What it does |
| --- | --- |
| `--members` | also list the usernames linked into each group and its admins, where the caller may see them (a primary group's users are not linked), and whether the caller may change who is in it. |

### `group-members`

List members of a group, each a member or an admin: the administrator's, and the group's members'.

<small>reads only</small>

```text
group-members [--limit=<string>] <group>
```

| Argument | What it is |
| --- | --- |
| `<group>` | group to list members of. |

| Option | What it does |
| --- | --- |
| `--limit=<string>` | maximum members to return (1-50) |

### `group-remove-member`

Remove a user from a group, and its admin role there; from users (everyone), take the account out of what is shared with every account. The administrator's, and a group's admins' where its membership is not the administrator's alone, who never remove its last admin.

<small>changes things</small>

```text
group-remove-member <group> <user>
```

| Argument | What it is |
| --- | --- |
| `<group>` | group to remove the user from. |
| `<user>` | user to remove from the group. |

### `group-rename`

Change a group's name: its home, its members, the links into them, the settings that name it, the modules kept to it, the saved mounts it may use and what modules keep by its name follow, and what is shared with it stays shared with it.

<small>administrators only · changes things</small>

```text
group-rename <groupname> <new-name>
```

| Argument | What it is |
| --- | --- |
| `<groupname>` | the group. |
| `<new-name>` | its new name, which no group or account has. |

```bash
group-rename family wrenfields
```

### `group-resolve`

Resolve group name to GID or vice versa.

<small>reads only</small>

```text
group-resolve <gid_or_groupname>
```

| Argument | What it is |
| --- | --- |
| `<gid_or_groupname>` | gid (numeric) or group name to resolve. |

### `group-set-role`

Make a member of a group an admin of it, or a member only. The administrator's, and a group's admins' where its membership is not the administrator's alone, who never take the role from its last admin.

<small>changes things</small>

```text
group-set-role <group> <user> <role>
```

| Argument | What it is |
| --- | --- |
| `<group>` | group the user is a member of. |
| `<user>` | member whose role to set. |
| `<role>` | member or admin. |

### `group-update`

Update a group's title or description; its gid is fixed when it is created.

<small>administrators only · changes things</small>

```text
group-update [--title=<string>] [--description=<string>] <groupname>
```

| Argument | What it is |
| --- | --- |
| `<groupname>` | name of the group to update. |

| Option | What it does |
| --- | --- |
| `--title=<string>` | set display title. |
| `--description=<string>` | set description. |

### `gunzip`

Decompress each FILE.gz into FILE (FILE.tgz into FILE.tar), removing it unless -k; with no file, or -, stdin to stdout. Reads several gzip members one after another, and zeros after the last, as one stream.

<small>changes things</small>

```text
gunzip [-c] [-k] [-f] [<file>...]
```

| Argument | What it is |
| --- | --- |
| `[<file>...]` | a .gz or .tgz file to decompress (default: stdin to stdout) |

| Option | What it does |
| --- | --- |
| `-c` | write to stdout and leave the files as they are. |
| `-k` | keep each file beside its copy. |
| `-f` | write over a copy already there; with gzip, write compressed data to a terminal. |

```bash
gunzip /home/anna/downloads/maps.tar.gz
gunzip -c /home/anna/logs/old.log.gz | grep error
```

### `gzip`

Compress each file into FILE.gz, removing the file unless -k, or decompress it with -d; with no file, or -, stdin to stdout. Streams the bytes, so a file of any size takes little memory.

<small>changes things</small>

```text
gzip [-d] [-c] [-k] [-f] [-1] [<file>...]
```

| Argument | What it is |
| --- | --- |
| `[<file>...]` | a file to compress or decompress (default: stdin to stdout) |

| Option | What it does |
| --- | --- |
| `-d` | decompress, as gunzip does. |
| `-c` | write to stdout and leave the files as they are. |
| `-k` | keep each file beside its copy. |
| `-f` | write over a copy already there; with gzip, write compressed data to a terminal. |
| `-1` | compress fastest; -2 to -9 compress better, -9 best (default -6) |

```bash
gzip -k /home/anna/notes/journal.txt
cat /home/anna/notes/journal.txt | gzip > /home/anna/notes/journal.txt.gz
```

## H

### `head`

Output the first part of files, logs, or stdin; on a queue, the next entries without consuming them.

<small>reads only</small>

```text
head [-n <string>] [-c <string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | file, log or queue node to read (stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-n <string>` | print the first NUM lines instead of the first 10 (-NUM works too) |
| `-c <string>` | print the first NUM bytes, as they are, so a binary file can be cut. |

```bash
head -n 20 /archive/albums/Exempelalbum_2019/files/notes.txt
```

With `JSON_OUTPUT=1`: the first lines of the file.

### `health`

Say whether the system is healthy, catching up, stuck or needs a person, and the checks that decide it.

<small>reads only</small>

```text
health
```

### `hidden`

Show hidden things in this shell, or with --session the whole sign-in, after entering your password again; or hide them again. Without on or off, say whether they show.

<small>reads only</small>

```text
hidden [--password=<string>] [--session] [<state>]
```

| Argument | What it is |
| --- | --- |
| `[<state>]` | on or off. |

| Option | What it does |
| --- | --- |
| `--password=<string>` | your own password, or - to read it from stdin; prompts if not given. |
| `--session` | the session's sign-in, every page and terminal of it, not just this shell's. |

```bash
hidden
hidden on --session
hidden off --session
```

### `hidden-repair`

Hide what was added to a hidden folder or album by an earlier release, which hid it only for as long as it lay there.

<small>administrators only · reads only</small>

```text
hidden-repair [--apply] [-v]
```

| Option | What it does |
| --- | --- |
| `--apply` | Hide them (default is a dry run) |
| `-v` | Name each node, with its owner. |

```bash
hidden-repair -v
hidden-repair --apply
```

With `JSON_OUTPUT=1`: how many hidden nodes it looked in, how many nodes in them it hid, how many of those are files, and how many failed. What a hard link elsewhere keeps in sight is left out.

### `host-metrics`

The machine's CPU and memory, this container's share of each, and event-loop lag now, with their recent history from metrics-sampler.

<small>reads only</small>

```text
host-metrics [--window=<string>]
```

| Option | What it does |
| --- | --- |
| `--window=<string>` | Minutes of history (default: 360) |

### `http-server`

Start an HTTP server.

<small>administrators only · changes things</small>

```text
http-server [--port=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to serve as root, "default" in root will be used as the default host. |

| Option | What it does |
| --- | --- |
| `--port=<string>` | port to use. |

## I

### `info`

Display node ID and type.

<small>reads only</small>

```text
info [-L] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

| Option | What it does |
| --- | --- |
| `-L` | do not follow symbolic links. |

## J

### `jq`

Lightweight JSON processor.

<small>reads only</small>

```text
jq [-r] [-e] [-c] [-C] [-M] [-S] <filter> <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<filter>` | jq filter expression (e.g., .field, .field.nested, .[] \| .name, startswith("x")); . if omitted. |
| `<FILE>...` | files of JSON texts (one, or JSON Lines), each text filtered in turn (stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-r` | output raw strings, not JSON texts. |
| `-e` | exit with status 1 if output is null or false. |
| `-c` | compact instead of pretty-printed output. |
| `-C` | colorize JSON output even when not on a terminal. |
| `-M` | do not colorize JSON output. |
| `-S` | Output the fields of each object with the keys in sorted order. |

## L

### `label`

Manage labels/tags (add, remove, list, prune)

<small>reads only</small>

```text
label <subcommand> <path> <label>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | add \| remove \| list \| prune. |
| `<path>` | node path. |
| `<label>` | label name(s) |

```bash
label add /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg exempeletikett
label list /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: for `list`, the labels on the node; for `add` and `remove`, nothing.

### `labels`

List labels (all, or of a node); search --tag \<label> finds what carries one.

<small>reads only</small>

```text
labels [<path>]
```

| Argument | What it is |
| --- | --- |
| `[<path>]` | node path (optional) |

```bash
labels
labels /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: without a path, every label in use with how many nodes carry it ({ label, count }); with one, the labels on that node.

### `ln`

Create links between files.

<small>changes things</small>

```text
ln [-s] [-f] <target> <link_name>
```

| Argument | What it is |
| --- | --- |
| `<target>` | target of the link. |
| `<link_name>` | name of the link to create. |

| Option | What it does |
| --- | --- |
| `-s` | make symbolic links instead of hard links. |
| `-f` | remove existing destination files. |

```bash
ln -s /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg /home/anna/favourite.jpg
```

With `JSON_OUTPUT=1`: nothing.

### `log-append`

Append a JSON entry to a log, optionally at an explicit (backdated) timestamp.

<small>changes things</small>

```text
log-append [--data=<string>] [--at=<string>] <log> <data>
```

| Argument | What it is |
| --- | --- |
| `<log>` | VFS path to the log node. |
| `<data>` | JSON entry (alternative to --data); - reads it from stdin. |

| Option | What it does |
| --- | --- |
| `--data=<string>` | JSON payload for the entry; - reads it from stdin. |
| `--at=<string>` | ISO timestamp to backdate the entry to. |

### `log-read`

Read a log by time: the entries written in a range, or with --bucket the range summed up per interval (an average an hour, a maximum a day), as a chart wants it.

<small>reads only</small>

```text
log-read [--since=<string>] [--until=<string>] [-n <string>] [--bucket=<string>] [--field=<string>] [--agg=<string>] [--tz=<string>] <log>
```

| Argument | What it is |
| --- | --- |
| `<log>` | VFS path to the log node. |

| Option | What it does |
| --- | --- |
| `--since=<string>` | from this time on: ISO 8601, or a duration such as 24h or 7d meaning that long ago. |
| `--until=<string>` | before this time, as --since takes it. |
| `-n <string>` | at most this many entries or intervals, the latest (10000 when not given) |
| `--bucket=<string>` | sum the entries up per interval of this length: 5m, 1h, 1d. |
| `--field=<string>` | with --bucket, the field to sum up, dotted (usedBytes, host.availableBytes); the entry itself when not given. |
| `--agg=<string>` | with --bucket, how: avg, min, max, sum, count, first, last (avg when not given) |
| `--tz=<string>` | with --bucket, the time zone a day or an hour is counted in (the system's when not given) |

```bash
log-read /var/logs/metrics/cpu --since 1h
log-read /var/logs/metrics/memory --since 7d --bucket 1h --field usedBytes --agg max
```

With `JSON_OUTPUT=1`: LogReadEntries { entries: [{at, data}] }, or with --bucket LogReadBuckets { buckets: [{at, value, count}] }.

### `login`

Authenticate as a user.

<small>visitors too · changes things</small>

```text
login [--session] <username> [<password>]
```

| Argument | What it is |
| --- | --- |
| `<username>` | user to login: a username, or the e-mail address of an account. |
| `[<password>]` | password, or - to read it from stdin; prompts if not given. |

| Option | What it does |
| --- | --- |
| `--session` | sign in the session, every page and terminal of it, not just this shell; it gets a new secret, whose handover token the JSON answer carries. |

### `logout`

Log out of the current session.

<small>visitors too · changes things</small>

```text
logout [--session]
```

| Option | What it does |
| --- | --- |
| `--session` | sign the session out, not just this shell; it gets a new secret, whose handover token the JSON answer carries. |

### `ls`

List directory contents.

<small>reads only</small>

```text
ls [-l] [-a] [-A] [-r] [-L] [-C] [-d] [-1] [-h] [--limit=<string>] [--after=<string>] [<path>...]
```

| Argument | What it is |
| --- | --- |
| `[<path>...]` | paths to list, each under its own header when there are several. |

| Option | What it does |
| --- | --- |
| `-l` | use a long listing format. |
| `-a` | do not ignore entries starting with . |
| `-A` | do not ignore entries starting with . except for . and .. |
| `-r` | reverse order while sorting. |
| `-L` | do not follow symbolic links. |
| `-C` | include each entry's own child names (extra lookup, JSON output only) |
| `-d` | list each path itself, not what a directory holds. |
| `-1` | list one entry per line, also on a terminal. |
| `-h` | with -l, print file sizes in units of 1024 (e.g. 1.5 KB) |
| `--limit=<string>` | list one page of this many entries, in the store's name order. |
| `--after=<string>` | with --limit, the page after this name: the last one of the page before. |

```bash
ls -l /archive/albums/Exempelalbum_2019/files
ls /archive/people
ls -d /archive/albums/Exempelalbum_2019 /archive/people
ls -l --limit 200 --after IMG_0412.jpg /home/anna/staging/files/inbox
```

With `JSON_OUTPUT=1`: the directory's entries; for several paths, an object of each path's entries; with -d, the paths themselves.

## M

### `members`

Who is in a container: an album's members by its rules, or a directory's media.

<small>reads only</small>

```text
members <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | The container. |

```bash
members /archive/albums/Exempelalbum_2019
members /archive/tags/segling
```

With `JSON_OUTPUT=1`: every member's path, node id and, for a member held by a link, the link; with a type's own command (members-\<type>), also which member stands for a folded group.

### `metrics-sampler`

Sample EiN's own resources, storage and workload into /var/logs/metrics, and the machine's readings into its device /dev/\<hostname> (long-running)

<small>administrators only · changes things</small>

```text
metrics-sampler [--interval=<string>]
```

| Option | What it does |
| --- | --- |
| `--interval=<string>` | Seconds between ticks (default: shortest series cadence) |

### `mime`

Show stored, extension-based and content-sniffed mimetype of a node.

<small>reads only</small>

```text
mime <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

### `mkbuf`

Create a buffer node.

<small>changes things</small>

```text
mkbuf
```

```bash
mkbuf /tmp/exempelbuffert
```

With `JSON_OUTPUT=1`: nothing; the buffer node is created.

### `mkdir`

Create a directory node (-p to create parents)

<small>changes things</small>

```text
mkdir
```

```bash
mkdir -p /archive/albums/Nytt_Exempelalbum/files
```

With `JSON_OUTPUT=1`: nothing; the directory is created.

### `mkfile`

Create an empty text file node (what touch does elsewhere)

<small>changes things</small>

```text
mkfile <target>
```

| Argument | What it is |
| --- | --- |
| `<target>` | VFS path for the new file. |

```bash
mkfile /home/exempel/anteckning.txt
```

With `JSON_OUTPUT=1`: nothing; an empty text file node is created.

### `mklog`

Create a log node.

<small>changes things</small>

```text
mklog [--routing-keys=<string>] [--retention=<string>] <target>
```

| Argument | What it is |
| --- | --- |
| `<target>` | VFS path for the log node. |

| Option | What it does |
| --- | --- |
| `--routing-keys=<string>`, `-k` | Comma-separated routing keys to bind to. |
| `--retention=<string>`, `-r` | Retention policy (default: forever, e.g. 7 day, 100 entries) |

### `mknode`

Create new or ensure node.

<small>changes things</small>

```text
mknode [-p] [-t <string>] [--under=<string>] [--tier=<string>] [--as=<string>] [--an=<number>] [--aj=<string>] [--al=<string>] [-m <string>] [-o <string>] [-g <string>] <path>...
```

| Argument | What it is |
| --- | --- |
| `<path>...` | node path to create; repeatable. |

| Option | What it does |
| --- | --- |
| `-p` | if the path already exists, do nothing. |
| `-t <string>` | type of node to make, required. |
| `--under=<string>` | existing node the path must sit under; bounds what -p may create. |
| `--tier=<string>` | storage tier for a file's bytes: safe, volatile or db; `tier-move` changes it later. |
| `--as=<string>` | set attribute as string. |
| `--an=<number>` | set attribute as number. |
| `--aj=<string>` | set attribute as JSON. |
| `--al=<string>` | set attribute as comma-separated list. |
| `-m <string>` | mode to set. |
| `-o <string>` | owner as uid or user name. |
| `-g <string>` | group as gid or group name. |

### `mkpool`

Create a pool node.

<small>changes things</small>

```text
mkpool [--aging-seconds=<string>] [--aging-boost=<string>] [--aging-max=<string>] [--lease-ms=<string>] [--max-attempts=<string>] <target>
```

| Argument | What it is |
| --- | --- |
| `<target>` | VFS path for the pool node. |

| Option | What it does |
| --- | --- |
| `--aging-seconds=<string>`, `-a` | Queue age per aging step (0 disables aging) |
| `--aging-boost=<string>`, `-b` | Effective-priority points per aging step. |
| `--aging-max=<string>`, `-m` | Total aging cap; keep below the gap between priority lanes. |
| `--lease-ms=<string>`, `-l` | Default lease duration in ms. |
| `--max-attempts=<string>`, `-n` | Default attempts before a job fails. |

### `mkqueue`

Create a queue node.

<small>changes things</small>

```text
mkqueue [--routing-keys=<string>] <target>
```

| Argument | What it is |
| --- | --- |
| `<target>` | VFS path for the queue node. |

| Option | What it does |
| --- | --- |
| `--routing-keys=<string>`, `-k` | Comma-separated routing keys to bind to. |

### `mkrouter`

Create a router node.

<small>changes things</small>

```text
mkrouter [--routing-key=<string>] <target>
```

| Argument | What it is |
| --- | --- |
| `<target>` | VFS path for the router node. |

| Option | What it does |
| --- | --- |
| `--routing-key=<string>`, `-k` | Routing key for fan-out broadcasting (required) |

### `mod`

Module management.

```text
mod <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `mod-cache`

Pre-fetch a module's TypeScript command dependencies.

<small>administrators only · changes things</small>

```text
mod-cache <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Module name (directory name under /modules) |

### `mod-changelog`

An installed module's commits, newest first, from what an update would install down past the one installed, each with its release tags; marked which is installed and which an update brings.

<small>reads only</small>

```text
mod-changelog [--limit=<number>] <module>
```

| Argument | What it is |
| --- | --- |
| `<module>` | The installed module. |

| Option | What it does |
| --- | --- |
| `--limit=<number>` | How many commits at most; 50 when not given, at most 500. |

### `mod-groups`

Say which groups a module is kept to, or keep it to some groups, or make it everyone's again.

<small>administrators only · reads only</small>

```text
mod-groups [--everyone] <name> <group>...
```

| Argument | What it is |
| --- | --- |
| `<name>` | The module. |
| `<group>...` | Keep it to these groups: on their PATH and in their navigation alone, its commands refused to anyone else. |

| Option | What it does |
| --- | --- |
| `--everyone` | Make it everyone's again. |

```bash
mod groups archive
mod groups archive family friends
mod groups archive --everyone
```

With `JSON_OUTPUT=1`: The module and the groups it is kept to, none when it is everyone's.

### `mod-info`

Show module information.

<small>reads only</small>

```text
mod-info <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Module name. |

### `mod-install`

Install modules from their repositories, or update them, with the dependencies they lack, and set them up: one install at a time, which goes on when the session ends.

<small>administrators only · changes things</small>

```text
mod-install [--force] [--missing] [--groups=<string>] [--no-setup] [--background] <module>...
```

| Argument | What it is |
| --- | --- |
| `<module>...` | A published module by name (archive), or its repository (https://github.com/einhq/module-archive), either with @branch, @tag or @commit (its id whole, or its first seven characters or more); without one, its newest release (v\<version> tag) that this core can run, or its default branch when it has none. Several are one change: the ranges between them are judged as they will be once all are installed. |

| Option | What it does |
| --- | --- |
| `--force` | Fetch again what is installed at the same commit, and update even when an installed module does not accept the new version. |
| `--missing` | Install only modules not installed, or installed at a release this core cannot run, leaving any other installed one as it is without asking its forge. |
| `--groups=<string>` | Keep the modules named to these groups, comma-separated, as mod groups does; the dependencies it installs with them are everyone's. |
| `--no-setup` | Put the modules in place without setting them up or starting their services, as boot does before its own mod setup --all. |
| `--background` | Start the install and return at once; mod status says how far it has got. |

### `mod-list`

List installed modules, those kept to groups only for their members and administrators.

<small>reads only</small>

```text
mod-list [--long]
```

| Option | What it does |
| --- | --- |
| `--long` | Show detailed information. |

### `mod-outdated`

The installed modules with a newer release, or a newer commit of the branch or tag they were installed from, than the one installed, those this EiN cannot run, and the ones a newer EiN would leave out.

<small>reads only</small>

```text
mod-outdated [--core=<string>] <names>...
```

| Argument | What it is |
| --- | --- |
| `<names>...` | Modules to check; every module mod install fetched when none. |

| Option | What it does |
| --- | --- |
| `--core=<string>` | The release of EiN to check the installed modules against, or for an administrator a tag, branch or commit too; EiN's newest release when it is newer than this one, without it. |

### `mod-remove`

Uninstall a module.

<small>administrators only · changes things</small>

```text
mod-remove [--force] <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Module name. |

| Option | What it does |
| --- | --- |
| `--force` | Skip confirmation prompt. |

### `mod-search`

The published modules: each module-* repository of the module sources (CFG_MODULE_SOURCES), with its version and whether it is installed.

<small>reads only</small>

```text
mod-search <words>...
```

| Argument | What it is |
| --- | --- |
| `<words>...` | Words the name or description must hold. |

### `mod-setup`

Set up a module already in the modules directory.

<small>administrators only · changes things</small>

```text
mod-setup <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Module name (directory name under /modules), or --all for every module in dependency order. |

### `mod-status`

Say how far the module install running now has got, or what the last one came to.

<small>reads only</small>

```text
mod-status [--follow]
```

| Option | What it does |
| --- | --- |
| `--follow` | Say what the install says until it ends, and exit as it does. |

### `mount`

Mount a filesystem.

<small>changes things</small>

```text
mount [--save] [--replace] [--saved] [--check] [-a] [--wait=<number>] <path> <type> <options>
```

| Argument | What it is |
| --- | --- |
| `<path>` | mount point, made as a directory when it is missing. |
| `<type>` | type: memory, pg, filesystem, command, sftp. |
| `<options>` | k=v,... — any: readonly, noaudit (paths, separated by `:`, whose writes the audit trail skips), nopublish (its events reach no queue, so no pipeline or service bound to one sees them); sftp: host, port, user, path, key (identity file), hostkey (SHA256:… to pin), legacy (also SHA-1 algorithms, for a server too old for others), uid, gid (who owns everything in it; the administrator unless set), groups (separated by `:`: they may read everything in the mount, and their admins may change it as well, whatever the permissions on the server), read and write (groups that may read everything, or change it as well; with any of the three, nobody else but its owner and the administrator may) |

| Option | What it does |
| --- | --- |
| `--save` | also record the mount in /etc/fstab, so boot mounts it again. |
| `--replace` | put an sftp mount in the place of the one there, which stays when the new one cannot connect. |
| `--saved` | when listing, also the mounts in /etc/fstab that are not mounted; in JSON mode with the options saved there (administrator) |
| `--check` | when listing, ask each mount and say which do not answer (administrator) |
| `-a` | mount every /etc/fstab entry not mounted yet. |
| `--wait=<number>` | for pg: try again for up to this many seconds while PostgreSQL does not answer (default 0) |

```bash
mount
mount --save /mnt/nas sftp "host=nas.local,user=anna,path=/srv/photos"
mount /mnt/backup sftp "host=backup.example.com,port=2222,key=/home/admin/.ssh/backup,readonly"
mount --save /mnt/films sftp "host=nas.local,user=anna,path=/srv/films,groups=family:friends"
mount -a
```

### `mv`

Move or rename files and directories, re-pointing the softlinks at each moved path or anywhere under it (and a relation link’s peerLink with them)

<small>changes things</small>

```text
mv [--no-clobber] [--no-relink] <source> <dest>
```

| Argument | What it is |
| --- | --- |
| `<source>` | the files or directories to move; several go into DEST, which must exist. |
| `<dest>` | destination: an existing node that is not a file to move into, or the new path of a single source, replacing a file there. |

| Option | What it does |
| --- | --- |
| `--no-clobber` | Do not overwrite an existing file - fails if destination already exists (-n) |
| `--no-relink` | Leave the softlinks that point at or under each moved source on its old path. |

```bash
mv /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg /archive/albums/Exempelalbum_2019/files/nytt_namn.jpg
mv /home/anna/staging/files/inbox/upload-2026-10-16 /home/anna/staging/files/scans/
```

With `JSON_OUTPUT=1`: in JSON mode, MvAnswer: how many sources moved, how many softlinks were re-pointed, and each source that did not move with why. Exits non-zero only when no source moved.

## N

### `news`

What has been added lately, newest first, from every news-* command on PATH.

<small>reads only</small>

```text
news [--limit=<number>]
```

| Option | What it does |
| --- | --- |
| `--limit=<number>` | entries returned, across all providers (default 8) |

```bash
news
news --limit 20
```

With `JSON_OUTPUT=1`: the newest entries of every news-* provider together: when, what, who did it, the node it is about, which provider, and the route that draws it.

### `nohup`

run a command detached, immune to shell hang-up, logging to /var/logs/jobs.

<small>changes things</small>

```text
nohup <command>
```

| Argument | What it is |
| --- | --- |
| `<command>` | the command (and args) to run detached. |

## O

### `onthisday`

What the archive has from a calendar day (MM-DD, default today) in earlier years, from every onthisday-* command on PATH.

<small>reads only</small>

```text
onthisday [--limit=<string>] [<day>]
```

| Argument | What it is |
| --- | --- |
| `[<day>]` | day as MM-DD (default today in EiN's time zone) |

| Option | What it does |
| --- | --- |
| `--limit=<string>` | entries returned across all providers, or all of them (default 8) |

```bash
onthisday
onthisday 06-21 --limit 20
onthisday --limit all
```

With `JSON_OUTPUT=1`: the entries of every onthisday-* provider, newest year first: the year, what, the node it is about, which provider, and the route that draws it.

## P

### `parse-search`

A search's words read as filters — subjects, an area, years, kinds — by the command CFG_SEARCH_PARSER names, or as words when it names none.

<small>reads only</small>

```text
parse-search [--rules] <words>...
```

| Argument | What it is |
| --- | --- |
| `<words>...` | What was typed into the search box. |

| Option | What it does |
| --- | --- |
| `--rules` | The parser's fast pass only, without its model. |

### `path-follower`

Have paths written into files, as a dashboard's cards and an automation's folders are, follow the nodes that are moved (long-running)

<small>administrators only · changes things</small>

```text
path-follower
```

### `path-moved`

Have what people wrote into files by path, such as a dashboard's cards and an automation's folders, follow a node that was moved: each module's moved-* command writes the new path in its own files. The path-follower service runs it after every move; run it yourself for one made while that was stopped or before EiN did this. A path that still leads somewhere is left as it is.

<small>administrators only · changes things</small>

```text
path-moved <from> [<to>]
```

| Argument | What it is |
| --- | --- |
| `<from>` | the path the node had; or - to read moves from stdin, a line of JSON for each: {"from": "…", "to": "…"}. |
| `[<to>]` | the path it has now. |

```bash
path-moved /archive/albums/Sommar_2020 /archive/albums/Sommaren_I_Exempelby
```

With `JSON_OUTPUT=1`: PathMovedAnswer: followed, the modules whose command ran, and warnings, what they said and which of them failed.

### `pipeline`

Manage pipelines.

```text
pipeline <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `pipeline-cancel`

Cancel a running pipeline.

<small>administrators only · changes things</small>

```text
pipeline-cancel <id>
```

| Argument | What it is |
| --- | --- |
| `<id>` | Instance ID. |

### `pipeline-define`

Register a pipeline definition from a YAML file.

<small>administrators only · changes things</small>

```text
pipeline-define <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Path to pipeline YAML file. |

### `pipeline-engine`

Run the pipeline engine (long-running)

<small>administrators only · changes things</small>

```text
pipeline-engine
```

### `pipeline-heal`

Rerun failed instances after a growing wait, and mark those that keep failing for a person.

<small>administrators only · reads only</small>

```text
pipeline-heal [--apply] [--now] [--limit=<number>]
```

| Option | What it does |
| --- | --- |
| `--apply` | Rerun and mark (default is a dry run) |
| `--now` | Skip the waits: the cause is known to have passed. |
| `--limit=<number>` | Failed instances to look at, oldest first (default 500) |

### `pipeline-instances`

List pipeline instances — running, failed or completed — newest first.

<small>reads only</small>

```text
pipeline-instances [-s <string>] [--limit=<string>] [--after=<string>] [<name>]
```

| Argument | What it is |
| --- | --- |
| `[<name>]` | Pipeline name (optional, repeatable) |

| Option | What it does |
| --- | --- |
| `-s <string>` | Filter by status. |
| `--limit=<string>` | Page size (default 100) |
| `--after=<string>` | Keyset cursor from a previous page (\<startedAt>:\<id>) |

### `pipeline-list`

List pipeline definitions.

<small>reads only</small>

```text
pipeline-list
```

### `pipeline-overview`

Pipeline workload summary: instance counts (running, failed, completed), queue depths, active instances, completion rate, and the pool kinds held because a service their steps call cannot run them.

<small>reads only</small>

```text
pipeline-overview
```

### `pipeline-prune`

Remove completed and cancelled pipeline instances; failed ones only when asked.

<small>administrators only · changes things</small>

```text
pipeline-prune [-s <string>] [--all] [--keep=<string>] [--max=<string>] [--older-than=<string>] [--budget=<string>] [<name>]
```

| Argument | What it is |
| --- | --- |
| `[<name>]` | Pipeline name (optional; all if omitted) |

| Option | What it does |
| --- | --- |
| `-s <string>` | Only remove instances with this status, such as failed. |
| `--all` | Remove all instances, failed and running too (cancels first) |
| `--keep=<string>` | Retention cap: keep this many newest per pipeline, remove the rest. |
| `--max=<string>` | Stop after removing this many per pipeline (with --keep or --older-than) |
| `--older-than=<string>` | Retention by age: remove those completed longer ago than this, e.g. 30d. |
| `--budget=<string>` | Stop starting new pages after this long, e.g. 15m (with --keep or --older-than) |

### `pipeline-remove`

Remove pipeline instances (cancels running ones first)

<small>administrators only · changes things</small>

```text
pipeline-remove [-f] <id>
```

| Argument | What it is |
| --- | --- |
| `<id>` | Instance ID(s) |

| Option | What it does |
| --- | --- |
| `-f` | Ignore instances that are not found. |

### `pipeline-repair`

Return instances marked terminal while still holding unfinished steps to running.

<small>administrators only · reads only</small>

```text
pipeline-repair [--apply]
```

| Option | What it does |
| --- | --- |
| `--apply` | Perform the repair (default is a dry run) |

### `pipeline-rerun`

Rerun pipeline(s) from the current definition, replacing the old instance.

<small>administrators only · changes things</small>

```text
pipeline-rerun <id>
```

| Argument | What it is |
| --- | --- |
| `<id>` | Instance ID(s) |

### `pipeline-restart`

Restart a failed pipeline (re-queue failed steps)

<small>administrators only · changes things</small>

```text
pipeline-restart <id>
```

| Argument | What it is |
| --- | --- |
| `<id>` | Instance ID. |

### `pipeline-start`

Manually start a pipeline.

<small>administrators only · changes things</small>

```text
pipeline-start [--var=<string>] <name> <path>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Pipeline name. |
| `<path>` | Target path to process. |

| Option | What it does |
| --- | --- |
| `--var=<string>` | Override a declared variable for this run: NAME=VALUE (repeatable) |

### `pipeline-status`

Show pipeline instance status.

<small>reads only</small>

```text
pipeline-status <id>
```

| Argument | What it is |
| --- | --- |
| `<id>` | Instance ID. |

### `pipeline-step-restart`

Run one pipeline step again: a failed or skipped one, or a running one, which is stopped first.

<small>administrators only · changes things</small>

```text
pipeline-step-restart <id> <step>
```

| Argument | What it is |
| --- | --- |
| `<id>` | Instance ID. |
| `<step>` | Step name. |

### `pipeline-undefine`

Remove a pipeline definition, and cancel its running instances.

<small>administrators only · changes things</small>

```text
pipeline-undefine <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Pipeline name to undefine. |

### `pipeline-worker`

Run a pool worker (long-running)

<small>administrators only · changes things</small>

```text
pipeline-worker [--pool=<path>] [--capacity=<string>] [--kind=<string>] [--reserve-kind=<string>] [--reserve-capacity=<string>] [--kind-quantum=<number>] [--lease=<number>] [--name=<string>] [--concurrency=<number>] [--env=<string>] [--pass-on] [--while=<string>] [--while-every=<number>]
```

| Option | What it does |
| --- | --- |
| `--pool=<path>` | Pool node path to claim from. |
| `--capacity=<string>` | Capacity offered to the pool, key=number (repeatable) |
| `--kind=<string>` | Only claim these job kinds (repeatable) |
| `--reserve-kind=<string>` | Prefer these kinds within reserved capacity (repeatable) |
| `--reserve-capacity=<string>` | Soft capacity reservation, key=number (repeatable) |
| `--kind-quantum=<number>` | Batch by kind: drain one kind for this many ms before rotating (default 0, off) |
| `--lease=<number>` | Lease duration in ms (default 60000) |
| `--name=<string>` | What pool-stat and the dashboard call this worker (default: the service it runs as) |
| `--concurrency=<number>` | Upper bound on concurrent jobs (default 1) |
| `--env=<string>` | A variable every step runs with, NAME=value (repeatable) |
| `--pass-on` | A step that could not run yet (exit 75) goes straight back to the pool for another worker, and its kind rests in this one. |
| `--while=<string>` | A command asked every --while-every seconds; the worker stops, handing its jobs back, once it fails. |
| `--while-every=<number>` | How often --while is asked, in seconds (default 60) |

### `pool`

Manage work pools.

```text
pool <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `pool-add`

Add a job to a pool.

<small>administrators only · changes things</small>

```text
pool-add [--kind=<string>] [--priority=<string>] [--requires=<string>] [--params=<string>] [--key=<string>] [--exclusive=<string>] [--attempts=<string>] [--delay=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Pool node path. |

| Option | What it does |
| --- | --- |
| `--kind=<string>` | Capability class the job needs (required) |
| `--priority=<string>` | Higher runs first (default 0) |
| `--requires=<string>` | Resource vector, key=number (repeatable or comma-separated) |
| `--params=<string>` | JSON payload handed to the worker. |
| `--key=<string>` | Dedup key; re-adding a live one updates it instead of duplicating. |
| `--exclusive=<string>` | Mutex class; one claimed job per class at a time. |
| `--attempts=<string>` | Attempts before the job fails. |
| `--delay=<string>` | Hold the job back this long (e.g. 30s, 5m) |

### `pool-cancel`

Cancel pending or claimed jobs.

<small>administrators only · changes things</small>

```text
pool-cancel [--job=<string>] [--key=<string>] [--prefix=<string>] [--kind=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Pool node path. |

| Option | What it does |
| --- | --- |
| `--job=<string>` | Cancel one job by id. |
| `--key=<string>` | Cancel the job with this dedup key. |
| `--prefix=<string>` | Cancel every job whose dedup key starts with this. |
| `--kind=<string>` | Cancel every job of this kind. |

### `pool-claim`

Claim the best matching job from a pool under a lease.

<small>administrators only · changes things</small>

```text
pool-claim [--owner=<string>] [--offer=<string>] [--kind=<string>] [--lease=<string>] [--wait] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Pool node path. |

| Option | What it does |
| --- | --- |
| `--owner=<string>` | Lease owner (default derives from the session) |
| `--offer=<string>` | Available capacity, key=number (repeatable or comma-separated) |
| `--kind=<string>` | Only consider these kinds (repeatable) |
| `--lease=<string>` | Lease duration (default 30s) |
| `--wait` | Block until a job is claimable. |

### `pool-list`

List jobs in a pool.

<small>reads only</small>

```text
pool-list [--state=<string>] [--kind=<string>] [--limit=<string>] [--after=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Pool node path. |

| Option | What it does |
| --- | --- |
| `--state=<string>` | Filter by state (comma-separated) |
| `--kind=<string>` | Filter by kind. |
| `--limit=<string>` | Page size (default 100) |
| `--after=<string>` | Keyset cursor from a previous page (job id) |

### `pool-purge`

Delete finished jobs so a pool does not grow without bound.

<small>administrators only · changes things</small>

```text
pool-purge [--state=<string>] [--older-than=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Pool node path. |

| Option | What it does |
| --- | --- |
| `--state=<string>` | States to drop (default done,failed,cancelled) |
| `--older-than=<string>` | Only drop jobs finished longer ago than this (e.g. 7d) |

### `pool-retry`

Return failed or cancelled jobs to the pool with a clean attempt count.

<small>administrators only · changes things</small>

```text
pool-retry [--job=<string>] [--key=<string>] [--prefix=<string>] [--kind=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Pool node path. |

| Option | What it does |
| --- | --- |
| `--job=<string>` | Retry one job by id. |
| `--key=<string>` | Retry the job with this dedup key. |
| `--prefix=<string>` | Retry every job whose dedup key starts with this. |
| `--kind=<string>` | Retry every job of this kind. |

### `pool-stat`

Show a pool backlog, job counts, policy and throughput per job kind; every pool without a path.

<small>reads only</small>

```text
pool-stat [<path>]
```

| Argument | What it is |
| --- | --- |
| `[<path>]` | Pool node path (default: every pool) |

### `pool-wake`

Try resting job kinds again now, every resting kind without a name.

<small>administrators only · changes things</small>

```text
pool-wake [<kind>...]
```

| Argument | What it is |
| --- | --- |
| `[<kind>...]` | Job kind to wake (repeatable) |

### `position-get`

Where nodes are: each path's name, type and the shape of its position (a location's, a picture's GPS)

<small>reads only</small>

```text
position-get <path>...
```

| Argument | What it is |
| --- | --- |
| `<path>...` | the nodes, or position nodes themselves. |

```bash
position-get /archive/locations/Exempelviken /archive/albums/Sommar/files/IMG_0001.jpg
```

With `JSON_OUTPUT=1`: nodes: one per path, in order — path, name, type and position (lat, lng, and radius or polygon) when it has one; error for a path that cannot be read.

### `position-set`

Set the shape of a position node (point, circle or polygon), making the node when it is missing.

<small>changes things</small>

```text
position-set [--lat=<string>] [--lng=<string>] [--radius=<string>] [--polygon=<string>] [--clear] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path of the position node, such as \<location>/position. |

| Option | What it does |
| --- | --- |
| `--lat=<string>` | latitude of the center point. |
| `--lng=<string>` | longitude of the center point. |
| `--radius=<string>` | circle radius in meters. |
| `--polygon=<string>` | polygon ring as JSON: [{"lat":..,"lng":..},...]. |
| `--clear` | clear the stored shape. |

### `props`

Display node properties.

<small>reads only</small>

```text
props [-L] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

| Option | What it does |
| --- | --- |
| `-L` | do not follow symbolic links. |

### `ps`

List the commands running now: pid, user, shell, how long, and the command line. Admin sees everyone's, a member their own, and a visitor only its own session's.

<small>reads only</small>

```text
ps [--user=<user>]
```

| Option | What it does |
| --- | --- |
| `--user=<user>` | Only this user's commands (-u) |

```bash
ps
ps --user anna
```

With `JSON_OUTPUT=1`: One row per running command, oldest first.

## Q

### `queue-dead`

List the entries a queue set aside after their delivery attempts, or retry or drop them.

<small>reads only</small>

```text
queue-dead [--retry] [--drop] [--id=<string>] [-n <string>] [--limit=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Queue node path. |

| Option | What it does |
| --- | --- |
| `--retry` | put them back in line with no attempts spent. |
| `--drop` | delete them. |
| `--id=<string>` | only this entry, with --retry or --drop (repeatable) |
| `-n <string>` | how many entries to list (default 10) |
| `--limit=<string>` | how many entries to list (default 10) |

```bash
queue-dead /var/queues/archive-bridge
queue-dead --retry /var/queues/archive-bridge
queue-dead --drop --id 42 /var/queues/archive-bridge
```

With `JSON_OUTPUT=1`: the dead-lettered entries: id, attempts, created, dead, routing key and data; in JSON mode { items }. With --retry or --drop, how many were settled; in JSON mode { ok, settled }.

### `queue-peek`

List the next entries of a queue without consuming them.

<small>reads only</small>

```text
queue-peek [-n <string>] [--limit=<string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | Queue node path. |

| Option | What it does |
| --- | --- |
| `-n <string>` | how many entries, from the front (default 10) |
| `--limit=<string>` | how many entries, from the front (default 10) |

```bash
queue-peek -n 20 /var/queues/pipeline-engine
```

With `JSON_OUTPUT=1`: the next entries in delivery order: id, state (ready or in-flight), attempts, created, routing key and data; in JSON mode { items }.

## R

### `reach-check`

Check stored reach against a walk of each path, for a sample of nodes and every account.

<small>reads only</small>

```text
reach-check [--sample=<string>]
```

| Option | What it does |
| --- | --- |
| `--sample=<string>` | how many nodes to judge (default 2000) |

### `relate`

Create a bidirectional relation between two nodes.

<small>changes things</small>

```text
relate [--reverse=<string>] <a> <b> <label>
```

| Argument | What it is |
| --- | --- |
| `<a>` | first node. |
| `<b>` | second node. |
| `<label>` | relation label (both sides unless --reverse) |

| Option | What it does |
| --- | --- |
| `--reverse=<string>` | label for the b -> a side (default: same as label) |

### `relations-guard`

Remove reciprocal relation links when one side is deleted (long-running)

<small>administrators only · changes things</small>

```text
relations-guard
```

### `renditions`

The renditions made of every picture, video and recording, by role, from /etc/renditions.yaml.

<small>reads only</small>

```text
renditions
```

```bash
renditions
JSON_OUTPUT=1 renditions
```

With `JSON_OUTPUT=1`: each role: its section (image, video, audio, storyboard), its name, its file and its settings; in JSON the table by section and role.

### `repairs`

List what mends data an earlier release stored wrong, which EiN runs by itself once after an update, run one now, or leave one be.

<small>administrators only · reads only</small>

```text
repairs <subcommand> [<name>]
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | list \| run \| skip. |
| `[<name>]` | the repair, as list names it (core/hidden); run without one runs those that are due. |

```bash
repairs list
repairs run core/hidden
repairs skip core/hidden
```

With `JSON_OUTPUT=1`: each repair, with its state: waiting, running, done, asks (yours to decide on, with how much there is), failed or skipped, and since when.

### `resolve-id`

Resolve node ID to path.

<small>reads only</small>

```text
resolve-id <id>
```

| Argument | What it is |
| --- | --- |
| `<id>` | id of node. |

### `restore-check`

After a restore of the database onto files of a later moment: find the stored files that have no node, the files whose bytes are on another storage tier, gone or damaged, and those written since.

<small>administrators only · reads only</small>

```text
restore-check [--apply] [--to=<path>] [-v]
```

| Option | What it does |
| --- | --- |
| `--apply` | Put the files without a node in the folder of `--to`, and record what the ones written since hold and where the moved ones are (default is a dry run) |
| `--to=<path>` | With `--apply`, the folder for the files without a node, made for the owner of the folder it is in when it is not there. |
| `-v` | Name each stored file without a node too. |

```bash
restore-check
restore-check --apply --to /home/helen/staging/files/inbox/restored
```

With `JSON_OUTPUT=1`: how many files it looked at, the paths of those whose bytes are on the other of the safe and the volatile tier, gone, damaged or written since, and how many stored files have no node. Those are named by the day they came and their id, since their names went with the database. A file in a trash is not looked at.

### `rev`

Reverse lines character-wise.

<small>reads only</small>

```text
rev <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<FILE>...` | files to reverse, one after the other (stdin if omitted, or for -) |

### `rm`

Remove (delete) files or directories.

<small>changes things</small>

```text
rm [-r] [-f] [-d] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | node(s) to remove. |

| Option | What it does |
| --- | --- |
| `-r` | remove nodes and their contents recursively. |
| `-f` | ignore nonexistent nodes and arguments. |
| `-d` | remove empty directories (what rm without -r already does) |

```bash
rm /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
rm -r /archive/albums/Tomt_Exempelalbum
```

With `JSON_OUTPUT=1`: nothing.

### `rmdir`

Remove empty directories.

<small>changes things</small>

```text
rmdir [-p] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | empty directory node(s) to remove. |

| Option | What it does |
| --- | --- |
| `-p` | also remove each parent the path names, as each becomes empty. |

```bash
rmdir /home/exempel/tomt
rmdir -p /home/exempel/utkast/2019/juni
```

With `JSON_OUTPUT=1`: nothing.

### `runas`

Run a command line as another account, with only that account's rights and settings: for a service doing work on someone's behalf.

<small>administrators only · changes things</small>

```text
runas <user> <line>
```

| Argument | What it is |
| --- | --- |
| `<user>` | the account, by its username or uid. |
| `<line>` | the command line, as one argument or as its words. |

```bash
runas anna 'ls ~'
runas anna touch /home/anna/note.txt
```

## S

### `scp`

Copy files between EiN and another machine over SSH (members of group ssh)

<small>changes things</small>

```text
scp [-r] [-p] [-q] [-B] [-P <number>] [-i <path>] [-F <path>] [-o <string>] <source>... <target>
```

| Argument | What it is |
| --- | --- |
| `<source>...` | files to copy: EiN paths, or [user@]host:path. |
| `<target>` | where to: an EiN path, or [user@]host:path. |

| Option | What it does |
| --- | --- |
| `-r` | copy directories recursively. |
| `-p` | keep modes and modification times. |
| `-q` | no progress meter. |
| `-B` | batch mode: never ask for passwords or passphrases. |
| `-P <number>` | port (default 22) |
| `-i <path>` | identity file. |
| `-F <path>` | config file (default ~/.ssh/config; none: no file) |
| `-o <string>` | ssh option, e.g. StrictHostKeyChecking=accept-new. |

```bash
scp anna@nas.local:photos/sailboat.jpg "/archive/albums/Summer 2020/"
scp "anna@nas.local:photos/*.jpg" "/archive/albums/Summer 2020/"
scp -r "/archive/albums/Summer 2020" anna@nas.local:backup/
```

With `JSON_OUTPUT=1`: nothing; 1 when any file failed.

### `search`

Faceted search over content: text, time, region, kind, tags, subjects (people, locations, devices) and containers.

<small>reads only</small>

```text
search [-l <number>] [--limit=<number>] [--kind=<string>] [--tag=<string>] [--from=<string>] [--to=<string>] [--occasion=<string>] [--after=<string>] [--before=<string>] [--creator=<string>] [--subject=<string>] [--subject-name=<string>] [--under=<path>] [--include-stacked] [--within=<path>] [--include-unlisted=<path>] [--undated] [--hidden] [--missing=<string>] [--has=<string>] [--like=<path>] [--bbox=<string>] [--circle=<string>] [--polygon=<string>] [--sort=<string>] [--at=<string>] [--facets] [--group-by=<string>] [--layout] [--cursor=<string>] [--above=<string>] [--max-scan=<number>] [--fields=<string>] [--attrs=<string>] [--spread=<number>] [<query>]
```

| Argument | What it is |
| --- | --- |
| `[<query>]` | search query text (optional). A year or date among the words (sailing 2011) is a time window, not words. A name that carries the window's one date, typed so or given as both --from and --to, is found though it has no date of its own: the album 'Autumn trip 2014' for 'autumn trip 2014'. |

| Option | What it does |
| --- | --- |
| `-l <number>` | page size (default 60, max 200) |
| `--limit=<number>` | page size (default 60, max 200) |
| `--kind=<string>` | content kind, comma-separated: photo, video, audio, document, or a node type (album, person, location, …) |
| `--tag=<string>` | filter by label (repeatable, intersected) |
| `--from=<string>` | taken at/after this date (2020, 2020-05, 2020-05-01) |
| `--to=<string>` | taken before this date, exclusive (--to 2000 includes all of 2000) |
| `--occasion=<string>` | taken on a holiday's days, every year of --from/--to (or every year): midsummer, midsommar, easter, påsk, christmas, jul, new-year, nyår, walpurgis, valborg, national-day, nationaldagen, lucia. |
| `--after=<string>` | alias for --from. |
| `--before=<string>` | alias for --to. |
| `--creator=<string>` | media created (uploaded or imported) by a user, by name or uid. |
| `--subject=<string>` | media a subject has, as \<kind>:\<slug or path> (person:Anna_Exempel, location:…, camera:…) or a path; any kind a subject-\<kind> command answers for (repeatable, intersected). For a town or country use --bbox from location-region. |
| `--subject-name=<string>` | media of any subject of a kind whose name matches, as \<kind>:\<words> (person:anna); repeatable groups intersect. |
| `--under=<path>` | media held by one album or directory (its own level; softlink members followed) |
| `--include-stacked` | with --under, include hidden stack members (internal aggregate mode) |
| `--within=<path>` | media anywhere in the tree under this directory, at any depth; by time, with the undated after the dated when there is no date window. Inside an unlisted tree (staging) it lists what the library's searches leave out. |
| `--include-unlisted=<path>` | a directory in an unlisted tree (staging) to list as well, the rest of the tree still left out (repeatable) |
| `--undated` | only media with no capture time, in the order it arrived. |
| `--hidden` | only hidden media, which shows only while hidden things show (hidden on) |
| `--missing=<string>` | only what lacks this attr, dotted for a nested one (duplicate.deferred); repeatable, each must be missing. Quick on an attr core or a module keeps statistics on (labels, damage); on another one it may read the whole library. |
| `--has=<string>` | only what holds this value in an attr, as \<attr>=\<value>: the attr is the value, or a list holding it (labels=sea); repeatable, each must hold. Quick on an attr core or a module indexes (labels, damage); on another one it may read the whole library. |
| `--like=<path>` | rank by how much each picture looks like this photo or video (more like this), or like a label's tag directory (/archive/tags/\<label>, by its model), instead of by words; the other filters still narrow it. |
| `--bbox=<string>` | region as north,south,east,west. |
| `--circle=<string>` | region as lat,lng,radiusMeters. |
| `--polygon=<string>` | region as "lat,lng;lat,lng;lat,lng". |
| `--sort=<string>` | score \| time \| -time \| name (default: score with a query, name for timeless kinds, -time otherwise) |
| `--at=<string>` | start the page at this date (2020, 2020-05, 2020-05-01); needs a time sort. |
| `--facets` | answer with per-year, per-month, per-kind and per-label counts instead of results. |
| `--group-by=<string>` | answer with the groups holding the matches, counted and dated, instead of results: the nearest ancestors of these node types (album), or the subjects of these kinds the matches have (person: who is in them, and how many of them show someone nobody has named) |
| `--layout` | answer with one compact complete layout index for a container or a subject (JSON only) |
| `--cursor=<string>` | resume token from a previous page (a position, for --subject/--under) |
| `--above=<string>` | the page ending just above this resume token — walking up a time-ordered browse. |
| `--max-scan=<number>` | candidates to examine before giving up (default 5000); store-counted and materialized facets are exact regardless. |
| `--fields=<string>` | extra fields to include: description, cover (the path of an album's, a person's or another thing's cover picture), channels (a text hit's rank in each channel that found it), derivatives (with --layout: whether each file has renditions yet) |
| `--attrs=<string>` | attrs of each match to include, comma-separated, a nested one dotted (born,died or autoAlbum.timeStart) |
| `--spread=<number>` | that many matches spread evenly over the whole answer, in its order, instead of its first page: a long album or a camera's years at a glance. Over a container, a subject, a label or a time order. |

```bash
search segelbåt --kind photo
search --subject person:Anna_Exempel --subject person:Bo_Exempel --kind photo --sort -time
search --subject-name 'person:anna' --kind video
search --bbox=$(location-region Exempelstad --bbox-only) --from 2007 --to 2007
search --occasion midsummer --from 1995 --to 2000
search --subject person:Anna_Exempel --group-by album
search --under /archive/albums/Exempelalbum --group-by person
search --like /archive/albums/Exempelalbum/files/IMG_0001.jpg --subject person:Anna_Exempel
search --within /home/anna/staging/files --sort time
search --within /home/anna/staging/files --undated --facets
search --within /home/anna/staging/files --missing duplicate.deferred
search --has labels=sea --kind photo
search --under /archive/albums/Exempelalbum --kind photo,video --sort time --spread 10
search Exempel --kind person --fields cover --attrs born,died
```

With `JSON_OUTPUT=1`: a page of matching media, each with its path, name and date; with --group-by the albums (or other containers) holding the matches, or the people in them, instead, counted and dated; with --facets per-year, per-kind and per-label counts.

### `search-device`

Search devices by label, name, make, model or serial number.

<small>reads only</small>

```text
search-device [--kinds] [--limit=<number>] <query>...
```

| Argument | What it is |
| --- | --- |
| `<query>...` | the words to look for. |

| Option | What it does |
| --- | --- |
| `--kinds` | print the content kinds this provider can return, and exit. |
| `--limit=<number>` | at most this many (default 10) |

```bash
search-device 'hall plug'
```

With `JSON_OUTPUT=1`: SearchProviderResponse: the matching devices you may see, best first.

### `sed`

Stream editor for filtering and transforming text.

<small>reads only</small>

```text
sed [-n] [-e <string>] [-E] [-r] [-i] <SCRIPT> <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<SCRIPT>` | sed script (e.g. s/foo/bar/g); omit when using -e. |
| `<FILE>...` | files to process (reads from stdin if omitted) |

| Option | What it does |
| --- | --- |
| `-n` | suppress automatic printing of pattern space. |
| `-e <string>` | add the script to the commands to be executed (repeatable) |
| `-E` | use extended regular expressions (patterns are JS regex) |
| `-r` | alias for -E. |
| `-i` | edit each FILE in place instead of printing it; a suffix attached to it (-i.bak) keeps the original under its name and that suffix. |

```bash
sed -n '/christmas/p' ~/notes.md
sed -i 's/Exempel/Exempelsson/g' ~/notes.md
sed -i.bak '/^#/d' ~/list.txt
```

### `seq`

Print a sequence of numbers.

<small>reads only</small>

```text
seq [-s <string>] [-w] <LAST> <FIRST LAST> <FIRST INCREMENT LAST>
```

| Argument | What it is |
| --- | --- |
| `<LAST>` | print numbers from 1 to LAST. |
| `<FIRST LAST>` | print numbers from FIRST to LAST. |
| `<FIRST INCREMENT LAST>` | print numbers from FIRST to LAST with INCREMENT. |

| Option | What it does |
| --- | --- |
| `-s <string>` | use STRING to separate numbers (default: newline) |
| `-w` | equalize width by padding with leading zeroes. |

### `service`

Manage system services.

```text
service <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `service-add`

Add a service by linking to a service script directory.

<small>administrators only · changes things</small>

```text
service-add <name> <path>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Service name. |
| `<path>` | Path to service script directory (must contain start.sh) |

### `service-disable`

Disable a service: EiN no longer starts it, and one that waits to be restarted is stopped.

<small>administrators only · changes things</small>

```text
service-disable <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Service name. |

### `service-enable`

Enable a service.

<small>administrators only · changes things</small>

```text
service-enable <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Service name. |

### `service-list`

List services, with the module that ships each and how often it has restarted.

<small>reads only</small>

```text
service-list [--detail]
```

| Option | What it does |
| --- | --- |
| `--detail` | Also ask each running service for its own status line (its declared statusCommand) |

### `service-remove`

Remove a service.

<small>administrators only · changes things</small>

```text
service-remove <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Service name. |

### `service-restart`

Restart a service.

<small>administrators only · changes things</small>

```text
service-restart <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Service name. |

### `service-start`

Start a service.

<small>administrators only · changes things</small>

```text
service-start <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Service name. |

### `service-start-all`

Start all enabled services.

<small>administrators only · changes things</small>

```text
service-start-all
```

### `service-status`

Show service status.

<small>reads only</small>

```text
service-status <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Service name. |

### `service-stop`

Stop a service.

<small>administrators only · changes things</small>

```text
service-stop <name>
```

| Argument | What it is |
| --- | --- |
| `<name>` | Service name. |

### `service-stop-all`

Stop all running services.

<small>administrators only · changes things</small>

```text
service-stop-all
```

### `session-reap`

Remove session and tty nodes left behind by dead shells.

<small>administrators only · changes things</small>

```text
session-reap [--path=<string>] [--max=<string>] [--stale=<string>] [--dry-run]
```

| Option | What it does |
| --- | --- |
| `--path=<string>` | Sessions directory (default /var/sessions) |
| `--max=<string>` | Stop after removing this many nodes (default 1000) |
| `--stale=<string>` | Age at which an unstamped session is collectable (default 24h) |
| `--dry-run` | Report what would be removed without removing it. |

### `sftp-ls`

List a folder of another machine over SFTP (members of group ssh)

<small>changes things</small>

```text
sftp-ls [--dirs] [-B] [-P <number>] [-i <path>] [-F <path>] [-o <string>] [--hostkey=<string>] [--legacy] <folder>
```

| Argument | What it is |
| --- | --- |
| `<folder>` | [user@]host[:path]; without a path, the remote user's home. |

| Option | What it does |
| --- | --- |
| `--dirs` | folders only, and links to folders. |
| `-B` | batch mode: never ask for passwords or passphrases. |
| `-P <number>` | port (default 22) |
| `-i <path>` | identity file. |
| `-F <path>` | config file (default ~/.ssh/config; none: no file) |
| `-o <string>` | ssh option, e.g. StrictHostKeyChecking=accept-new. |
| `--hostkey=<string>` | accept exactly this host key (SHA256:…), whatever known_hosts says. |
| `--legacy` | also offer SHA-1 algorithms, for a server too old for others. |

```bash
sftp-ls anna@nas.local
sftp-ls --dirs anna@nas.local:/srv
```

With `JSON_OUTPUT=1`: a name a line, a folder with / after it; JSON mode: { path, entries: [{ name, type, size? }] }, path being the absolute one.

### `sh`

Run a script in a shell of its own, in POSIX mode.

<small>changes things</small>

```text
sh [-c] [-s] [-e] [-o <string>] [<script>] [<argument>]
```

| Argument | What it is |
| --- | --- |
| `[<script>]` | with -c the script itself, else the file it is in; from stdin if omitted. |
| `[<argument>]` | the script's $1, $2 and on; with -c the first is its $0. |

| Option | What it does |
| --- | --- |
| `-c` | run the first argument as the script. |
| `-s` | read the script from stdin, every argument being one of its own. |
| `-e` | end at the first command that fails; the other letters of set work too (-u, -x, -n) |
| `-o <string>` | turn on an option of set by its name, such as pipefail. |

```bash
sh -c 'echo "$1"' sh hello
sh -e ~/sweep.sh
```

### `share-link`

Make, list, change and turn off links that open a node without signing in.

<small>visitors too · reads only</small>

```text
share-link [--expires=<string>] [--never] [--as=<user>] [--page=<string>] [--sockets] [--session] <subcommand> <target> [<to>]
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | create \| list \| set \| move \| remove \| open \| reap. |
| `<target>` | create and list: the node; set, move and remove: the link id; open: the token. |
| `[<to>]` | move: the node the link is to open instead. |

| Option | What it does |
| --- | --- |
| `--expires=<string>` | create and set: when the link stops working, a date or epoch ms (default: 30 days) |
| `--never` | create and set: the link does not expire. |
| `--as=<user>` | create: the link shows things as this account sees them, read-only, for a screen that never signs in (yours, or for an administrator one that is not an administrator's) |
| `--page=<string>` | create: the page of the Web UI the link opens, in place of the one the node's type or folder has (/games/\<module>/\<game>) |
| `--sockets` | create: whoever holds the link may also connect to the socket nodes under what it opens, as you, to take part in something live there (a game's servers) |
| `--session` | open: act as the link in the whole session, not just this shell. |

```bash
share-link create /archive/albums/Exempelalbum
share-link create /archive/dashboards/Kitchen.yaml --as display --never
share-link create /groups/family/game --page /games --sockets
share-link list /archive/albums/Exempelalbum
share-link move 0123456789abcdef '/archive/documents/2025/Kestrel Mutual/policy.pdf'
share-link remove 0123456789abcdef
```

With `JSON_OUTPUT=1`: create: the link and how many nodes it reached (ShareLinkCreated); list: ShareLink[]; set and move: ShareLink; open: what it opens (ShareLinkOpened).

### `show-as`

Run a command line showing things as one of your groups sees them: only what that group may read, and you too, and no writes. For a slideshow or a cast that leaves out what the group was never given. With --session, the whole sign-in shows things so until --off, which asks for your password.

<small>reads only</small>

```text
show-as [--session] [--off] [--password=<string>] [<group>] [<line>]
```

| Argument | What it is |
| --- | --- |
| `[<group>]` | one of your groups, not admin. |
| `[<line>]` | the command line, as one argument or as its words; none with --session. |

| Option | What it does |
| --- | --- |
| `--session` | show things as the group in the session's sign-in, every page and terminal of it, until --off; without a group, say which it shows things as. |
| `--off` | show everything you may see again, after entering your password. |
| `--password=<string>` | with --off: your own password, or - to read it from stdin; prompts if not given. |

```bash
show-as family ls /albums
show-as family stream-page '/slideshow?under=/albums/summer&slideshow=screen'
show-as family stream-file /albums/summer/IMG_0042.jpg
show-as --session family
show-as --off --session
```

### `sleep`

Delay for a specified amount of time.

<small>reads only</small>

```text
sleep <seconds>
```

| Argument | What it is |
| --- | --- |
| `<seconds>` | number of seconds to sleep. |

### `sort`

Sort lines of text.

<small>reads only</small>

```text
sort [-r] [-n] [-u] [-k <string>] [-t <string>] <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<FILE>...` | files whose lines are sorted together (stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-r` | reverse the result of comparisons. |
| `-n` | compare according to string numerical value. |
| `-u` | output only unique lines. |
| `-k <string>` | sort by a key field (e.g., -k2) |
| `-t <string>` | use SEP as field separator. |

### `ssh`

Log in to another machine or run a command there (members of group ssh)

<small>changes things</small>

```text
ssh [-p <number>] [-l <string>] [-i <path>] [-F <path>] [-o <string>] [-t] [-T] [-q] <destination> <command>...
```

| Argument | What it is |
| --- | --- |
| `<destination>` | [user@]host, or a Host from ~/.ssh/config. |
| `<command>...` | command to run there instead of a shell. |

| Option | What it does |
| --- | --- |
| `-p <number>` | port (default 22) |
| `-l <string>` | remote user (default: your EiN user) |
| `-i <path>` | identity file (default: ~/.ssh/id_ed25519, id_ecdsa, id_rsa) |
| `-F <path>` | config file (default ~/.ssh/config; none: no file) |
| `-o <string>` | HostName, Port, User, IdentityFile, StrictHostKeyChecking, BatchMode, ConnectTimeout, ServerAliveInterval, PasswordAuthentication; the same keywords are read from ~/.ssh/config. |
| `-t` | allocate a terminal for a command (-tt: even without one here) |
| `-T` | never allocate a terminal. |
| `-q` | quiet. |

```bash
ssh anna@nas.local
ssh -p 2222 backup.example.com
ssh nas.local 'df -h'
ssh -o StrictHostKeyChecking=accept-new anna@nas.local uptime
```

With `JSON_OUTPUT=1`: the remote exit status; 255 when the connection fails.

### `ssh-copy-id`

Install your public key in another machine's authorized_keys (members of group ssh)

<small>changes things</small>

```text
ssh-copy-id [-i <path>] [-p <number>] [-o <string>] [-F <path>] [--password=<string>] [--hostkey=<string>] [--legacy] [-f] [-n] <destination>
```

| Argument | What it is |
| --- | --- |
| `<destination>` | [user@]host. |

| Option | What it does |
| --- | --- |
| `-i <path>` | public key file (default: first of ~/.ssh/id_ed25519.pub, id_ecdsa.pub, id_rsa.pub) |
| `-p <number>` | port (default 22) |
| `-o <string>` | ssh option, e.g. StrictHostKeyChecking=accept-new. |
| `-F <path>` | config file (default ~/.ssh/config; none: no file) |
| `--password=<string>` | the remote user's password, instead of asking for it; - reads it from stdin. |
| `--hostkey=<string>` | accept exactly this host key (SHA256:…), whatever known_hosts says. |
| `--legacy` | also offer SHA-1 algorithms, for a server too old for others. |
| `-f` | add the key even if it is already there. |
| `-n` | only show what would be added. |

```bash
ssh-copy-id anna@nas.local
ssh-copy-id -i ~/.ssh/id_rsa.pub -p 2222 anna@backup.example.com
```

With `JSON_OUTPUT=1`: nothing; JSON mode: { ok, added }.

### `ssh-keygen`

Make an SSH key pair in ~/.ssh, show a fingerprint (-l) or forget a host key (-R)

<small>changes things</small>

```text
ssh-keygen [-t <string>] [-b <number>] [-f <path>] [-C <string>] [-N <string>] [-q] [-l] [-y] [-R <string>]
```

| Option | What it does |
| --- | --- |
| `-t <string>` | key type: ed25519 (default), ecdsa, rsa. |
| `-b <number>` | bits: RSA 3072 (default) or more, ECDSA 256/384/521. |
| `-f <path>` | key file (default ~/.ssh/id_\<type>) |
| `-C <string>` | comment (default \<user>@ein) |
| `-N <string>` | passphrase; asked for when omitted at a terminal. |
| `-q` | quiet. |
| `-l` | show the key file's fingerprint instead. |
| `-y` | print the public key of a private key file. |
| `-R <string>` | remove a host ([host]:port off port 22) from known_hosts. |

```bash
ssh-keygen
ssh-keygen -t rsa -b 4096 -C "backup key"
ssh-keygen -l -f ~/.ssh/id_ed25519.pub
ssh-keygen -R nas.local
```

With `JSON_OUTPUT=1`: nothing; with -l the key size, fingerprint, comment and type.

### `ssh-keyscan`

Show another machine's host key, as a line for known_hosts or as its fingerprint (members of group ssh)

<small>reads only</small>

```text
ssh-keyscan [-p <number>] [-T <number>] [-l] <host>
```

| Argument | What it is |
| --- | --- |
| `<host>` | the machine. |

| Option | What it does |
| --- | --- |
| `-p <number>` | port (default 22) |
| `-T <number>` | seconds to wait for it (default 15) |
| `-l` | the fingerprint, as hostkey= of an sftp mount takes it. |

```bash
ssh-keyscan nas.local
ssh-keyscan -l -p 2222 backup.example.com
```

With `JSON_OUTPUT=1`: a known_hosts line; JSON mode: { host, port, type, fingerprint, line, legacy? }, legacy when the server has only SHA-1 algorithms.

### `ssh-server`

Start an SSH server.

<small>administrators only · changes things</small>

```text
ssh-server [--port=<string>]
```

| Option | What it does |
| --- | --- |
| `--port=<string>` | port to use. |

### `star`

Bookmark nodes as softlinks in $HOME/stars (star \<path>..., star -d \<path>..., star [list])

<small>reads only</small>

```text
star [-d] <path>...
```

| Argument | What it is |
| --- | --- |
| `<path>...` | nodes to star/unstar, or "list". |

| Option | What it does |
| --- | --- |
| `-d` | remove the star. |

### `stat`

Display file or node status.

<small>reads only</small>

```text
stat [-L] [--reached] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to node. |

| Option | What it does |
| --- | --- |
| `-L` | do not follow symbolic links. |
| `--reached` | add `reached`: who it is shared with, as far as the folders it is in let them get to it. |

```bash
stat /archive/albums/Exempelalbum_2019/files/IMG_0007.jpg
```

With `JSON_OUTPUT=1`: the node's type, size, mode, owner and times.

### `stats-overview`

Per-type archive growth: nodes and bytes added by year and month.

<small>reads only</small>

```text
stats-overview
```

### `stream-file`

A recording, video or picture for a screen near the browser to fetch, as the caller: by the command CFG_FILE_STREAMER names; renew it to keep it.

<small>reads only</small>

```text
stream-file [--renew=<string>] [--stop=<string>] [<path>]
```

| Argument | What it is |
| --- | --- |
| `[<path>]` | The recording, video or picture. |

| Option | What it does |
| --- | --- |
| `--renew=<string>` | keep what an earlier stream-file made, by its id, five minutes more. |
| `--stop=<string>` | let go of what an earlier stream-file made, by its id. |

```bash
stream-file /media/2024/boat.mp4
stream-file --renew near-3f2a9c0d1e4b5a6c
```

With `JSON_OUTPUT=1`: id (for --renew and --stop), url (a path read without signing in until it is let go of), type, title, and captions (its transcript, read the same way) when there is one.

### `stream-page`

A page of EiN as live video, as the caller sees it, for a screen near the browser: by the command CFG_PAGE_STREAMER names.

<small>reads only</small>

```text
stream-page [--press] [--state] [--message] <route>
```

| Argument | What it is |
| --- | --- |
| `<route>` | The page's route, such as /dashboard-wall/Kitchen; with --press, --state or --message, the stream's id and what follows. |

| Option | What it does |
| --- | --- |
| `--press` | press keys in a page streamed so: --press \<id> \<key>..., by the command CFG_PAGE_CONTROL names. |
| `--state` | what a page streamed so says it shows: --state \<id>. |
| `--message` | hand a page streamed so a message: --message \<id> '{"seek":80}'. |

```bash
stream-page /dashboard-wall/Kitchen
stream-page '/slideshow?q=sailboat&slideshow=screen'
stream-page --press page-3f2a9c41d07b5e18 ArrowRight
stream-page --state page-3f2a9c41d07b5e18
stream-page --message page-3f2a9c41d07b5e18 '{"seek":80}'
```

With `JSON_OUTPUT=1`: id: the stream's, for --press, --state and --message; path: its stream nodes \<path>.mp4 and \<path>.ts, the caller's; remote: the MP4 for a screen near a browser; hls: the live HLS playlist; live: the endless MP4 for a Cast screen, where the command makes one; those three without signing in, until nobody has read it for a while. --press, --message: ok. --state: what the page says it shows (title, path, kind, position, media with time, duration and paused), or null.

### `supervisor`

The services beside EiN, which the supervisor installs, updates and removes.

```text
supervisor <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `supervisor-install`

Have the supervisor install a service beside EiN: the media service, the language model, the devices sidecar or the address lookup server.

<small>administrators only · changes things</small>

```text
supervisor-install <service> [<region>]
```

| Argument | What it is |
| --- | --- |
| `<service>` | ems, llm, devices or nominatim. |
| `[<region>]` | The region whose map nominatim holds, by its path on https://download.geofabrik.de, such as europe/sweden; for an installed one, the region it is to have instead. The others take none. |

```bash
supervisor install ems
supervisor install nominatim europe/sweden
```

### `supervisor-remove`

Have the supervisor take a service beside EiN out again: its container goes, its image and its data stay on the machine.

<small>administrators only · changes things</small>

```text
supervisor-remove <service>
```

| Argument | What it is |
| --- | --- |
| `<service>` | ems, llm, devices or nominatim. |

```bash
supervisor remove llm
```

### `supervisor-status`

The services beside EiN, as the supervisor that installs and updates them sees them.

<small>administrators only · reads only</small>

```text
supervisor-status
```

### `supervisor-update`

Have the supervisor update services beside EiN now, EiN among them; every one with a newer release when none is named.

<small>administrators only · changes things</small>

```text
supervisor-update <services>...
```

| Argument | What it is |
| --- | --- |
| `<services>...` | core, db, ems, llm, devices, nominatim or supervisor. |

```bash
supervisor update
supervisor update core db
```

### `system-info`

Which instance this is: host name, uptime, core's version and commit, the module API, each module's commit, the bundled documentation's commit, the PostgreSQL and Deno versions, and its time zone.

<small>reads only</small>

```text
system-info
```

## T

### `tail`

Output the last part of files, logs, or stdin (with -f to follow)

<small>reads only</small>

```text
tail [-n <string>] [-c <string>] [-f] [<path>]
```

| Argument | What it is |
| --- | --- |
| `[<path>]` | log/file/blob node to read (stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-n <string>` | output the last NUM lines, or use +NUM for starting at line NUM (-NUM works too) |
| `-c <string>` | output the last NUM bytes, or use +NUM for starting at byte NUM; the bytes as they are, so a binary file can be cut. |
| `-f` | follow: keep the output live as the log/file grows. |

### `tar`

List (-t) or expand (-x) a tar archive, gzip-compressed or not, streaming each entry. Expanding refuses an archive with an entry that would land outside the directory, or whose files would not leave a tenth of their size free. A softlink below the directory is not followed. A file already there at its entry’s size is left as it is, so a run that stopped can be run again. Softlinks and hard links are made as links; devices and fifos are not expanded.

<small>reads only</small>

```text
tar [-x] [-t] [-f <path>] [-z] [-C <path>] [--strip-components=<number>] [-O] [-v] [--overwrite] [<member>...]
```

| Argument | What it is |
| --- | --- |
| `[<member>...]` | an entry to list or expand, with everything under it (default: all of them) |

| Option | What it does |
| --- | --- |
| `-x` | expand the archive. |
| `-t` | list what the archive holds. |
| `-f <path>` | the archive, - for stdin (default: stdin) |
| `-z` | the archive is gzip-compressed (known by its first bytes without it too) |
| `-C <path>` | the directory to expand into, made if missing (default: the current one) |
| `--strip-components=<number>` | drop this many leading names from each entry’s path; an entry with no more is passed over. |
| `-O` | with -x, write the files’ bytes to stdout instead of expanding them. |
| `-v` | name each entry as it is expanded; with -t, list mode, size and time too. |
| `--overwrite` | write over a file or link already there. |

```bash
tar -xzf /home/anna/downloads/game-1.2.tar.gz -C /home/anna/games
tar -tvf /home/anna/downloads/backup.tar
tail -c +5469 /home/anna/downloads/installer.gz.sh | tar -xz -C /home/anna/game --strip-components 1 data/levels
```

With `JSON_OUTPUT=1`: with -x in JSON mode, TarAnswer: the files, directories, links and bytes written, the ones left as they were, and each entry not expanded with why; with -t, a TarListEntry per entry. Exits non-zero when any entry was not expanded or a name given matched none.

### `tier-move`

Move the bytes of files to another storage tier: safe (the originals), volatile (what can be made again, and a backup may leave out) or db (small files, in the database). A file keeps its id, links, history and content.

<small>administrators only · changes things</small>

```text
tier-move [--to=<string>] [-r] [-n] [--shared] [-v] <path>...
```

| Argument | What it is |
| --- | --- |
| `<path>...` | The files to move. |

| Option | What it does |
| --- | --- |
| `--to=<string>` | The tier to move them to: safe, volatile or db. |
| `-r` | Move the files in and below each path too. |
| `-n` | Dry run: say what would be moved. |
| `--shared` | Move also a file whose bytes have other names on the disk, such as an album folder's, which keep the bytes they have, and one whose stored file is a link to bytes kept elsewhere, which stay there. |
| `-v` | Name each file moved. |

```bash
tier-move --to db -n -r /etc
tier-move --to safe /home/anna/boat.jpg
```

With `JSON_OUTPUT=1`: how many files were moved and their bytes, and how many were there already, were left, and failed. It fails when any was left or failed.

### `tier-rename`

Store the storage tier of files that an earlier release stored as 'disk' as 'safe', the name that tier has now.

<small>administrators only · reads only</small>

```text
tier-rename [--apply]
```

| Option | What it does |
| --- | --- |
| `--apply` | Store it (default is a dry run) |

```bash
tier-rename
tier-rename --apply
```

With `JSON_OUTPUT=1`: how many files had the old name. Either name is read as the same tier, and no content moves.

### `tier-repair`

Put versions and renditions that nothing makes again on the safe tier with the originals: ones copied by an earlier release, moved from their file, or whose frozen mark an earlier release lifted.

<small>administrators only · reads only</small>

```text
tier-repair [--apply] [-v]
```

| Option | What it does |
| --- | --- |
| `--apply` | Move them (default is a dry run) |
| `-v` | Name each file. |

```bash
tier-repair -v
tier-repair --apply
```

With `JSON_OUTPUT=1`: how many files it looked at, how many were on the volatile tier and their bytes, how many were on the safe tier without saying so, and how many failed. A dry run does not read the files, so one with other bytes than its own fails only with `--apply`. A file in a trash is left out: run it again after restoring one.

### `top`

Watch the system live: CPU graph, memory and event-loop lag, disks, pipeline work, running commands, sessions, services and recent problems. Keys: q quits, arrows scroll, s sorts, + and - change the interval, p pauses.

<small>reads only</small>

```text
top [-d <number>] [-n <number>]
```

| Option | What it does |
| --- | --- |
| `-d <number>` | Seconds between updates (default 2) |
| `-n <number>` | Write this many frames one after another and stop, as without a terminal. |

```bash
top
top -d 5
```

### `tr`

Translate or delete characters.

<small>reads only</small>

```text
tr [-d] [-s] [-c] <SET1> <SET2>
```

| Argument | What it is |
| --- | --- |
| `<SET1>` | set of characters to translate from. |
| `<SET2>` | set of characters to translate to. |

| Option | What it does |
| --- | --- |
| `-d` | delete characters in SET1. |
| `-s` | squeeze repeated characters in last operand. |
| `-c` | use complement of SET1. |

### `trash`

Move nodes into the reader's trash, alone or as one batch, list it, restore entries, or empty it.

<small>changes things</small>

```text
trash [--batch=<string>] [--label=<string>] [--limit=<number>] [--older-than=<number>] [--all] <subcommand> <items>...
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | put \| list \| restore \| empty. |
| `<items>...` | put: paths to trash, at most 2000; restore and empty: entry ids, batch ids, or \<batch>/\<entry> for one entry of a batch. |

| Option | What it does |
| --- | --- |
| `--batch=<string>` | put: into one batch, the one with this id or, with no id, a new one (at most 2000 entries) |
| `--label=<string>` | put: what the batch is called in the trash. |
| `--limit=<number>` | restore: at most this many entries of each batch named. |
| `--older-than=<number>` | empty: only entries trashed more than this many days ago. |
| `--all` | empty: every user's trash (administrators) |

```bash
trash put /archive/albums/Exempelalbum/files/IMG_0001.jpg
trash put --batch --label 'Copies of a sailboat' /archive/albums/Exempelalbum/files/IMG_0002.jpg /archive/albums/Exempelalbum/files/IMG_0003.jpg
trash list
trash restore 01J9Z8Q4R7XKD3V5B2N6M0PA1C --limit 500
trash empty --older-than 30
```

With `JSON_OUTPUT=1`: put: the entries made and their batch (TrashPutResult); list: TrashEntry[], a batch as one row; restore: where each went, and what is left of the batches named (TrashRestoreResult); empty: how many were removed.

### `truncate`

Truncate an associated resource of a node if it has one.

<small>changes things</small>

```text
truncate [-s <string>] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | path to truncate. |

| Option | What it does |
| --- | --- |
| `-s <string>` | size to truncate to (default: 0) |

## U

### `ui-build`

Bundle modules' pages into /var/cache/ui for the Web UI to load, unless unchanged since the last build, and write the installation's third-party notices there.

<small>changes things</small>

```text
ui-build [--all] <module>...
```

| Argument | What it is |
| --- | --- |
| `<module>...` | Module to build; repeatable. |

| Option | What it does |
| --- | --- |
| `--all` | Every installed module with pages, and forget the bundles of those gone. |

### `ui-icons`

Tabler icons by name, as SVG markup, for the Web UI.

<small>reads only</small>

```text
ui-icons <name>...
```

| Argument | What it is |
| --- | --- |
| `<name>...` | Icon name: map-pin, heart-filled. |

### `ui-nav`

The Web UI's sidebar, top bar, panels, map styles and map layers for the caller, from every module's entries and the administrator's, the caller's groups' and the user's changes.

<small>reads only</small>

```text
ui-nav
```

### `ui-notice`

The administrator's note to whoever opens EiN, which the sign-in page and Home show: the first paragraph of /etc/ui/notice.md.

<small>visitors too · reads only</small>

```text
ui-notice
```

### `uniq`

Report or omit repeated lines.

<small>reads only</small>

```text
uniq [-c] [-d] [-u] [-i] [<INPUT>]
```

| Argument | What it is |
| --- | --- |
| `[<INPUT>]` | file to read (stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-c` | prefix lines by the number of occurrences. |
| `-d` | only print duplicate lines. |
| `-u` | only print unique lines. |
| `-i` | ignore differences in case when comparing. |

### `unmount`

Unmount a filesystem.

<small>administrators only · changes things</small>

```text
unmount [--save] <path>
```

| Argument | What it is |
| --- | --- |
| `<path>` | mount point. |

| Option | What it does |
| --- | --- |
| `--save` | also remove the mount from /etc/fstab, mounted or not. |

### `unrelate`

Remove a bidirectional relation (both sides)

<small>changes things</small>

```text
unrelate <a> <b> <label>
```

| Argument | What it is |
| --- | --- |
| `<a>` | relation link path, or first node. |
| `<b>` | second node (with label) |
| `<label>` | relation label. |

### `unzip`

Expand a zip archive into a directory, streaming each entry. Refuses an archive with an entry that would land outside the directory, or whose files would not leave a tenth of their size free. A softlink below the directory is not followed: the entries through it fail. A file already there at its entry’s size is left as it is, so a run that stopped can be run again.

<small>changes things</small>

```text
unzip [-d <path>] [-n] [-o] [--as-upload] <archive>
```

| Argument | What it is |
| --- | --- |
| `<archive>` | the zip to expand. |

| Option | What it does |
| --- | --- |
| `-d <path>` | the directory to expand into, made if missing (default: the current one) |
| `-n` | never write over an existing file (the default) |
| `-o` | write over an existing file. |
| `--as-upload` | take the files for the upload the archive came in: one of a type /etc/frozen-uploads lists is frozen, as an upload of it would be. |

```bash
unzip -d /home/anna/staging/files/inbox /home/anna/staging/files/inbox/takeout-001.zip
unzip --as-upload -d /home/anna/staging/files/inbox /home/anna/staging/files/inbox/takeout-001.zip
```

With `JSON_OUTPUT=1`: in JSON mode, UnzipAnswer: the files, directories and bytes written, the files left as they were, and each entry not expanded with why. Exits non-zero when any entry was not expanded.

### `user`

Manage users.

```text
user <subcommand>
```

| Argument | What it is |
| --- | --- |
| `<subcommand>` | Subcommand to run. |

### `user-create`

Create a user account and its home with its own group (an existing group of its name when that group's gid is free as a uid) and link it into its own and its other groups.

<small>administrators only · changes things</small>

```text
user-create [--uid=<string>] [--title=<string>] [--email=<string>] [--description=<string>] [--groups=<string>] <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | name of the user to create: lower-case letters, digits and . _ -, starting with a letter or _. |

| Option | What it does |
| --- | --- |
| `--uid=<string>` | numeric user ID. |
| `--title=<string>` | display title for the user. |
| `--email=<string>` | e-mail address, which signs in like the username; no other account may have it. |
| `--description=<string>` | description of the user. |
| `--groups=<string>` | comma-separated groups to add it to besides its own; empty for none (default CFG_DEFAULT_USER_GROUPS) |

### `user-delete`

Delete a user account, its home, its own group, and its open sessions; what it owned goes to another user and its name is kept for what it made, or with --unused it goes only when nothing outside it names it.

<small>administrators only · changes things</small>

```text
user-delete [--to=<user>] [--unused] [--force] <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | username to delete. |

| Option | What it does |
| --- | --- |
| `--to=<user>` | user that takes over the nodes it owned (default admin) |
| `--unused` | delete only when nothing outside the account names it: no node it owns, made or changed, no ACL, audit or access-log record, no share link; its home may hold directories only. |
| `--force` | force deletion even if errors occur. |

### `user-disable`

Disable a user account and end its open sessions; a home that holds nothing but directories is removed.

<small>administrators only · changes things</small>

```text
user-disable <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | username to disable. |

### `user-elevate`

Make this shell an administrator's, or with --session the whole sign-in, for a member of the sudo group, after entering the password again.

<small>changes things</small>

```text
user-elevate [--password=<string>] [--session] [--off]
```

| Option | What it does |
| --- | --- |
| `--password=<string>` | your own password, or - to read it from stdin; prompts if not given. |
| `--session` | the session's sign-in, every page and terminal of it, not just this shell's. |
| `--off` | make the shell, or with --session the sign-in, no longer an administrator's. |

### `user-enable`

Enable a disabled user account, making its home again when disabling removed it.

<small>administrators only · changes things</small>

```text
user-enable <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | username to enable. |

### `user-exists`

Check if a user account exists.

<small>reads only</small>

```text
user-exists <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | username to check. |

### `user-groups`

List groups a user belongs to, as a member or an admin of each.

<small>reads only</small>

```text
user-groups <user>
```

| Argument | What it is |
| --- | --- |
| `<user>` | user to list groups for. |

### `user-id`

Print user and group IDs.

<small>reads only</small>

```text
user-id [--uid=<string>]
```

| Option | What it does |
| --- | --- |
| `--uid=<string>` | show identity for specified uid. |

### `user-info`

Display user account information.

<small>reads only</small>

```text
user-info <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | username to look up. |

### `user-invite`

An account's sign-in link, with which its person chooses their own password at /invite/\<token>: shown, made new (--new) or taken away (--off); for an administrator.

<small>reads only</small>

```text
user-invite [--new] [--days=<string>] [--off] <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | the account. |

| Option | What it does |
| --- | --- |
| `--new` | make a new link; one sent before stops working. |
| `--days=<string>` | with --new: how many days it works, 1 to 90 (default 7) |
| `--off` | take the link away. |

```bash
user-invite anna --new
user-invite anna
user-invite anna --off
```

With `JSON_OUTPUT=1`: UserInvite.

### `user-invite-accept`

Which account a sign-in link is for, and with --password, choose its password with it, which spends the link, ends the account's other sign-ins and signs in.

<small>visitors too · reads only</small>

```text
user-invite-accept [--password=<string>] [--session] <token>
```

| Argument | What it is |
| --- | --- |
| `<token>` | the token after /invite/ in the link. |

| Option | What it does |
| --- | --- |
| `--password=<string>` | the account's new password, as --password=\<p>, or --password=- to read it from stdin. |
| `--session` | sign in the whole session, not just this shell. |

```bash
user-invite-accept AbCdEfGhIjKlMnOpQrStUv
user-invite-accept AbCdEfGhIjKlMnOpQrStUv --password=- --session
```

With `JSON_OUTPUT=1`: UserInviteAccepted.

### `user-list`

List the user accounts; as JSON with each one's primary group, e-mail address, description, person and built-in role, and for an administrator whether a password is set.

<small>reads only</small>

```text
user-list [--inactive] [--active] [--former]
```

| Option | What it does |
| --- | --- |
| `--inactive` | show only inactive users. |
| `--active` | show only active users. |
| `--former` | list the deleted accounts whose names are kept for what they made, instead of the accounts. |

### `user-passwd`

Change user password; the account's other sign-ins end.

<small>changes things</small>

```text
user-passwd [--username=<user>] [--old-password=<string>] [--new-password=<string>] <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | username to change password for. |

| Option | What it does |
| --- | --- |
| `--username=<user>` | username (alternative to positional) |
| `--old-password=<string>` | current password, or - to read it from stdin's first line: required but for an administrator, and checked whenever given. |
| `--new-password=<string>` | new password to set, or - to read it from stdin's next line. |

### `user-rename`

Change an account's username: its home, its own group, its memberships, the links to them, the settings that name it and what modules keep by its name follow, what it owns and made stays its own, and its open sessions end.

<small>administrators only · changes things</small>

```text
user-rename <username> <new-username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | the account. |
| `<new-username>` | its new username, which no account or group has. |

```bash
user-rename helen helen.okafor
```

### `user-resolve`

Resolve username to UID or vice versa.

<small>reads only</small>

```text
user-resolve <uid_or_username>
```

| Argument | What it is |
| --- | --- |
| `<uid_or_username>` | uid (numeric) or username to resolve. |

### `user-set-primary-group`

Set a user's primary group.

<small>administrators only · changes things</small>

```text
user-set-primary-group <user> <group>
```

| Argument | What it is |
| --- | --- |
| `<user>` | user to change primary group for. |
| `<group>` | new primary group. |

### `user-update`

Update an account's display name, description and (an administrator only) e-mail address; anyone may update their own name and description.

<small>changes things</small>

```text
user-update [--name=<string>] [--email=<string>] [--description=<string>] <username>
```

| Argument | What it is |
| --- | --- |
| `<username>` | username to update. |

| Option | What it does |
| --- | --- |
| `--name=<string>` | set the display name, which cannot be empty. |
| `--email=<string>` | set the e-mail address, which signs in like the username; empty to remove it. |
| `--description=<string>` | set description. |

### `user-whoami`

Print the current username.

<small>visitors too · reads only</small>

```text
user-whoami
```

### `uuid`

Generate a random UUID.

<small>reads only</small>

```text
uuid
```

## V

### `volatile-check`

Find the renditions and other files made from others whose bytes are gone from the volatile tier, and mark them to be made again.

<small>changes things</small>

```text
volatile-check [-n] [--if-due] [-v]
```

| Option | What it does |
| --- | --- |
| `-n` | Dry run: count them without marking them. |
| `--if-due` | Only when the last whole check is more than a week old, the folder has no record of one, or a file was marked since. |
| `-v` | Name each file found. |

```bash
volatile-check -n
volatile-check -v
```

With `JSON_OUTPUT=1`: how many files it asked about and how many had lost their bytes; those are empty nodes marked `lostAt` until they are made again or their bytes are back.

## W

### `wc`

Print newline, word, and byte counts of files or stdin.

<small>reads only</small>

```text
wc [-c] [-m] [-l] [-w] <FILE>...
```

| Argument | What it is |
| --- | --- |
| `<FILE>...` | files to count, each on a line of its own and then a total (stdin if omitted, or for -) |

| Option | What it does |
| --- | --- |
| `-c` | print the byte counts. |
| `-m` | print the character counts. |
| `-l` | print the newline counts. |
| `-w` | print the word counts. |

```bash
wc -l /archive/albums/Exempelalbum_2019/files/notes.txt
```

With `JSON_OUTPUT=1`: the counts asked for, then the file name; a total line when there are several files.

### `who`

List who is signed in: each SSH login, terminal and Web UI connection, the address it connects from, its idle time and what it runs. Admin sees everyone's, a member their own, and a visitor only its own session's.

<small>reads only</small>

```text
who
```

```bash
who
```

With `JSON_OUTPUT=1`: One row per open session, oldest first.

### `words-repair`

Keep the note, tags and comments on what an earlier release moved in among the documents with its folder from whoever is not signed in, a share link to it included, as those on the folder are; everyone with an account reads them as before.

<small>administrators only · reads only</small>

```text
words-repair [--apply] [-v]
```

| Option | What it does |
| --- | --- |
| `--apply` | Keep them (default is a dry run) |
| `-v` | Name each file and folder. |

```bash
words-repair -v
words-repair --apply
```

With `JSON_OUTPUT=1`: how many such folders it looked in, how many files and folders in them it closed, how many of those are files, and how many failed. What has a hard link elsewhere is left out.

### `www`

Manage active Web UI.

<small>reads only</small>

```text
www <command> [<name>]
```

| Argument | What it is |
| --- | --- |
| `<command>` | Command: list, active, set, reset. |
| `[<name>]` | UI name to set as default. |

## X

### `xargs`

Run a command with the items read from stdin as its arguments, as GNU xargs does: as many per run as fit, or -n per run, or one input line per run with -L, or once per line with -I replacing a string in the command. Items are separated by blanks and newlines, with quotes and backslashes as GNU has them; -0 and -d split on one character instead. The command reads an empty stdin, or the terminal with -o; with no command it is echo. -P runs several at once, -p asks before each run. Exits 123 when a run failed, 124 when one exited 255, 125 when one was killed, 126 or 127 when one could not run.

<small>reads only</small>

```text
xargs [--null] [-0] [--delimiter=<string>] [-d <string>] [--max-args=<string>] [-n <string>] [--max-lines=<string>] [-L <string>] [--max-chars=<string>] [-s <string>] [--replace=<string>] [-I <string>] [--eof=<string>] [-E <string>] [--no-run-if-empty] [-r] [--verbose] [-t] [--interactive] [-p] [--open-tty] [-o] [--exit] [-x] [--max-procs=<string>] [-P <string>] [--arg-file=<path>] [-a <path>] [<command>...]
```

| Argument | What it is |
| --- | --- |
| `[<command>...]` | the command to run and its first arguments; the items follow them (default: echo) |

| Option | What it does |
| --- | --- |
| `--null` | items end with a NUL character, as find -print0 writes them; quotes are not special. |
| `-0` | items end with a NUL character, as find -print0 writes them; quotes are not special. |
| `--delimiter=<string>` | items end with this character, such as , or \n; quotes are not special. |
| `-d <string>` | items end with this character, such as , or \n; quotes are not special. |
| `--max-args=<string>` | at most this many items per run. |
| `-n <string>` | at most this many items per run. |
| `--max-lines=<string>` | at most this many input lines per run. |
| `-L <string>` | at most this many input lines per run. |
| `--max-chars=<string>` | at most this many characters per command line (default 131072) |
| `-s <string>` | at most this many characters per command line (default 131072) |
| `--replace=<string>` | run once per input line, with this string in the command replaced by the line, as -I {}. |
| `-I <string>` | run once per input line, with this string in the command replaced by the line, as -I {}. |
| `--eof=<string>` | an item equal to this ends the input. |
| `-E <string>` | an item equal to this ends the input. |
| `--no-run-if-empty` | run nothing when stdin is empty. |
| `-r` | run nothing when stdin is empty. |
| `--verbose` | write each command line to stderr before running it. |
| `-t` | write each command line to stderr before running it. |
| `--interactive` | ask on the terminal before each run, and run it only on an answer starting with y. |
| `-p` | ask on the terminal before each run, and run it only on an answer starting with y. |
| `--open-tty` | each command reads the terminal as its stdin, for an interactive one such as edit. |
| `-o` | each command reads the terminal as its stdin, for an interactive one such as edit. |
| `--exit` | with -n, stop when the items a run is given do not fit in -s, rather than giving it fewer; -L always does. |
| `-x` | with -n, stop when the items a run is given do not fit in -s, rather than giving it fewer; -L always does. |
| `--max-procs=<string>` | run up to this many commands at once (default 1); 0 runs as many as there are. |
| `-P <string>` | run up to this many commands at once (default 1); 0 runs as many as there are. |
| `--arg-file=<path>` | read the items from this file; the command then reads stdin. |
| `-a <path>` | read the items from this file; the command then reads stdin. |

```bash
find /home/anna/staging -name '*.tmp' -print0 | xargs -0 rm
ls /archive/people | xargs -I {} info /archive/people/{}
```

With `JSON_OUTPUT=1`: what the commands it runs write; xargs itself writes text only.

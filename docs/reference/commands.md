<!-- Written by tools/reference.ts from `docs commands` on a running EiN: make reference, never by hand. -->

# Commands

Every command an EiN with all its modules has: 577 of them. Each module's page describes its commands in full; this page lists them by what they are for, in a line each.

## Reading an entry

Each command is shown with how it is typed:

```text
share-link [--expires=<string>] [--never] [--session] <subcommand> <target>
```

- `<target>` is something you give, `[...]` may be left out, and `...` may be given more than once.
- `--name=<value>` takes a value after an equals sign, which a value starting with a minus needs (`--lng=-3.7`); `-x` is a short option.
- _administrators only_ marks a command only the administrator may run; _visitors too_, one a visitor browsing without signing in may run.
- _answers JSON_ marks a command whose answer comes as JSON with `JSON_OUTPUT=1` in front of it, which is what the Web UI reads.

A command of a family, such as `mod-install` or `user-passwd`, can be typed as two words where the family has a command of its own: `mod install archive`. In the shell, `<command> --help` says the same as these pages, for what is installed there; the documentation page in the Web UI has them too.

## Core

[All 263 in full](commands-core.md).

| Command | What it does |
| --- | --- |
| [abspath](commands-core.md#abspath) | Ensure path is abspath. |
| [access](commands-core.md#access) | Show and set who has access to a node, and read the access log. |
| [access-info](commands-core.md#access-info) | Show who has access to a node, and through what. |
| [access-log](commands-core.md#access-log) | Show who signed in or out, opened a share link or downloaded what, from where, and when (administrators only) |
| [access-log-purge](commands-core.md#access-log-purge) | Remove access-log records older than a given age, so the access log does not grow without bound (administrators only) |
| [access-set](commands-core.md#access-set) | Set who has access to nodes and everything below them. |
| [acl](commands-core.md#acl) | Display or modify a node access control list. |
| [admin](commands-core.md#admin) | Become the administrator in this terminal, for a member of the sudo group (user-elevate) |
| [app-password](commands-core.md#app-password) | The app passwords an account has: each signs one app or phone in over WebDAV or as Nextcloud's apps do, never to the Web UI or a shell, so none needs the account's own; made (--new), listed, or taken back (--remove) |
| [app-sign-in](commands-core.md#app-sign-in) | The app that waits at /connect/\<token> to act as you, which is how Nextcloud's apps sign in: which it is and where it asked from; let in (--allow) or refused (--refuse) |
| [attrs](commands-core.md#attrs) | Display or set node attributes. |
| [audit](commands-core.md#audit) | Show who created, changed, moved, linked or removed which node, and when (administrators only). Reads the last 14 days unless given --all, a time range, or a record, node, session, cause or decision to find. |
| [awk](commands-core.md#awk) | Pattern scanning and text processing language (fields, patterns, arrays, printf) |
| [base64](commands-core.md#base64) | Encode bytes as base64 text, or decode it with -d. |
| [basename](commands-core.md#basename) | Strip directory and suffix from filenames. |
| [bash](commands-core.md#bash) | Run a script in a shell of its own. |
| [cat](commands-core.md#cat) | Print nodes' contents, one after the other: a text file, a log (one JSON entry a line), a position or an embedding (JSON), a stream (its bytes from now on, to a file); a picture, video or recording is a preview on a terminal and its bytes to a file or a pipe. |
| [chmod](commands-core.md#chmod) | Change file mode bits. |
| [chown](commands-core.md#chown) | Change file owner and group. |
| [clear](commands-core.md#clear) | Clear the terminal screen. |
| [comment](commands-core.md#comment) | Manage comments on a node (list, add, remove) |
| [comments-repair](commands-core.md#comments-repair) | Close the comments an earlier release left readable, by their path, by someone who is not signed in, by way of any share link, and those on a document to whoever is not signed in at all; whoever else reads what a comment is on, by the link of an album or a photo too, reads it as before. |
| [completion](commands-core.md#completion) | Spec-driven completion helpers. |
| [completion-arg](commands-core.md#completion-arg) | Autocomplete a command argument. |
| [completion-commands](commands-core.md#completion-commands) | Autocomplete a command name, without the subcommands of groups. |
| [completion-entity](commands-core.md#completion-entity) | Complete a person, location, album or device by name. |
| [completion-group](commands-core.md#completion-group) | Autocomplete a group. |
| [completion-path](commands-core.md#completion-path) | Autocomplete a path. |
| [completion-subcommand](commands-core.md#completion-subcommand) | Autocomplete a command. |
| [completion-user](commands-core.md#completion-user) | Autocomplete a user. |
| [config](commands-core.md#config) | Read and change system and personal settings. |
| [config-get](commands-core.md#config-get) | Print the effective value of one setting; for a key, only whether it is set. |
| [config-list](commands-core.md#config-list) | List settings with their effective values. |
| [config-publish](commands-core.md#config-publish) | Copy settings from this process's environment into /etc/environment, and move values saved under a setting's former name to its name. |
| [config-set](commands-core.md#config-set) | Change a setting, or several at once, and restart the services that read them only at start. |
| [config-unset](commands-core.md#config-unset) | Reset settings to what the deployment or the default says. |
| [cp](commands-core.md#cp) | Copy files and directories. |
| [curl](commands-core.md#curl) | Fetch a URL over HTTP or HTTPS, to stdout or into a file (administrator only) |
| [cut](commands-core.md#cut) | Remove sections from each line of files. |
| [date](commands-core.md#date) | Print or set the system date and time. |
| [detach](commands-core.md#detach) | detach a job so it keeps running after the shell closes. |
| [device-app](commands-core.md#device-app) | The EiN app's pairing with a phone: shown, a one-time pairing code as a QR code for the app to scan (--pair), or taken away (--off), which signs the app out at once. The app acts as whoever paired it. |
| [device-config](commands-core.md#device-config) | Show what a device's driver was given, or change it (name=value, name= to take one away) and have the driver take it up; changing is for members of the devices group. |
| [device-create](commands-core.md#device-create) | Make a device by hand, which no driver announces: a phone or GPS logger (--driver tracker), something that posts its readings to a webhook (--driver webhook) |
| [device-forget](commands-core.md#device-forget) | Remove a device and everything under it, its history included; for members of the devices group. |
| [device-history](commands-core.md#device-history) | An endpoint's history, oldest first: a log's or control's values, or with --bucket summed up per interval; a track's fixes. |
| [device-key](commands-core.md#device-key) | The key that lets a device report to /file/dev/\<device>, its logs and its tracks without signing in, never write a control, and the URL a phone or tracker is given (its track's, /file/dev/\<device>/position): shown, made new (--new) or taken away (--off) |
| [device-label](commands-core.md#device-label) | Name a device or one of its endpoints, as its page and cards show it; for members of the devices group. |
| [device-show](commands-core.md#device-show) | A device and each of its endpoints: a log's or control's latest value, a track's fixes, a stream's size and codec, and whether you may write a control. |
| [devices](commands-core.md#devices) | Every device under /dev you may see, or those a word names: its name, label, whether it answers and its main value; or the drivers. |
| [df](commands-core.md#df) | Free space per storage tier, the size of its files, its growth per day and when it fills, and the database size and its largest tables. |
| [dirname](commands-core.md#dirname) | Strip last component from file name. |
| [dmesg](commands-core.md#dmesg) | Print system log. |
| [docs](commands-core.md#docs) | Describe what this installation is made of: its commands, node types and environment variables. |
| [docs-commands](commands-core.md#docs-commands) | List every command on your PATH with its full spec and the module it comes from. |
| [docs-env](commands-core.md#docs-env) | List the environment variables EiN and its modules read, with their values in this shell. |
| [docs-find](commands-core.md#docs-find) | Commands by what they do, best first: by the command CFG_COMMAND_FINDER names, else by their words. |
| [docs-node-types](commands-core.md#docs-node-types) | List every node type, described or in use, with what it is for and how many exist. |
| [du](commands-core.md#du) | Estimate file usage in node structures. |
| [edit](commands-core.md#edit) | Edit a text file, with syntax highlighting and checks for JSON, YAML, bash and Markdown. |
| [env](commands-core.md#env) | Print environment variables. |
| [events](commands-core.md#events) | What falls on the days around a date, from every events-* command on PATH. |
| [facets](commands-core.md#facets) | Bucket counts (per year, per kind) for sizing search filters. |
| [file-stat](commands-core.md#file-stat) | Stat for on disk file. |
| [file-sync](commands-core.md#file-sync) | Sync for on disk file. |
| [find](commands-core.md#find) | Search for nodes under a path, as GNU find does: starting points, then an expression of tests (-name -iname -path -ipath GLOB, -regex -iregex RE on the whole path, -type f\|d\|l\|\<node type>, -empty, -size [+-]N[cwbkMG], -user -group NAME, -uid -gid N, -newer PATH, -mmin and -mtime [+-]N), operators (! -not -a -o and parentheses), options (-maxdepth -mindepth N, -depth) and actions (-print -print0 -printf FORMAT -prune -quit -delete, -exec CMD {} ';' and -exec CMD {} +); -printf knows %p %f %h %P %d %s %y %m %u %g %U %G %t %c and %Tk %Ck %Bk for k in @YymdHMSFTDab+; the flags below are the same tests. |
| [find-containing](commands-core.md#find-containing) | Find positions whose shape contains a point. |
| [find-nearby](commands-core.md#find-nearby) | Find positions near a position node, by distance. |
| [find-similar](commands-core.md#find-similar) | Find similar nodes by embedding. |
| [fold](commands-core.md#fold) | Wrap each input line to fit a width (fold -w1: one character per line) |
| [gauges](commands-core.md#gauges) | List the gauges running services draw beside the host's (a card's memory, say) |
| [grep](commands-core.md#grep) | Search for patterns in input. |
| [group](commands-core.md#group) | Manage groups. |
| [group-add-member](commands-core.md#group-add-member) | Add a user to a group, or with --admin as an admin of it; to users (everyone), put back an account taken out of it. The administrator's, and a group's admins' where its membership is not the administrator's alone. |
| [group-create](commands-core.md#group-create) | Create a new group. |
| [group-delete](commands-core.md#group-delete) | Delete a group: what it owned goes to another group, and ACL entries naming it are dropped. |
| [group-exists](commands-core.md#group-exists) | Check if a group exists. |
| [group-home](commands-core.md#group-home) | Give a group a home, a directory its members share and nobody else sees, or with --off move it to the administrator's trash. |
| [group-info](commands-core.md#group-info) | Display group information: how many members it has, its admins, and whether you may change who is in it. |
| [group-is-member](commands-core.md#group-is-member) | Check if a user is a member of a group. |
| [group-list](commands-core.md#group-list) | List the groups; as JSON with each one's description, built-in role and whether it has a home. |
| [group-members](commands-core.md#group-members) | List members of a group, each a member or an admin: the administrator's, and the group's members'. |
| [group-remove-member](commands-core.md#group-remove-member) | Remove a user from a group, and its admin role there; from users (everyone), take the account out of what is shared with every account. The administrator's, and a group's admins' where its membership is not the administrator's alone, who never remove its last admin. |
| [group-rename](commands-core.md#group-rename) | Change a group's name: its home, its members, the links into them, the settings that name it, the modules kept to it, the saved mounts it may use and what modules keep by its name follow, and what is shared with it stays shared with it. |
| [group-resolve](commands-core.md#group-resolve) | Resolve group name to GID or vice versa. |
| [group-set-role](commands-core.md#group-set-role) | Make a member of a group an admin of it, or a member only. The administrator's, and a group's admins' where its membership is not the administrator's alone, who never take the role from its last admin. |
| [group-update](commands-core.md#group-update) | Update a group's title or description; its gid is fixed when it is created. |
| [gunzip](commands-core.md#gunzip) | Decompress each FILE.gz into FILE (FILE.tgz into FILE.tar), removing it unless -k; with no file, or -, stdin to stdout. Reads several gzip members one after another, and zeros after the last, as one stream. |
| [gzip](commands-core.md#gzip) | Compress each file into FILE.gz, removing the file unless -k, or decompress it with -d; with no file, or -, stdin to stdout. Streams the bytes, so a file of any size takes little memory. |
| [head](commands-core.md#head) | Output the first part of files, logs, or stdin; on a queue, the next entries without consuming them. |
| [health](commands-core.md#health) | Say whether the system is healthy, catching up, stuck or needs a person, and the checks that decide it. |
| [hidden](commands-core.md#hidden) | Show hidden things in this shell, or with --session the whole sign-in, after entering your password again; or hide them again. Without on or off, say whether they show. |
| [hidden-repair](commands-core.md#hidden-repair) | Hide what was added to a hidden folder or album by an earlier release, which hid it only for as long as it lay there. |
| [host-metrics](commands-core.md#host-metrics) | The machine's CPU and memory, this container's share of each, and event-loop lag now, with their recent history from metrics-sampler. |
| [http-server](commands-core.md#http-server) | Start an HTTP server. |
| [info](commands-core.md#info) | Display node ID and type. |
| [jq](commands-core.md#jq) | Lightweight JSON processor. |
| [label](commands-core.md#label) | Manage labels/tags (add, remove, list, prune) |
| [labels](commands-core.md#labels) | List labels (all, or of a node); search --tag \<label> finds what carries one. |
| [ln](commands-core.md#ln) | Create links between files. |
| [log-append](commands-core.md#log-append) | Append a JSON entry to a log, optionally at an explicit (backdated) timestamp. |
| [log-read](commands-core.md#log-read) | Read a log by time: the entries written in a range, or with --bucket the range summed up per interval (an average an hour, a maximum a day), as a chart wants it. |
| [login](commands-core.md#login) | Authenticate as a user. |
| [logout](commands-core.md#logout) | Log out of the current session. |
| [ls](commands-core.md#ls) | List directory contents. |
| [members](commands-core.md#members) | Who is in a container: an album's members by its rules, or a directory's media. |
| [metrics-sampler](commands-core.md#metrics-sampler) | Sample EiN's own resources, storage and workload into /var/logs/metrics, and the machine's readings into its device /dev/\<hostname> (long-running) |
| [mime](commands-core.md#mime) | Show stored, extension-based and content-sniffed mimetype of a node. |
| [mkbuf](commands-core.md#mkbuf) | Create a buffer node. |
| [mkdir](commands-core.md#mkdir) | Create a directory node (-p to create parents) |
| [mkfile](commands-core.md#mkfile) | Create an empty text file node (what touch does elsewhere) |
| [mklog](commands-core.md#mklog) | Create a log node. |
| [mknode](commands-core.md#mknode) | Create new or ensure node. |
| [mkpool](commands-core.md#mkpool) | Create a pool node. |
| [mkqueue](commands-core.md#mkqueue) | Create a queue node. |
| [mkrouter](commands-core.md#mkrouter) | Create a router node. |
| [mod](commands-core.md#mod) | Module management. |
| [mod-cache](commands-core.md#mod-cache) | Pre-fetch a module's TypeScript command dependencies. |
| [mod-changelog](commands-core.md#mod-changelog) | An installed module's commits, newest first, from what an update would install down past the one installed, each with its release tags; marked which is installed and which an update brings. |
| [mod-groups](commands-core.md#mod-groups) | Say which groups a module is kept to, or keep it to some groups, or make it everyone's again. |
| [mod-info](commands-core.md#mod-info) | Show module information. |
| [mod-install](commands-core.md#mod-install) | Install modules from their repositories, or update them, with the dependencies they lack, and set them up: one install at a time, which goes on when the session ends. |
| [mod-list](commands-core.md#mod-list) | List installed modules, those kept to groups only for their members and administrators. |
| [mod-outdated](commands-core.md#mod-outdated) | The installed modules with a newer release, or a newer commit of the branch or tag they were installed from, than the one installed, those this EiN cannot run, and the ones a newer EiN would leave out. |
| [mod-remove](commands-core.md#mod-remove) | Uninstall a module. |
| [mod-search](commands-core.md#mod-search) | The published modules: each module-* repository of the module sources (CFG_MODULE_SOURCES), with its version and whether it is installed. |
| [mod-setup](commands-core.md#mod-setup) | Set up a module already in the modules directory. |
| [mod-status](commands-core.md#mod-status) | Say how far the module install running now has got, or what the last one came to. |
| [mount](commands-core.md#mount) | Mount a filesystem. |
| [mv](commands-core.md#mv) | Move or rename files and directories, re-pointing the softlinks at each moved path or anywhere under it (and a relation link’s peerLink with them) |
| [news](commands-core.md#news) | What has been added lately, newest first, from every news-* command on PATH. |
| [nohup](commands-core.md#nohup) | run a command detached, immune to shell hang-up, logging to /var/logs/jobs. |
| [onthisday](commands-core.md#onthisday) | What the archive has from a calendar day (MM-DD, default today) in earlier years, from every onthisday-* command on PATH. |
| [parse-search](commands-core.md#parse-search) | A search's words read as filters — subjects, an area, years, kinds — by the command CFG_SEARCH_PARSER names, or as words when it names none. |
| [path-follower](commands-core.md#path-follower) | Have paths written into files, as a dashboard's cards and an automation's folders are, follow the nodes that are moved (long-running) |
| [path-moved](commands-core.md#path-moved) | Have what people wrote into files by path, such as a dashboard's cards and an automation's folders, follow a node that was moved: each module's moved-* command writes the new path in its own files. The path-follower service runs it after every move; run it yourself for one made while that was stopped or before EiN did this. A path that still leads somewhere is left as it is. |
| [pipeline](commands-core.md#pipeline) | Manage pipelines. |
| [pipeline-cancel](commands-core.md#pipeline-cancel) | Cancel a running pipeline. |
| [pipeline-define](commands-core.md#pipeline-define) | Register a pipeline definition from a YAML file. |
| [pipeline-engine](commands-core.md#pipeline-engine) | Run the pipeline engine (long-running) |
| [pipeline-heal](commands-core.md#pipeline-heal) | Rerun failed instances after a growing wait, and mark those that keep failing for a person. |
| [pipeline-instances](commands-core.md#pipeline-instances) | List pipeline instances — running, failed or completed — newest first. |
| [pipeline-list](commands-core.md#pipeline-list) | List pipeline definitions. |
| [pipeline-overview](commands-core.md#pipeline-overview) | Pipeline workload summary: instance counts (running, failed, completed), queue depths, active instances, completion rate, and the pool kinds held because a service their steps call cannot run them. |
| [pipeline-prune](commands-core.md#pipeline-prune) | Remove completed and cancelled pipeline instances; failed ones only when asked. |
| [pipeline-remove](commands-core.md#pipeline-remove) | Remove pipeline instances (cancels running ones first) |
| [pipeline-repair](commands-core.md#pipeline-repair) | Return instances marked terminal while still holding unfinished steps to running. |
| [pipeline-rerun](commands-core.md#pipeline-rerun) | Rerun pipeline(s) from the current definition, replacing the old instance. |
| [pipeline-restart](commands-core.md#pipeline-restart) | Restart a failed pipeline (re-queue failed steps) |
| [pipeline-start](commands-core.md#pipeline-start) | Manually start a pipeline. |
| [pipeline-status](commands-core.md#pipeline-status) | Show pipeline instance status. |
| [pipeline-step-restart](commands-core.md#pipeline-step-restart) | Run one pipeline step again: a failed or skipped one, or a running one, which is stopped first. |
| [pipeline-undefine](commands-core.md#pipeline-undefine) | Remove a pipeline definition, and cancel its running instances. |
| [pipeline-worker](commands-core.md#pipeline-worker) | Run a pool worker (long-running) |
| [pool](commands-core.md#pool) | Manage work pools. |
| [pool-add](commands-core.md#pool-add) | Add a job to a pool. |
| [pool-cancel](commands-core.md#pool-cancel) | Cancel pending or claimed jobs. |
| [pool-claim](commands-core.md#pool-claim) | Claim the best matching job from a pool under a lease. |
| [pool-list](commands-core.md#pool-list) | List jobs in a pool. |
| [pool-purge](commands-core.md#pool-purge) | Delete finished jobs so a pool does not grow without bound. |
| [pool-retry](commands-core.md#pool-retry) | Return failed or cancelled jobs to the pool with a clean attempt count. |
| [pool-stat](commands-core.md#pool-stat) | Show a pool backlog, job counts, policy and throughput per job kind; every pool without a path. |
| [pool-wake](commands-core.md#pool-wake) | Try resting job kinds again now, every resting kind without a name. |
| [position-get](commands-core.md#position-get) | Where nodes are: each path's name, type and the shape of its position (a location's, a picture's GPS) |
| [position-set](commands-core.md#position-set) | Set the shape of a position node (point, circle or polygon), making the node when it is missing. |
| [props](commands-core.md#props) | Display node properties. |
| [ps](commands-core.md#ps) | List the commands running now: pid, user, shell, how long, and the command line. Admin sees everyone's, a member their own, and a visitor only its own session's. |
| [queue-dead](commands-core.md#queue-dead) | List the entries a queue set aside after their delivery attempts, or retry or drop them. |
| [queue-peek](commands-core.md#queue-peek) | List the next entries of a queue without consuming them. |
| [reach-check](commands-core.md#reach-check) | Check stored reach against a walk of each path, for a sample of nodes and every account. |
| [relate](commands-core.md#relate) | Create a bidirectional relation between two nodes. |
| [relations-guard](commands-core.md#relations-guard) | Remove reciprocal relation links when one side is deleted (long-running) |
| [renditions](commands-core.md#renditions) | The renditions made of every picture, video and recording, by role, from /etc/renditions.yaml. |
| [repairs](commands-core.md#repairs) | List what mends data an earlier release stored wrong, which EiN runs by itself once after an update, run one now, or leave one be. |
| [resolve-id](commands-core.md#resolve-id) | Resolve node ID to path. |
| [restore-check](commands-core.md#restore-check) | After a restore of the database onto files of a later moment: find the stored files that have no node, the files whose bytes are on another storage tier, gone or damaged, and those written since. |
| [rev](commands-core.md#rev) | Reverse lines character-wise. |
| [rm](commands-core.md#rm) | Remove (delete) files or directories. |
| [rmdir](commands-core.md#rmdir) | Remove empty directories. |
| [runas](commands-core.md#runas) | Run a command line as another account, with only that account's rights and settings: for a service doing work on someone's behalf. |
| [scp](commands-core.md#scp) | Copy files between EiN and another machine over SSH (members of group ssh) |
| [search](commands-core.md#search) | Faceted search over content: text, time, region, kind, tags, subjects (people, locations, devices) and containers. |
| [search-device](commands-core.md#search-device) | Search devices by label, name, make, model or serial number. |
| [sed](commands-core.md#sed) | Stream editor for filtering and transforming text. |
| [seq](commands-core.md#seq) | Print a sequence of numbers. |
| [service](commands-core.md#service) | Manage system services. |
| [service-add](commands-core.md#service-add) | Add a service by linking to a service script directory. |
| [service-disable](commands-core.md#service-disable) | Disable a service: EiN no longer starts it, and one that waits to be restarted is stopped. |
| [service-enable](commands-core.md#service-enable) | Enable a service. |
| [service-list](commands-core.md#service-list) | List services, with the module that ships each and how often it has restarted. |
| [service-remove](commands-core.md#service-remove) | Remove a service. |
| [service-restart](commands-core.md#service-restart) | Restart a service. |
| [service-start](commands-core.md#service-start) | Start a service. |
| [service-start-all](commands-core.md#service-start-all) | Start all enabled services. |
| [service-status](commands-core.md#service-status) | Show service status. |
| [service-stop](commands-core.md#service-stop) | Stop a service. |
| [service-stop-all](commands-core.md#service-stop-all) | Stop all running services. |
| [session-reap](commands-core.md#session-reap) | Remove session and tty nodes left behind by dead shells. |
| [sftp-ls](commands-core.md#sftp-ls) | List a folder of another machine over SFTP (members of group ssh) |
| [sh](commands-core.md#sh) | Run a script in a shell of its own, in POSIX mode. |
| [share-link](commands-core.md#share-link) | Make, list, change and turn off links that open a node without signing in. |
| [show-as](commands-core.md#show-as) | Run a command line showing things as one of your groups sees them: only what that group may read, and you too, and no writes. For a slideshow or a cast that leaves out what the group was never given. With --session, the whole sign-in shows things so until --off, which asks for your password. |
| [sleep](commands-core.md#sleep) | Delay for a specified amount of time. |
| [sort](commands-core.md#sort) | Sort lines of text. |
| [ssh](commands-core.md#ssh) | Log in to another machine or run a command there (members of group ssh) |
| [ssh-copy-id](commands-core.md#ssh-copy-id) | Install your public key in another machine's authorized_keys (members of group ssh) |
| [ssh-keygen](commands-core.md#ssh-keygen) | Make an SSH key pair in ~/.ssh, show a fingerprint (-l) or forget a host key (-R) |
| [ssh-keyscan](commands-core.md#ssh-keyscan) | Show another machine's host key, as a line for known_hosts or as its fingerprint (members of group ssh) |
| [ssh-server](commands-core.md#ssh-server) | Start an SSH server. |
| [star](commands-core.md#star) | Bookmark nodes as softlinks in $HOME/stars (star \<path>..., star -d \<path>..., star [list]) |
| [stat](commands-core.md#stat) | Display file or node status. |
| [stats-overview](commands-core.md#stats-overview) | Per-type archive growth: nodes and bytes added by year and month. |
| [stream-file](commands-core.md#stream-file) | A recording, video or picture for a screen near the browser to fetch, as the caller: by the command CFG_FILE_STREAMER names; renew it to keep it. |
| [stream-page](commands-core.md#stream-page) | A page of EiN as live video, as the caller sees it, for a screen near the browser: by the command CFG_PAGE_STREAMER names. |
| [supervisor](commands-core.md#supervisor) | The services beside EiN, which the supervisor installs, updates and removes. |
| [supervisor-install](commands-core.md#supervisor-install) | Have the supervisor install a service beside EiN: the media service, the language model, the devices sidecar or the address lookup server. |
| [supervisor-remove](commands-core.md#supervisor-remove) | Have the supervisor take a service beside EiN out again: its container goes, its image and its data stay on the machine. |
| [supervisor-status](commands-core.md#supervisor-status) | The services beside EiN, as the supervisor that installs and updates them sees them. |
| [supervisor-update](commands-core.md#supervisor-update) | Have the supervisor update services beside EiN now, EiN among them; every one with a newer release when none is named. |
| [system-info](commands-core.md#system-info) | Which instance this is: host name, uptime, core's version and commit, the module API, each module's commit, the bundled documentation's commit, the PostgreSQL and Deno versions, and its time zone. |
| [tail](commands-core.md#tail) | Output the last part of files, logs, or stdin (with -f to follow) |
| [tar](commands-core.md#tar) | List (-t) or expand (-x) a tar archive, gzip-compressed or not, streaming each entry. Expanding refuses an archive with an entry that would land outside the directory, or whose files would not leave a tenth of their size free. A softlink below the directory is not followed. A file already there at its entry’s size is left as it is, so a run that stopped can be run again. Softlinks and hard links are made as links; devices and fifos are not expanded. |
| [tier-move](commands-core.md#tier-move) | Move the bytes of files to another storage tier: safe (the originals), volatile (what can be made again, and a backup may leave out) or db (small files, in the database). A file keeps its id, links, history and content. |
| [tier-rename](commands-core.md#tier-rename) | Store the storage tier of files that an earlier release stored as 'disk' as 'safe', the name that tier has now. |
| [tier-repair](commands-core.md#tier-repair) | Put versions and renditions that nothing makes again on the safe tier with the originals: ones copied by an earlier release, moved from their file, or whose frozen mark an earlier release lifted. |
| [top](commands-core.md#top) | Watch the system live: CPU graph, memory and event-loop lag, disks, pipeline work, running commands, sessions, services and recent problems. Keys: q quits, arrows scroll, s sorts, + and - change the interval, p pauses. |
| [tr](commands-core.md#tr) | Translate or delete characters. |
| [trash](commands-core.md#trash) | Move nodes into the reader's trash, alone or as one batch, list it, restore entries, or empty it. |
| [truncate](commands-core.md#truncate) | Truncate an associated resource of a node if it has one. |
| [ui-build](commands-core.md#ui-build) | Bundle modules' pages into /var/cache/ui for the Web UI to load, unless unchanged since the last build, and write the installation's third-party notices there. |
| [ui-icons](commands-core.md#ui-icons) | Tabler icons by name, as SVG markup, for the Web UI. |
| [ui-nav](commands-core.md#ui-nav) | The Web UI's sidebar, top bar, panels, map styles and map layers for the caller, from every module's entries and the administrator's, the caller's groups' and the user's changes. |
| [ui-notice](commands-core.md#ui-notice) | The administrator's note to whoever opens EiN, which the sign-in page and Home show: the first paragraph of /etc/ui/notice.md. |
| [uniq](commands-core.md#uniq) | Report or omit repeated lines. |
| [unmount](commands-core.md#unmount) | Unmount a filesystem. |
| [unrelate](commands-core.md#unrelate) | Remove a bidirectional relation (both sides) |
| [unzip](commands-core.md#unzip) | Expand a zip archive into a directory, streaming each entry. Refuses an archive with an entry that would land outside the directory, or whose files would not leave a tenth of their size free. A softlink below the directory is not followed: the entries through it fail. A file already there at its entry’s size is left as it is, so a run that stopped can be run again. |
| [user](commands-core.md#user) | Manage users. |
| [user-create](commands-core.md#user-create) | Create a user account and its home with its own group (an existing group of its name when that group's gid is free as a uid) and link it into its own and its other groups. |
| [user-delete](commands-core.md#user-delete) | Delete a user account, its home, its own group, and its open sessions; what it owned goes to another user and its name is kept for what it made, or with --unused it goes only when nothing outside it names it. |
| [user-disable](commands-core.md#user-disable) | Disable a user account and end its open sessions; a home that holds nothing but directories is removed. |
| [user-elevate](commands-core.md#user-elevate) | Make this shell an administrator's, or with --session the whole sign-in, for a member of the sudo group, after entering the password again. |
| [user-enable](commands-core.md#user-enable) | Enable a disabled user account, making its home again when disabling removed it. |
| [user-exists](commands-core.md#user-exists) | Check if a user account exists. |
| [user-groups](commands-core.md#user-groups) | List groups a user belongs to, as a member or an admin of each. |
| [user-id](commands-core.md#user-id) | Print user and group IDs. |
| [user-info](commands-core.md#user-info) | Display user account information. |
| [user-invite](commands-core.md#user-invite) | An account's sign-in link, with which its person chooses their own password at /invite/\<token>: shown, made new (--new) or taken away (--off); for an administrator. |
| [user-invite-accept](commands-core.md#user-invite-accept) | Which account a sign-in link is for, and with --password, choose its password with it, which spends the link, ends the account's other sign-ins and signs in. |
| [user-list](commands-core.md#user-list) | List the user accounts; as JSON with each one's primary group, e-mail address, description, person and built-in role, and for an administrator whether a password is set. |
| [user-passwd](commands-core.md#user-passwd) | Change user password; the account's other sign-ins end. |
| [user-rename](commands-core.md#user-rename) | Change an account's username: its home, its own group, its memberships, the links to them, the settings that name it and what modules keep by its name follow, what it owns and made stays its own, and its open sessions end. |
| [user-resolve](commands-core.md#user-resolve) | Resolve username to UID or vice versa. |
| [user-set-primary-group](commands-core.md#user-set-primary-group) | Set a user's primary group. |
| [user-update](commands-core.md#user-update) | Update an account's display name, description and (an administrator only) e-mail address; anyone may update their own name and description. |
| [user-whoami](commands-core.md#user-whoami) | Print the current username. |
| [uuid](commands-core.md#uuid) | Generate a random UUID. |
| [volatile-check](commands-core.md#volatile-check) | Find the renditions and other files made from others whose bytes are gone from the volatile tier, and mark them to be made again. |
| [wc](commands-core.md#wc) | Print newline, word, and byte counts of files or stdin. |
| [who](commands-core.md#who) | List who is signed in: each SSH login, terminal and Web UI connection, the address it connects from, its idle time and what it runs. Admin sees everyone's, a member their own, and a visitor only its own session's. |
| [words-repair](commands-core.md#words-repair) | Keep the note, tags and comments on what an earlier release moved in among the documents with its folder from whoever is not signed in, a share link to it included, as those on the folder are; everyone with an account reads them as before. |
| [www](commands-core.md#www) | Manage active Web UI. |
| [xargs](commands-core.md#xargs) | Run a command with the items read from stdin as its arguments, as GNU xargs does: as many per run as fit, or -n per run, or one input line per run with -L, or once per line with -I replacing a string in the command. Items are separated by blanks and newlines, with quotes and backslashes as GNU has them; -0 and -d split on one character instead. The command reads an empty stdin, or the terminal with -o; with no command it is echo. -P runs several at once, -p asks before each run. Exits 123 when a run failed, 124 when one exited 255, 125 when one was killed, 126 or 127 when one could not run. |

## Album folders

[All 1 in full](../album-folders/commands.md).

| Command | What it does |
| --- | --- |
| [album-folders](../album-folders/commands.md#album-folders) | Keep the albums as folders of real files on disk, for browsing outside EiN (status, sync, watch) |

## Archive

[All 172 in full](../archive/commands.md).

| Command | What it does |
| --- | --- |
| [album](../archive/commands.md#album) | Manage albums (create, info, list, set, add or move files, undo making one) |
| [album-cover](../archive/commands.md#album-cover) | Give an album without a cover a random one of its own pictures (coverPhoto softlink) |
| [album-device-add](../archive/commands.md#album-device-add) | Put devices on an album's list, whose tracks its map draws. |
| [album-device-list](../archive/commands.md#album-device-list) | The devices whose tracks an album's map draws: those the cameras of its media are linked to and those added by hand, and the devices of its media taken off the list. |
| [album-device-rm](../archive/commands.md#album-device-rm) | Take devices off an album's list, whose tracks its map draws. |
| [album-profile](../archive/commands.md#album-profile) | Build the profile staging matches suggested groups against, beside each library album as its .profile: its members' times, days, places and people, and the pictures that stand for it. |
| [album-random](../archive/commands.md#album-random) | The path of one album somebody made, at random. |
| [album-rename](../archive/commands.md#album-rename) | Give an album another slug, moving every link to it along (its photos in other places, covers, neighbours in a series) |
| [album-span](../archive/commands.md#album-span) | Write an album's time span (timeStart/timeEnd/mediaCount) onto the album node: its media's, widened to the days set by hand (spanStart/spanEnd) and to its trip. |
| [album-stack](../archive/commands.md#album-stack) | Reconcile album-local stacks of consecutive, perceptually similar photos. |
| [album-stack-repair](../archive/commands.md#album-stack-repair) | Take out of photos' stack folders the links to photos not everyone who sees the front photo may read, and give the folders the owner and access of their photo. |
| [anniversaries](../archive/commands.md#anniversaries) | Birthdays, memorials and wedding anniversaries around a day, nearest first, with the age or years married. |
| [archive-bridge](../archive/commands.md#archive-bridge) | Derive the archive's domain events, of its media analysis, staging, albums and locations, from VFS mutations (long-running) |
| [archive-parse](../archive/commands.md#archive-parse) | Turn a written search into search filters (kinds, years, people and locations as subjects, an area, what the pictures show) |
| [assign-faces](../archive/commands.md#assign-faces) | Match an image's detected faces to existing people, creating unnamed people for the rest. |
| [assign-speakers](../archive/commands.md#assign-speakers) | Match a recording's voices to existing people, creating unnamed people for the rest. |
| [auto-album-assign](../archive/commands.md#auto-album-assign) | Weigh media against the library albums they may belong in, as staging weighs its suggested groups, and write nothing. |
| [auto-album-cluster](../archive/commands.md#auto-album-cluster) | Show how the staging organizer would group the media at and under some paths (directories, albums or files) into suggested albums, writing nothing. |
| [camera](../archive/commands.md#camera) | Camera and recording camera management. |
| [camera-clip](../archive/commands.md#camera-clip) | Record a clip of a camera's stream now, filed under the camera like a clip around a face. |
| [camera-cover](../archive/commands.md#camera-cover) | Give a camera without a cover of its own its newest picture, or its newest video with thumbnails (coverPhoto softlink) |
| [camera-create](../archive/commands.md#camera-create) | Create a camera node and link the media already carrying its fingerprint. |
| [camera-device](../archive/commands.md#camera-device) | Link a camera to the device it is part of, such as a phone's camera to the phone whose track says where it was, or take the link away. |
| [camera-faces](../archive/commands.md#camera-faces) | Have the media service watch every camera for faces, and file what it sees: the person on the camera's faces log, the face's picture and a clip around it under the camera (the camera-faces service) |
| [camera-info](../archive/commands.md#camera-info) | Show camera details and owners. |
| [camera-link](../archive/commands.md#camera-link) | Link a file to its capture camera using extracted exif, or to a camera named by hand. |
| [camera-list](../archive/commands.md#camera-list) | List all cameras. |
| [camera-match](../archive/commands.md#camera-match) | Match a camera by serial number or make/model. |
| [camera-relink](../archive/commands.md#camera-relink) | Link existing media to a registered camera by its fingerprint. |
| [camera-remove-owner](../archive/commands.md#camera-remove-owner) | Unlink a person from a camera (removes both halves) |
| [camera-rename](../archive/commands.md#camera-rename) | Give a camera another slug, moving every link to it along (photos, owners) |
| [camera-scan](../archive/commands.md#camera-scan) | Propose cameras seen in media but not registered; with --within, also list the pictures and videos of a folder that name no camera. |
| [camera-set-owner](../archive/commands.md#camera-set-owner) | Link a person as owner of a camera (dated relation pair) |
| [camera-timeline](../archive/commands.md#camera-timeline) | One camera's history as a chronological feed: owners getting and giving it up, its events and the albums with photos it took. |
| [camera-update](../archive/commands.md#camera-update) | Change a camera's settings. |
| [camera-usage](../archive/commands.md#camera-usage) | What a camera's pictures' maker notes say about it: its shutter count over time, the firmware it ran and the lenses used on it. |
| [cluster-faces](../archive/commands.md#cluster-faces) | Recognize untagged faces as existing people (label propagation) + optionally create unnamed people for leftover clusters. |
| [cluster-voices](../archive/commands.md#cluster-voices) | Recognize untagged speech turns as existing people (label propagation) + optionally create unnamed people for leftover clusters. |
| [cover-repair](../archive/commands.md#cover-repair) | Point the covers an import left at a picture's place outside its album's files/ at the picture, and remove those whose picture is gone. |
| [dayinhistory](../archive/commands.md#dayinhistory) | List media taken on a given day (MM-DD, default today) in past years. |
| [detect-faces](../archive/commands.md#detect-faces) | Detect faces in an image or a video and keep the usable ones as face regions. |
| [duplicates](../archive/commands.md#duplicates) | Find duplicate files by checksum (exact) or by fingerprint, copies with other bytes (--fuzzy); record the staged exact copies of files (--record), or look checksums up before an upload (--checksum) |
| [events-anniversaries](../archive/commands.md#events-anniversaries) | Birthdays, memorials and wedding anniversaries around a date, as events entries (core events gathers them) |
| [exif-interpret](../archive/commands.md#exif-interpret) | Read what a file's metadata means in the archive: its capture time, resolved from its clocks, its camera and a paired sidecar, whether it is a scan (its camera is a digitizer), and its position node from the GPS fix or the sidecar. |
| [face-add](../archive/commands.md#face-add) | Add a human-drawn face box to an image or a video frame as a new unidentified person. |
| [face-confirm](../archive/commands.md#face-confirm) | Confirm that regions show the person they are assigned to. |
| [face-crops-repair](../archive/commands.md#face-crops-repair) | Find the animated GIF and WebP pictures and the TIFFs with faces in them, whose face crops an older media service cut from the last frame or page, and cut those again from the first. |
| [face-crops-scan](../archive/commands.md#face-crops-scan) | Announce every picture and video whose face crops were lost from the disk, so they are cut again. |
| [face-doubt](../archive/commands.md#face-doubt) | Question whether regions show the person they are assigned to. |
| [face-merge](../archive/commands.md#face-merge) | Merge two faces of one file that are the same face: keep one box, remove the other, and keep the person a human decided. |
| [face-profiles-repair](../archive/commands.md#face-profiles-repair) | Find the photos whose faces were detected when faces in profile were left out, and have those photos looked through for them, behind all other work. |
| [face-rematch](../archive/commands.md#face-rematch) | Decide faces without a named person again, and put the ones that match somebody named on them. |
| [face-remove](../archive/commands.md#face-remove) | Remove faces, and the unidentified people left with none. |
| [face-reset](../archive/commands.md#face-reset) | Undo automatic face→person assignments by provenance, leaving manual ones intact. |
| [face-set-box](../archive/commands.md#face-set-box) | Change a region's box and regenerate its preview crop; a moved face stops voting in recognition. |
| [face-track-repair](../archive/commands.md#face-track-repair) | Move the small files that say where a face is as a video plays into the database, for those an earlier version kept among the originals. |
| [file-set-description](../archive/commands.md#file-set-description) | Set a file's hand-written description. |
| [file-set-orientation](../archive/commands.md#file-set-orientation) | Rotate or mirror a file for good: writes angle/angleManual/mirror, remaps face boxes and regenerates renditions (a video re-encodes on the media pool) |
| [file-set-photographer](../archive/commands.md#file-set-photographer) | Link the person who took a file (photographer softlink) |
| [file-set-position](../archive/commands.md#file-set-position) | Set a manual location override (positionManual + child position node) on a file, or clear its location. |
| [file-set-speaker](../archive/commands.md#file-set-speaker) | Say who speaks from one second to another of a video or a recording, over what was heard. |
| [file-set-time](../archive/commands.md#file-set-time) | Set, annotate or clear a hand-typed capture time (whenManual) on one or more files. |
| [find-within](../archive/commands.md#find-within) | Find positions inside a geographic bounding box: media points and locations. |
| [gedcom-import](../archive/commands.md#gedcom-import) | Import a GEDCOM file's people and relations: match each individual to a person of the archive or make one, add missing parents, partners, events with the sources they cite, homes and descriptions, and keep the file in /archive/sources/genealogy, linked from every person it describes. |
| [gedcom-read](../archive/commands.md#gedcom-read) | Read a GEDCOM file and say who each of its individuals would be if it were imported now: matched to a person, made one or left out, with the people who could be them. |
| [gedcom-stage](../archive/commands.md#gedcom-stage) | Mark a GEDCOM file staged in a category as GEDCOM, where it waits to be looked over and imported. |
| [geocode-files](../archive/commands.md#geocode-files) | Batch reverse geocode the position nodes of the files under a directory. |
| [geocode-location](../archive/commands.md#geocode-location) | Resolve a location's written address to coordinates (Nominatim forward geocoding) |
| [geocode-position](../archive/commands.md#geocode-position) | Reverse geocode a file's position node using Nominatim (OSM) |
| [geocode-status](../archive/commands.md#geocode-status) | Say whether many pictures wait for their street address at OpenStreetMap's public server. |
| [gpx-info](../archive/commands.md#gpx-info) | Say what GPX files hold without importing them: size, name, description, time, creator, tracks, points and their time span, and the tracks of the devices each names. |
| [hello](../archive/commands.md#hello) | Say hello (example TypeScript module command) |
| [highlights](../archive/commands.md#highlights) | Choose a period's highlights, a few pictures of each of its most memorable events, and make an album of them. |
| [label-model](../archive/commands.md#label-model) | Learn labels from their pictures, so search --like /archive/tags/\<label> can suggest where else they belong. |
| [latest](../archive/commands.md#latest) | List the most recently captured media, newest first. |
| [location-link-media](../archive/commands.md#location-link-media) | Link geotagged media files to the location whose shape contains them (\<file>/location softlink) |
| [location-list](../archive/commands.md#location-list) | List locations with their saved coordinates. |
| [location-locate](../archive/commands.md#location-locate) | Give a location coordinates from its linked media, falling back to geocoding its address. |
| [location-region](../archive/commands.md#location-region) | Turn a location name (a city, a country, an area) into the region search --bbox filters on. |
| [location-rename](../archive/commands.md#location-rename) | Give a location another slug, moving every link to it along (photos, residents, tracks, suggested albums) |
| [location-timeline](../archive/commands.md#location-timeline) | What happened at one location as a chronological feed: residents moving in and out, its events and the albums with photos from it. |
| [location-update](../archive/commands.md#location-update) | Change a location's name, address, description, city or country. |
| [look-alike-repair](../archive/commands.md#look-alike-repair) | Check staged photos' look-alikes again, so those an earlier version found among different shots, edits, animations and camera RAWs are no longer listed. |
| [media-details](../archive/commands.md#media-details) | Read description, time, location, camera with owners, albums, tagged people (with age), comments and versions for a media file. |
| [media-heal](../archive/commands.md#media-heal) | Start a pass of media-scan over the albums or a staging area when one is due, and none while a pass runs. |
| [media-resolve-time](../archive/commands.md#media-resolve-time) | Re-resolve media originals' capture times from their stored exif, sidecar and manual sources. |
| [media-scan](../archive/commands.md#media-scan) | Emit media events for files the bridge never saw (backfill / gap recovery) |
| [media-sidecars](../archive/commands.md#media-sidecars) | Pair the Google Photos Takeout JSON and XMP sidecars in a folder with their files, as \<file>/sidecar, carry over their dates, places, captions and favourites, and file the files an XMP names as made from under \<file>/versions. |
| [members-album](../archive/commands.md#members-album) | List an album's media by the album's own rules: an imported album's files/ folder, links followed, the cover left out, stacks of similar photos folded. |
| [merge-duplicates](../archive/commands.md#merge-duplicates) | Keep one file of a set of duplicates, fill it in from the others, and move them to the trash as one batch. |
| [news-albums](../archive/commands.md#news-albums) | Recently created albums, newest first, with who made them, as news entries (core news gathers them) |
| [onthisday-media](../archive/commands.md#onthisday-media) | The years with pictures taken on a day (MM-DD, default today), as onthisday entries (core onthisday gathers them) |
| [parse-eval](../archive/commands.md#parse-eval) | Score the search parse (archive-parse) against the filters each question means. |
| [person](../archive/commands.md#person) | People and family tree management. |
| [person-add-event](../archive/commands.md#person-add-event) | Add an event (blob) to a person, album, location or camera. |
| [person-check](../archive/commands.md#person-check) | Check family-tree integrity (dangling links, reciprocity, cycles, dates, birth/death events not on born/died, faces on photos from before the birth) |
| [person-children](../archive/commands.md#person-children) | List a person's children (children/ dir) |
| [person-cover](../archive/commands.md#person-cover) | Give a named person without a cover the crop of one of their own faces (coverPhoto softlink) |
| [person-create](../archive/commands.md#person-create) | Create a person node. |
| [person-detach](../archive/commands.md#person-detach) | Take faces off a person: to a new unnamed person, to an existing one, or off identity entirely. |
| [person-discard](../archive/commands.md#person-discard) | Say unidentified people are not a person at all: unassign and lock everything they hold, and remove them. |
| [person-faces](../archive/commands.md#person-faces) | Every face and tag assigned to a person, with the photo each came from. |
| [person-family-tree](../archive/commands.md#person-family-tree) | Display ancestors and descendants of a person. |
| [person-fixup](../archive/commands.md#person-fixup) | Repair family-tree links (recreate missing reciprocals, rewrite stale reciprocal paths, drop dangling) |
| [person-graph](../archive/commands.md#person-graph) | Family graph around a person as nodes and edges, for drawing a tree. |
| [person-how-related](../archive/commands.md#person-how-related) | Compute the kinship term between two persons (English/Swedish) |
| [person-info](../archive/commands.md#person-info) | Show person details, relationships, and events. |
| [person-list](../archive/commands.md#person-list) | List the named people, with how many files of the library each is seen or heard in. |
| [person-merge](../archive/commands.md#person-merge) | Merge people into another (faces, voices, events, relations, homes, measurements, comments, files and links to them move; the sources are removed) |
| [person-name](../archive/commands.md#person-name) | Name an unidentified person and move them into /people. |
| [person-prune](../archive/commands.md#person-prune) | Take away the unidentified people whose every face the detector was too unsure of to start a person, and leave those faces without a person. |
| [person-relatives](../archive/commands.md#person-relatives) | Who a kin phrase reaches from a person through the family tree: 'moster', 'mammas syster', 'barn', 'my father's brother'. |
| [person-remove](../archive/commands.md#person-remove) | Remove a relationship between two persons (both sides) |
| [person-remove-home](../archive/commands.md#person-remove-home) | Remove a person↔location residence relation (both halves) |
| [person-rename](../archive/commands.md#person-rename) | Give a person another slug, moving every link to them along (photos, relatives, homes, cameras, accounts) |
| [person-set-home](../archive/commands.md#person-set-home) | Record where a person lived, and when (dated relation pair) |
| [person-set-parent](../archive/commands.md#person-set-parent) | Add a parent relationship (parents/ ↔ children/) |
| [person-set-partner](../archive/commands.md#person-set-partner) | Add or update a partner relationship (partners/, both directions) |
| [person-stats](../archive/commands.md#person-stats) | Count births, engagements, marriages and deaths by calendar month across all years. |
| [person-timeline](../archive/commands.md#person-timeline) | One person's life as a chronological feed: events, homes, partnerships, children and albums. |
| [person-unknown](../archive/commands.md#person-unknown) | List auto-created people nobody has named yet, with face counts and crops. |
| [person-update](../archive/commands.md#person-update) | Change a person's profile: names, birth and death dates, gender, allergies, description, contact details, details. An empty value clears the field. |
| [person-voices](../archive/commands.md#person-voices) | Every recording a person is heard in, with how long they speak and a moment to hear them. |
| [phone-category-repair](../archive/commands.md#phone-category-repair) | Have the staging categories phones already send to take away photos the phone sends again, and write down which photos they were sent. |
| [phone-uploads](../archive/commands.md#phone-uploads) | The staging category a phone's photo backup goes into: yours called what the phone is, made when there is none. |
| [raw](../archive/commands.md#raw) | Detect RAW image files and report (or --sort) the non-RAW file(s) they are related to. |
| [regenerate-face-crops](../archive/commands.md#regenerate-face-crops) | Re-encode a bounded, resumable batch of existing face crops without re-detecting faces, or with --missing cut the ones that have no bytes. |
| [search-album](../archive/commands.md#search-album) | Search albums by name, description and what their pictures show. |
| [search-camera](../archive/commands.md#search-camera) | Search cameras by name, make, model or serial number. |
| [search-document](../archive/commands.md#search-document) | Search documents (PDF, Word, text) by what their text is about, using semantic similarity. |
| [search-location](../archive/commands.md#search-location) | Search locations by name. |
| [search-media](../archive/commands.md#search-media) | Search media files by what they show, the text in them, what is said in them, their written descriptions and their names, or by likeness to a picture or a label. |
| [search-people](../archive/commands.md#search-people) | Search people by partial name; every query word must match the same person. |
| [search-track](../archive/commands.md#search-track) | Search tracks by the device they belong to, or their description. |
| [see-speakers](../archive/commands.md#see-speakers) | Tie a video's voices to the faces seen speaking them, the video's own face regions first. |
| [source-add](../archive/commands.md#source-add) | Keep a file as a source of a node, such as a scanned record of a person: moved to /archive/sources/documents, kept once, and linked from the node's sources/. |
| [source-list](../archive/commands.md#source-list) | List the files a node was read from: the links in its sources/, such as a track's GPX files or a person's GEDCOM files. |
| [source-rm](../archive/commands.md#source-rm) | Take a source away from a node: its link to a file, and the file kept in /archive/sources/documents when you added it and no other link names it, one in a trash included. |
| [staging](../archive/commands.md#staging) | Manage a user's private staging area: its categories and where a newly arrived folder looks like it came from, their suggested groups and the organizer that makes them, the edits that change them, and the decisions that file them into the library or discard them, each journaled and undoable. |
| [staging-hold](../archive/commands.md#staging-hold) | Decide a file's duplicate finding before the media module reads it: a staged exact copy of a file its owner can read is held unread (deferred) unless forced, another staged file's finding is recorded, and one left on a file no longer staged is taken off. |
| [staging-link-repair](../archive/commands.md#staging-link-repair) | Take out of albums the links to hidden photos in staging that an earlier version left there when a suggested group became the album. |
| [staging-owner-repair](../archive/commands.md#staging-owner-repair) | Give the files and folders in a staging area that are someone else's to the person whose staging area it is. |
| [subcluster-faces](../archive/commands.md#subcluster-faces) | Re-cluster one person's faces with average linkage, to find two people fused into one. |
| [subcluster-voices](../archive/commands.md#subcluster-voices) | Re-cluster one person's voices with average linkage, to find two people fused into one. |
| [subject-camera](../archive/commands.md#subject-camera) | What `search --subject camera:<ref>` asks: the media a camera produced, as the attr equality the store answers. |
| [subject-location](../archive/commands.md#subject-location) | What `search --subject location:<ref>` asks: the media linked to a location node. |
| [subject-person](../archive/commands.md#subject-person) | What `search --subject person:<ref>` asks: the media a person is in: tagged with a box (a face or a drawn region) or without one. |
| [subjects-in](../archive/commands.md#subjects-in) | Who and what the media in an album or folder have: the people in them, their locations, the cameras that took them and the photographers, counted. |
| [takeout-album](../archive/commands.md#takeout-album) | List the albums of the Google Photos exports in staging, and make library albums of them. |
| [takeout-album-repair](../archive/commands.md#takeout-album-repair) | List which photos each album of a staged Google Photos export holds, for exports staged by a version that noted only its title. |
| [timeline](../archive/commands.md#timeline) | Chronological feed of albums, life events, birthdays and tracks, newest first. |
| [timeline-facets](../archive/commands.md#timeline-facets) | Per-day, per-month and per-year counts for the timeline scrubber. |
| [track-append](../archive/commands.md#track-append) | Append coordinate points to a track. |
| [track-home](../archive/commands.md#track-home) | List or change a track's home bases, where arriving ends a trip. |
| [track-import](../archive/commands.md#track-import) | Import GPX track points into a track, keeping a copy of the file in the track's routes/. |
| [track-list](../archive/commands.md#track-list) | List the devices' tracks, with their name, device, kind, point count, span and extent. |
| [track-mark](../archive/commands.md#track-mark) | Reject or accept the fixes of a time range of a track by hand, overruling its rules, or clear that. |
| [track-move](../archive/commands.md#track-move) | Move the fixes of a time range from one track to another, for a trip recorded into the wrong track. |
| [track-places](../archive/commands.md#track-places) | Put each of a track's stays at a location, naming the ones it makes after the harbour, island, bay or town there. |
| [track-read](../archive/commands.md#track-read) | Read a track as drawable segments ({segments, points, truncated}) |
| [track-stage](../archive/commands.md#track-stage) | Import a staged GPX file into the device it names, and move the file to its track's routes/; mark it pending, where it is, when no single device matches. |
| [track-trips](../archive/commands.md#track-trips) | Derive a track's trips and stays, into \<track>/.trips. |
| [track-update](../archive/commands.md#track-update) | Change how a track travels: its kind, the timezone its trips are cut in, its description. |
| [track-weather](../archive/commands.md#track-weather) | Give a track's trips and their days the weather along it: wind, temperature and cloud cover. |
| [trip-album](../archive/commands.md#trip-album) | Make a trip of a track an album, a new one or one that is there, or take it from its album. |
| [trip-edit](../archive/commands.md#trip-edit) | Join a track's trip to the one before it, or part the track on a day, and derive its trips again. |
| [trip-list](../archive/commands.md#trip-list) | A track's trips and stays, as track-trips last derived them. |
| [user-set-person](../archive/commands.md#user-set-person) | Link an account to the person in the archive it is, or take the link away. |
| [video-faces-repair](../archive/commands.md#video-faces-repair) | Find the interlaced videos, such as digitised tapes, whose faces were detected by a media service that may have seen only one picture of them, and have those detected again. |
| [voiceprint-file](../archive/commands.md#voiceprint-file) | Find the voices of an audio or video recording: who speaks when, with one voiceprint per voice. |
| [weather](../archive/commands.md#weather) | The weather at a place and time, or every hour of a span with --to: temperature, wind and cloud cover from the nearest SMHI station, or from Open-Meteo. |
| [weather-forecast](../archive/commands.md#weather-forecast) | The weather at a place now and in the hours and days ahead, from Open-Meteo. |
| [weather-photo](../archive/commands.md#weather-photo) | Look up the weather a photo was taken in, at its point and capture time, and write it on its position node. |

## Assistant

[All 6 in full](../assistant/commands.md).

| Command | What it does |
| --- | --- |
| [agent-eval](../assistant/commands.md#agent-eval) | Ask the chat's loop the modules' questions against the real archive, and score what happens. |
| [assistant-ask](../assistant/commands.md#assistant-ask) | Answer a question about EiN by running its commands (the chat drawer's backend) |
| [assistant-chat](../assistant/commands.md#assistant-chat) | List, create, read, or delete durable assistant chats; read a turn in flight; record how a proposal ended; the questions the modules suggest. |
| [assistant-commands](../assistant/commands.md#assistant-commands) | Find a command by what it is for, judge whether a line changes anything, or rebuild the assistant's command index. |
| [llm-chat](../assistant/commands.md#llm-chat) | Ask the assistant's language model one thing, and print what it answers. |
| [llm-status](../assistant/commands.md#llm-status) | Whose the assistant's language model is, where it runs, and (with --checks) whether it answers. |

## Automation

[All 12 in full](../automation/commands.md).

| Command | What it does |
| --- | --- |
| [automation-check](../automation/commands.md#automation-check) | What is wrong with an automation, and what each of its nodes would say now, from the latest readings the caller may read; no action is run. |
| [automation-disable](../automation/commands.md#automation-disable) | Turn an automation off: a person's by whoever may change its file, a module's by the administrator. |
| [automation-enable](../automation/commands.md#automation-enable) | Turn an automation on: a person's by whoever may change its file, a module's by the administrator. |
| [automation-engine](../automation/commands.md#automation-engine) | Run the automations under /etc/automations and /etc/automations.d when a reading, a press, a device coming or going or the clock says so, each as its owner (the automation-engine service) |
| [automation-new](../automation/commands.md#automation-new) | Make an automation under /etc/automations, empty or from a starting point with its slots set to your devices; one with slots set is checked, and refused with problems (members of the automation group) |
| [automation-set](../automation/commands.md#automation-set) | Write an automation's YAML, made when it is new; one with problems is refused unless --draft. |
| [automation-show](../automation/commands.md#automation-show) | An automation's YAML, whose it is, whether it runs and what is wrong with it; in JSON mode also its graph with every node placed. |
| [automation-status](../automation/commands.md#automation-status) | Whether the automation engine runs, how many automations it runs, the actions they took and the ones it holds back, and why; or, given one, what each of its nodes last did. |
| [automation-trigger](../automation/commands.md#automation-trigger) | Press a button node of a running automation: what it is wired to runs now, as its owner. |
| [automations](../automation/commands.md#automations) | The automations, whose each is, whether it runs, and what is wrong with those that do not. |
| [moved-automation](../automation/commands.md#moved-automation) | Have people's automations that watch a folder that was moved, such as one in an album with a new name, watch it at its new path, and say which shell lines and scripts still name the old one, which are for their owner to change. EiN runs it after every move; run it yourself for something moved before it did. A folder whose path still leads somewhere is left as it is. |
| [renamed-automation](../automation/commands.md#renamed-automation) | Have people's automations that watch a folder in an account's or a group's home watch it under the home's new name, and say which shell lines and scripts still name the old one, which are for their owner to change. user-rename and group-rename run it; run it yourself when one warned that an automation still has the old name, or for a home renamed before. |

## Dashboards

[All 11 in full](../dashboard/commands.md).

| Command | What it does |
| --- | --- |
| [dashboard-card-add](../dashboard/commands.md#dashboard-card-add) | Put a card on a dashboard. |
| [dashboard-card-remove](../dashboard/commands.md#dashboard-card-remove) | Take a card off a dashboard. |
| [dashboard-card-set](../dashboard/commands.md#dashboard-card-set) | Change a card on a dashboard: its size, title, what it shows, or its place. |
| [dashboard-cards](../dashboard/commands.md#dashboard-cards) | List the cards the installed modules offer for dashboards. |
| [dashboard-copy](../dashboard/commands.md#dashboard-copy) | Make a new dashboard laid out as another one. |
| [dashboard-create](../dashboard/commands.md#dashboard-create) | Make a new, empty dashboard. |
| [dashboard-set](../dashboard/commands.md#dashboard-set) | Change a dashboard's title, colour, description, columns, look or wall. |
| [dashboard-show](../dashboard/commands.md#dashboard-show) | Show one dashboard: its cards, each with the route it is drawn with. |
| [dashboards](../dashboard/commands.md#dashboards) | List the dashboards you can see. |
| [moved-dashboard](../dashboard/commands.md#moved-dashboard) | Have the cards on everyone's dashboards that show something that was moved, such as an album with a new name or a picture in it, find it at its new path. EiN runs it after every move; run it yourself for something moved before it did. A card whose path still leads somewhere is left as it is. |
| [renamed-dashboard](../dashboard/commands.md#renamed-dashboard) | Have the cards on everyone's dashboards that show something in an account's or a group's home, such as a todo list, find it under the home's new name. user-rename and group-rename run it; run it yourself when one warned that a dashboard still has the old name, or for a home renamed before. |

## Devices

[All 7 in full](../devices/commands.md).

| Command | What it does |
| --- | --- |
| [devices-adopt](../devices/commands.md#devices-adopt) | Make something found on the network a device: a Shelly is pointed at the broker and restarted, a camera, a printer, a Cast or DLNA speaker or TV or anything else is added with a driver that asks it itself (for members of the devices group) |
| [devices-bridge](../devices/commands.md#devices-bridge) | Hear devices on the MQTT broker and drive them as devices under /dev (the ha-discovery and shelly drivers), sending them what is written to their controls (the devices-bridge service) |
| [devices-found](../devices/commands.md#devices-found) | The devices on the network the network listener heard over mDNS, SSDP and WS-Discovery: what each is, whether it can become a device and whether it is one already (for members of the devices group) |
| [devices-ignore](../devices/commands.md#devices-ignore) | Leave devices found on the network out of devices-found, or take them back with --undo (for members of the devices group) |
| [devices-nearby](../devices/commands.md#devices-nearby) | A recording, video or picture for a screen near the browser to fetch, as the caller: start makes it, renew keeps it five minutes more, stop lets go of it. |
| [devices-snmp](../devices/commands.md#devices-snmp) | Walk a device's SNMP objects under an OID (the system group unless one is given), for members of the devices group. |
| [devices-status](../devices/commands.md#devices-status) | Whether the devices bridge hears the MQTT broker, which drivers it registered, how many devices under /dev they drive, what they cannot read, and whether the sidecar is one this module speaks; or whether the restreamer answers. |

## Documents

[All 21 in full](../documents/commands.md).

| Command | What it does |
| --- | --- |
| [correspondents](../documents/commands.md#correspondents) | List the correspondents documents are from or to: the files in /archive/documents/correspondents, a name and other names each. |
| [document-field](../documents/commands.md#document-field) | Define a field documents may carry, or change the one of that name: its kind, the types of document it is offered for, a choice's options, a money field's currency, and the labels its value stands beside in a text, which suggest it. What is not given is kept. |
| [document-fields](../documents/commands.md#document-fields) | List the fields a document may carry: the files in /archive/documents/fields, each a field's name, kind, the types it is offered for and the labels its value stands beside in a text. |
| [document-file](../documents/commands.md#document-file) | File documents into /archive/documents, each in the folder Where documents are filed (CFG_DOCUMENTS_PATH) makes of its date, correspondent and type. |
| [document-merge](../documents/commands.md#document-merge) | Merge PDF documents into one, their pages one after another in the order given. It is described as the first of them is, and by the others where that says nothing, with the tags of all; only who may read every one of them may read it. Its text is read again, and the documents merged go to the trash together. |
| [document-pages](../documents/commands.md#document-pages) | Turn, remove and reorder a PDF document's pages, each named by its number in the document as it is. The new PDF takes the document's name, permissions and description, its text is read again, and the old one goes to the trash. With no change asked for, say how many pages it has and draw them small on one picture. |
| [document-scan](../documents/commands.md#document-scan) | Make photos of a paper a document: each page found in its photo, flattened, stood up and evenly lit, one PDF of them in their order, the photos kept until it is filed. A share link to a photo opens that photo alone, not the document. With --inbox, as the documents inbox does with a photo put in it: one loose in the inbox becomes a document of its own, and those in a folder of the inbox one together once no photo has come into it for a minute. |
| [document-searchable](../documents/commands.md#document-searchable) | Make scanned documents' searchable PDFs: a scanned PDF's or a photographed page's text read and laid invisibly over the words, kept beside the original as searchable.pdf. |
| [document-set](../documents/commands.md#document-set) | Say what a document is: its title, correspondent, type, date, tags, archive serial number, note and its fields' values; one given empty is taken away. |
| [document-show](../documents/commands.md#document-show) | Say what is known about a document: its title, correspondent, type, date, tags, archive serial number, note and fields, such as what it costs and when it is due or expires; document-text prints what it says. |
| [document-split](../documents/commands.md#document-split) | Cut a batch scan into the documents it holds, each a PDF beside it, the scan kept until they are all filed. Its pages are read for separator sheets, as Separator sheets (CFG_DOCUMENTS_SEPARATOR) says, and blank pages are left out; or it is cut at the pages --at names, or before those --before names. One cut by hand outside the inbox goes to the trash at once, its parts keeping whom it is from, its type, date and tags. A barcode ASN\<number> on a document gives it its archive serial number. |
| [document-suggest](../documents/commands.md#document-suggest) | Say what documents' texts suggest they are: the correspondent and type by the rules and names in the labels' files and by the filed documents most like them, and the date the text gives as its own. |
| [document-tags](../documents/commands.md#document-tags) | List the tags the documents in /archive/documents carry, the most used first. |
| [document-text](../documents/commands.md#document-text) | Print what a document says: a PDF's or a Word file's own text, or what was read off a scan or a photographed page. |
| [document-types](../documents/commands.md#document-types) | List the kinds of document there are: the files in /archive/documents/types, a name and other names each. |
| [document-view](../documents/commands.md#document-view) | Save a view of the library under a name, the household's or one's own (--mine), replacing the one of that name: what it narrows to, what it is sorted by and the fields it shows. Named alone, an existing view is pinned to one's own sidebar, unpinned or removed. |
| [document-views](../documents/commands.md#document-views) | List the saved views of the library: one's own in ~/.documents/views, and the household's in /archive/documents/views that one's own do not shadow. |
| [documents](../documents/commands.md#documents) | List the documents in /archive/documents, those filed and those waiting in the inbox, by date or a field, narrowed by fields' values and found by words, or as a saved view shows them. |
| [documents-repair](../documents/commands.md#documents-repair) | Find the documents and folders that someone who is not signed in could read, by way of any share link, and close them, and keep the note, tags and fields of every document from whoever has a link to it; everyone with an account reads them as before. |
| [events-documents](../documents/commands.md#events-documents) | Home's events from the documents: those you can read that fall due or run out around a day, by their Due and Expires fields. |
| [search-paperwork](../documents/commands.md#search-paperwork) | Search the documents of /archive/documents by title, file name or note, by the words their text holds, and by what it is about. |

## Media service

[All 12 in full](../ems/commands.md).

| Command | What it does |
| --- | --- |
| [ems-files](../ems/commands.md#ems-files) | Serve the media service the files of its requests in flight over SFTP, the only way it reaches EiN's files (the ems-files service) |
| [ems-files-grant](../ems/commands.md#ems-files-grant) | Names for paths through ems-files for a while, and the EMS-Files header that reaches them, to try a media service's way to EiN's files by hand. |
| [ems-gpu](../ems/commands.md#ems-gpu) | The GPU of an instance of the media service now, with the last six hours of utilization and VRAM, from its machine device. |
| [ems-instance](../ems/commands.md#ems-instance) | The media service's instances: list them and what each serves, or add, change or remove one beside the primary. |
| [ems-link](../ems/commands.md#ems-link) | Watch every instance of the media service: log when one comes or goes, run failed work again when one's build changes, and keep the primary's card at the share CFG_EMS_CARD_SHARE_MB names (the ems-link service) |
| [ems-memory](../ems/commands.md#ems-memory) | The memory of the media service's machine now, with the last six hours, and what EMS holds of it. |
| [ems-models](../ems/commands.md#ems-models) | What the media service held over the last hours, a sample a minute, with the work EiN had waiting beside it. |
| [ems-sampler](../ems/commands.md#ems-sampler) | Drive the machine each instance of the media service runs on as a device, and sample what it holds (the ems-sampler service) |
| [ems-status](../ems/commands.md#ems-status) | Show media service health: version, every model and its state, what is executing, degradation, worker memory and queues. |
| [ems-text-embed](../ems/commands.md#ems-text-embed) | Texts as vectors, by EMS's current text model, to compare by meaning. |
| [page-stream](../ems/commands.md#page-stream) | Stream a page of EiN as live video for a screen (a Cast or DLNA TV), rendered by the media service. |
| [stream-transcode](../ems/commands.md#stream-transcode) | Transcode a live stream (a camera) into another as H.264, by the media service, for a browser or a screen that cannot play it as it comes. |

## Games

[All 14 in full](../games/commands.md).

| Command | What it does |
| --- | --- |
| [games-added](../games/commands.md#games-added) | Sort the games an upload added into new ones and copies of a game of their module already here, and remove the copies: a game of one file is the same as another whose file's SHA-256 is its, one of more files as another holding the same files. What the module says of each new game is kept on its node (games-describe). The Games page runs it as an upload lands, and says which games were here already. |
| [games-adopt](../games/commands.md#games-adopt) | Make a game from where a game module kept it before games were nodes, a file or a folder, a game of the module in /archive/games: the file, or the folder's files, moved into it and the folder removed; the links that led to the game, players' favourites, led to it; each player's saves of it named as the game, from its old id; and what the module says of it kept on it. A game module's setup runs it once over its old folder. |
| [games-describe](../games/commands.md#games-describe) | Keep on each game's node, as its attributes, what its game module's list command says of it: its title as name, genre, description, year, developer, publisher, players, platform, and the game it needs. Search finds a game by them. An upload, a download and the move of the games run it. |
| [games-fetch](../games/commands.md#games-fetch) | Fetch a free game a game module offers, as Download on the Games page does: its release is fetched, checked against its SHA-256 and, a zip, unpacked, and what the module keeps of it moved into a new game in /archive/games, named as the offer or, when another game has that name, as the module and the offer (rover-demo), whose module's description is kept on it, or, for what is no game but what the module's games play on, into the module's data folder in /var/lib/games; readable by everyone when the offer is public. A game whose module fetches it itself is fetched with the module's own command, which names it as the offer. |
| [games-host](../games/commands.md#games-host) | Host a game that others here join, and whoever holds a share link to the game made with --sockets: its module's service runs it until you stop it with games-stop or nobody has played for five minutes. A game may be hosted many times over, up to 3 at once by one person and 8 at once in all. |
| [games-join](../games/commands.md#games-join) | The way into a hosted game: its socket node, which a player's page connects to and carries the game's datagrams both ways over, and the address the game connects to. |
| [games-list](../games/commands.md#games-list) | List the game modules installed and their games: each module's drop-in in /etc/games.d, and the games its list command answers, run as the caller. |
| [games-new](../games/commands.md#games-new) | Make a new game of a game module in /archive/games, empty, for an upload to fill: the Games page makes one for each game dropped on it. It takes the name given, or the first free one after it, 'name (2)' and on. |
| [games-of](../games/commands.md#games-of) | List one game module's games as its list command answers them, run as the caller, all it says of each kept: what its page plays them with. With a path, only the game there, as someone who opened a share link to it reads it, once the path is a game of the module's. |
| [games-relay](../games/commands.md#games-relay) | Run the games hosted of every game module whose players play peer to peer, passing each player's datagrams to the others; no game runs on the server (the games-relay service) |
| [games-repair](../games/commands.md#games-repair) | Find the games, and the files and folders in them, that someone who is not signed in could read, by way of any share link, and close them; everyone with an account reads them as before, and so does whoever has a link to the game. |
| [games-servers](../games/commands.md#games-servers) | List the games people host, of every game module or of one, with who plays in each. |
| [games-stop](../games/commands.md#games-stop) | Stop a hosted game, which drops everyone in it; the one who hosted it or an administrator may. |
| [search-game](../games/commands.md#search-game) | Search the games in /archive/games by their title, or by their genre, developer, publisher, platform or description. |

## Media

[All 30 in full](../media/commands.md).

| Command | What it does |
| --- | --- |
| [animated-repair](../media/commands.md#animated-repair) | Find the animated GIF, PNG and WebP pictures whose file does not say that they move, and mark them, so that their tile shows it and the viewer plays them. |
| [compute-fingerprint](../media/commands.md#compute-fingerprint) | Compute the fingerprints that find copies of a media file: SSCD for pictures and video keyframes, chromaprint for sound. |
| [detect-chapters](../media/commands.md#detect-chapters) | Find a video's cuts and write them as its chapters (metadata/chapters) |
| [embed-picture](../media/commands.md#embed-picture) | Embed a photo or a video's keyframes for search by what is in the picture. |
| [exif-extract](../media/commands.md#exif-extract) | Read a media file's metadata: the probe's dump and what it says of the file under metadata/exif, and its mimetype, dimensions, angle, duration, codec, whether a video is interlaced, whether a picture moves and whether it can be decoded on the file. Each module's hold command runs first, and a file it holds is not read unless forced. |
| [file-crop](../media/commands.md#file-crop) | Cut a part of a picture out at its own resolution, into a new file. |
| [file-restore](../media/commands.md#file-restore) | Restore a photo into a new version beside it: faded colours back, dust and scratches filled, blur taken out, grain lessened, a black-and-white one coloured, a small one enlarged; or a video: noise lessened, shake taken out. |
| [file-set-chapters](../media/commands.md#file-set-chapters) | Set where a video's chapters start, by hand: add, remove or move a cut. |
| [file-set-text](../media/commands.md#file-set-text) | Write the text in a picture by hand, in place of what was read from it. |
| [file-set-text-language](../media/commands.md#file-set-text-language) | Set the language the text in a picture is written in (or auto), and read the picture again in it. |
| [file-set-transcript](../media/commands.md#file-set-transcript) | Write what is said in a video or a recording by hand, in place of the transcript, from WebVTT on stdin. |
| [find-damage](../media/commands.md#find-damage) | Read how faded, dusty, scratched, blurred and shaken a picture is, and keep it on the file to find those worth restoring. |
| [fingerprints-scan](../media/commands.md#fingerprints-scan) | Announce every picture, video and recording that was never fingerprinted to the end: it has no fingerprintedAt. |
| [first-image-repair](../media/commands.md#first-image-repair) | Find the animated GIF and WebP pictures and the TIFFs, whose thumbnails an older media service made of the last frame or page, and make those again of the first, with the fingerprints and picture vectors made from them. |
| [generate-derivatives](../media/commands.md#generate-derivatives) | Generate web derivatives (still pictures, transcoded renditions, a document's PDF) for a media file or a document. |
| [index-document](../media/commands.md#index-document) | Extract text content and generate embedding for a document file. |
| [keyframes-repair](../media/commands.md#keyframes-repair) | Find the videos whose fingerprints or picture vectors lack a keyframe the graphics card failed on, and make those again. |
| [media-bridge](../media/commands.md#media-bridge) | Derive the facts of a media file itself from VFS mutations: arrived, changed, turned, removed, read, its renditions made, its text and transcript, and the unread files a moved directory carried (long-running) |
| [media-pool-kinds](../media/commands.md#media-pool-kinds) | The kinds of work a worker of the media pool takes, from the modules' drop-ins, as pipeline-worker's flags. |
| [media-reembed](../media/commands.md#media-reembed) | Embed the extracted texts, transcripts and hand-written descriptions already stored into the current text space, from the stored text alone. |
| [pictures-scan](../media/commands.md#pictures-scan) | Announce every photo and video whose picture vectors are not the model EMS embeds with now: its marker is missing or names another model. |
| [promote-exif-attrs](../media/commands.md#promote-exif-attrs) | Copy width/height/duration from a file's exif node onto the file node. |
| [read-text](../media/commands.md#read-text) | Read the text written in a picture and keep it for search. |
| [regenerate](../media/commands.md#regenerate) | Regenerate web derivatives for media files under a path. |
| [renditions-deinterlace](../media/commands.md#renditions-deinterlace) | Find the interlaced videos, such as digitised tapes, whose poster frames, playable copy or hover clip were made before EiN deinterlaced them, and have those made again. |
| [renditions-scan](../media/commands.md#renditions-scan) | Announce every file whose renditions are not those the rendition table names now: its marker is missing or names another table, a rendition was lost, or one was refused under a CPU budget EMS no longer runs. |
| [sound-repair](../media/commands.md#sound-repair) | Find the recordings taken for videos, such as voice memos in 3GP, and make them recordings. |
| [text-scan](../media/commands.md#text-scan) | Announce every file whose text, transcript or text vectors are missing or not what EMS makes now, found by their markers. |
| [transcribe-file](../media/commands.md#transcribe-file) | Transcribe audio or video into a timed WebVTT node with chunk embeddings. |
| [video-stream](../media/commands.md#video-stream) | Write a video as H.264 and AAC in fragmented MP4, made by the media service while it is read. |

## Recipes

[All 9 in full](../recipes/commands.md).

| Command | What it does |
| --- | --- |
| [recipe-categories](../recipes/commands.md#recipe-categories) | List the categories recipes are in, with how many are in each. |
| [recipe-cover](../recipes/commands.md#recipe-cover) | Make one of a recipe's pictures the one it is shown with; with none named, its first, when it has no cover yet. |
| [recipe-create](../recipes/commands.md#recipe-create) | Add a recipe: its title, and its ingredients, steps and the rest if you like. |
| [recipe-list](../recipes/commands.md#recipe-list) | List the recipes, by title, the newest first or the quickest first, in a category, ready within a time or with words in their title. |
| [recipe-rename](../recipes/commands.md#recipe-rename) | Give recipes the address their title gives now, or another, moving every link to them along. recipe-set does it by itself when the title changes. |
| [recipe-set](../recipes/commands.md#recipe-set) | Change what a recipe says; a field given empty is taken away, and a new title gives it a new address. |
| [recipe-show](../recipes/commands.md#recipe-show) | Show a recipe: its facts, ingredients and steps. |
| [recipes-repair](../recipes/commands.md#recipes-repair) | Find the recipes, and the files and folders in them, that someone who is not signed in could read, by way of any share link, and close them; everyone with an account reads them as before, and so does whoever has a link to the recipe. |
| [search-recipe](../recipes/commands.md#search-recipe) | Search recipes by title or description. |

## Todo

[All 19 in full](../todo/commands.md).

| Command | What it does |
| --- | --- |
| [events-todo](../todo/commands.md#events-todo) | Home's events from the todo lists: open items due around a day that are yours, given to you or to nobody. |
| [renamed-todo](../todo/commands.md#renamed-todo) | Write an account's new username in the todo items it is to do or has done, in everyone's lists. user-rename runs it; run it yourself only when it warned that the items still have the old name. |
| [todo-about](../todo/commands.md#todo-about) | List the items not done, on every list you can see, that are about a path: that link to it, such as a picture, an album or a person. With no path, every item that links to anything; with --done the done ones too. |
| [todo-add](../todo/commands.md#todo-add) | Add an item to a todo list, a markdown file named for when it was added, with the day it is due, who is to do it, its kind and the item it sits under if you like. On a list with a key it gets the next number, such as ABC-42, or the one --number gives when that is free, and is named for it. |
| [todo-archive](../todo/commands.md#todo-archive) | Put done todo items away in their list's archived/, which is no column of the board. todo-move or todo-done --undo takes one out again. |
| [todo-comment](../todo/commands.md#todo-comment) | Comment on a todo item: the text, in markdown, from --text or stdin, in a file of yours under the item's comments/, named for when. With --edit or --delete, change or delete a comment of your own instead. |
| [todo-comments](../todo/commands.md#todo-comments) | Show the comments on a todo item, oldest first, each with who wrote it and when. |
| [todo-done](../todo/commands.md#todo-done) | Mark a todo item done, with who did it and when, moving it to the list's done/; with --undo, not done again and back in the list's Todo. |
| [todo-history](../todo/commands.md#todo-history) | Show what has happened to a todo item, oldest first, as the audit trail recorded it: who added it, changed its text, moved it between columns or renamed it, and when. What changed in its text is not recorded; its comments say when they were written themselves. |
| [todo-item](../todo/commands.md#todo-item) | Show one todo item: its title, description, due day, who is to do it, its kind, number and parent, how far the items under it are done, its column and its links. |
| [todo-items](../todo/commands.md#todo-items) | Show a todo list's board: its columns, Todo (the list itself), each folder in it, then Done (its done/), and the items of each in their order. archived/ is left out. |
| [todo-link](../todo/commands.md#todo-link) | Link a todo item to what it is about, such as a picture or an album: a softlink under the item's file, named as what it points at. rm takes one away. |
| [todo-list-create](../todo/commands.md#todo-list-create) | Make a todo list, a folder named by its title: your own, in ~/todos, or with --group one every member of the group shares, in the group's shared home. |
| [todo-list-set](../todo/commands.md#todo-list-set) | Change a todo list's settings: the key that numbers each item added from then on (ABC-1, ABC-2, …), and the kinds of item it has, each with a colour, an icon and the kinds it may sit under. Items already there are left as they are. |
| [todo-lists](../todo/commands.md#todo-lists) | List the todo lists you can see: your own, then those in the shared homes of your groups. |
| [todo-members](../todo/commands.md#todo-members) | List who an item of a todo list may be given to: the members of the list's group, or you for a list of your own. |
| [todo-mine](../todo/commands.md#todo-mine) | List what is left for you to do: items not done given to you on any list, and your own lists' items not done given to nobody, soonest due first, each with its column; with --done the done ones too. |
| [todo-move](../todo/commands.md#todo-move) | Move a todo item to another column of its list's board, at its end, or put it just before or just after another item, with an order between its new neighbours'. Into done/, or another column that is done, it is marked done, and out of one not done. What sits under it stays where it is. |
| [todo-set](../todo/commands.md#todo-set) | Change a todo item's title, its description, the day it is due, who is to do it, its kind or the item it sits under. A kind or parent is checked against the list's kinds. |

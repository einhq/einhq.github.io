<!-- Written by tools/reference.ts from `docs commands` on a running EiN: make reference, never by hand. -->

# Games commands

The commands the games module adds. They are there once the module is installed. 10 of them, by name. Every command also says this with `--help`; [Commands](../reference/commands.md) explains how to read an entry.

[games-fetch](#games-fetch) · [games-folders](#games-folders) · [games-host](#games-host) · [games-join](#games-join) · [games-list](#games-list) · [games-of](#games-of) · [games-relay](#games-relay) · [games-servers](#games-servers) · [games-shelf](#games-shelf) · [games-stop](#games-stop)

## G

### `games-fetch`

Fetch a free game a game module offers into the module's folder, as Download on the Games page does: its release is fetched, checked against its SHA-256 and, a zip, unpacked, and what the module keeps of it moved into place, where nothing is already, readable by everyone when the offer is public; a game whose module fetches it itself is fetched with the module's own command.

<small>administrators only · changes things</small>

```text
games-fetch <module> <game>
```

| Argument   | What it is                                     |
| ---------- | ---------------------------------------------- |
| `<module>` | the game module, as games-list lists it.       |
| `<game>`   | the game, by its id among the module's offers. |

```bash
games-fetch rover demo
```

### `games-folders`

Keep each game module's folder out of the media work, so the pictures in it are not taken for the family's photos: give it an empty processing attribute. The games-folders pipeline does it for a game module's folder as it is made.

<small>administrators only · changes things</small>

```text
games-folders <folder>
```

| Argument   | What it is                                               |
| ---------- | -------------------------------------------------------- |
| `<folder>` | one game module's folder; every module's when not given. |

```bash
games-folders
games-folders /groups/users/rover
```

With `JSON_OUTPUT=1`: One entry per game module: its name, its folder and what was done: kept (given the attribute now), already (it had it) or missing (the folder is not there yet).

### `games-host`

Host a game that others here join, and whoever holds a share link to the game made with --sockets: its module's service runs it until you stop it with games-stop or nobody has played for five minutes.

<small>changes things</small>

```text
games-host [--max=<number>] [--mode=<string>] [--bots=<string>] [--fill=<number>] [--frags=<number>] [--minutes=<number>] <module> <game> <map>
```

| Argument   | What it is                                                                                                 |
| ---------- | ---------------------------------------------------------------------------------------------------------- |
| `<module>` | the game module, as games-list lists it.                                                                   |
| `<game>`   | the game, by its id in the module, as games-list lists it.                                                 |
| `<map>`    | the map to start on, one of the game's; the first of the module's usual maps the game has, else its first. |

| Option               | What it does                                                                                                                                                                |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--max=<number>`     | how many may play, from 2 to the module's most; the module's usual number when not given.                                                                                   |
| `--mode=<string>`    | how the game is played, one of the module's modes; its first when not given.                                                                                                |
| `--bots=<string>`    | bots play too, at this skill, one of the module's, for a game and a mode its module's bots play: they take the seats nobody has, and each gives theirs up as someone joins. |
| `--fill=<number>`    | how many play, bots among them, while nobody else has joined, from 2 to --max; --max when not given.                                                                        |
| `--frags=<number>`   | the frags a player reaches to end the match, 0 for no limit, for a game and a mode its module's engine has a frag limit in; 20 when not given.                              |
| `--minutes=<number>` | the minutes a match lasts, 0 for no limit, for a game and a mode its module's engine has a time limit in; no limit when not given.                                          |

```bash
games-host arcade demo
games-host arcade full arena2 --max 4 --mode coop
games-host arcade full arena2 --max 8 --bots hard --fill 4
games-host arcade full arena2 --frags 30 --minutes 15
```

With `JSON_OUTPUT=1`: The hosted game as its server.json has it once it runs: id, module, game, path (where the game is), servers (the folder its hosted games are in), title, family, map, mode, maxPlayers, watchers (how many more may watch, a relayed game whose module says so), bots (skill and fill, when it has bots), limits (frags and minutes that end a match, 0 for none, each the engine of its module has), startedBy, startedAt, state and players.

### `games-join`

The way into a hosted game: its socket node, which a player's page connects to and carries the game's datagrams both ways over, and the address the game connects to.

<small>reads only</small>

```text
games-join [--game=<path>] <id>
```

| Argument | What it is                                       |
| -------- | ------------------------------------------------ |
| `<id>`   | the hosted game's id, as games-servers lists it. |

| Option          | What it does                                                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--game=<path>` | Look only at the game at this path, its folder or its file: all a share link's visitor to it reads, who may not look through the module's games. |

```bash
games-join k3x9
games-join k3x9 --game /groups/users/arcade/demo
```

With `JSON_OUTPUT=1`: The hosted game's id, its module, the game's id, title and family, its map, the path of its socket, and the address the game connects to.

### `games-list`

List the game modules installed and their games: each module's drop-in in /etc/games.d, and the games its list command answers, run as the caller.

<small>reads only</small>

```text
games-list
```

```bash
games-list
```

With `JSON_OUTPUT=1`: The game modules (title, icon, the route a game is played at, its list and fetch commands, its folder, the rules it takes dropped files by, how it plays together, how to add its games in Markdown), every game each lists (id, module, title, installed or offered, size or download, cover, path, when it was added, family, maps), installed games first, and what could not be read: a drop-in that is wrong, a list command that failed.

### `games-of`

List one game module's games as its list command answers them, run as the caller, all it says of each kept: what its page plays them with. With a path, only the game there, as someone who opened a share link to it reads it, once the path is a game's in the module's folder.

<small>reads only</small>

```text
games-of <module> [<path>]
```

| Argument   | What it is                                                                 |
| ---------- | -------------------------------------------------------------------------- |
| `<module>` | the game module, as games-list lists it.                                   |
| `[<path>]` | only the game at this path in the module's folder: its folder or its file. |

```bash
games-of rover
games-of rover /groups/users/rover/demo
```

With `JSON_OUTPUT=1`: One entry per game, as the module's list command answers it: id, title, state, and whatever else the module says of it; with a path, the game there, or none when the path is no game's in the module's folder.

### `games-relay`

Run the games hosted of every game module whose players play peer to peer, passing each player's datagrams to the others; no game runs on the server (the games-relay service)

<small>administrators only · changes things</small>

```text
games-relay
```

```bash
service restart games-relay
```

### `games-servers`

List the games people host, of every game module or of one, with who plays in each.

<small>reads only</small>

```text
games-servers [--module=<string>] [--game=<path>] [--relay] [--count]
```

| Option              | What it does                                                                                                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--module=<string>` | Only the games of this game module.                                                                                                                                                |
| `--game=<path>`     | Only the games hosted of the game at this path, its folder or its file, looking nowhere else: all a share link's visitor to it reads, who may not look through the module's games. |
| `--relay`           | Only the games the games-relay service runs: those of the modules whose players play peer to peer.                                                                                 |
| `--count`           | Say only how many games run and how many play, in one line.                                                                                                                        |

```bash
games-servers
games-servers --module arcade --count
games-servers --game /groups/users/arcade/demo
```

With `JSON_OUTPUT=1`: One entry per hosted game: its id, its module, the game's id, where it is (path), the folder its hosted games are in (servers), its title and family, the map, the mode, how many may play, who hosted it and when, its state (starting, running or failed, with the error), and its players with their frags, pings and seats.

### `games-shelf`

Put games of a module with a shelf on your own shelf, which the Games page shows you, or with --everyone, as the administrator, on the module's, which it shows everyone; -d takes them off. Without a path, list what is on both.

<small>changes things</small>

```text
games-shelf [--everyone] [-d] <path>...
```

| Argument    | What it is                                           |
| ----------- | ---------------------------------------------------- |
| `<path>...` | the games, where they are, as games-list lists them. |

| Option       | What it does                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------ |
| `--everyone` | the module's shelf, which shows the games to everyone who reads its folder; the administrator's. |
| `-d`         | take the games off the shelf.                                                                    |

```bash
games-shelf
games-shelf /groups/users/rover/star-rover
games-shelf --everyone /groups/users/rover/star-rover
games-shelf -d /groups/users/rover/star-rover
```

With `JSON_OUTPUT=1`: Without a path, the games on a shelf (the shelf, everyone or own; the module; where the game is). With paths, { ok: true } in JSON mode.

### `games-stop`

Stop a hosted game, which drops everyone in it; the one who hosted it or an administrator may.

<small>changes things</small>

```text
games-stop <id>
```

| Argument | What it is                                       |
| -------- | ------------------------------------------------ |
| `<id>`   | the hosted game's id, as games-servers lists it. |

```bash
games-stop k3x9
```

With `JSON_OUTPUT=1`: Nothing; the game is stopped and its folder gone.

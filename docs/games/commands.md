<!-- Written by tools/reference.ts from `docs commands` on a running EiN: make reference, never by hand. -->

# Games commands

The commands the games module adds. They are there once the module is installed. 14 of them, by name. Every command also says this with `--help`; [Commands](../reference/commands.md) explains how to read an entry.

[games-added](#games-added) · [games-adopt](#games-adopt) · [games-describe](#games-describe) · [games-fetch](#games-fetch) · [games-host](#games-host) · [games-join](#games-join) · [games-list](#games-list) · [games-new](#games-new) · [games-of](#games-of) · [games-relay](#games-relay) · [games-repair](#games-repair) · [games-servers](#games-servers) · [games-stop](#games-stop) · [search-game](#search-game)

## G

### `games-added`

Sort the games an upload added into new ones and copies of a game of their module already here, and remove the copies: a game of one file is the same as another whose file's SHA-256 is its, one of more files as another holding the same files. What the module says of each new game is kept on its node (games-describe). The Games page runs it as an upload lands, and says which games were here already.

<small>changes things</small>

```text
games-added <path>...
```

| Argument    | What it is                                                            |
| ----------- | --------------------------------------------------------------------- |
| `<path>...` | the games the upload added, where they are, as games-list lists them. |

```bash
games-added '/archive/games/Star Rover (2)'
```

With `JSON_OUTPUT=1`: The games that are new, by their paths, and the copies removed, each with the path it had and the path of the game already here it copied.

### `games-adopt`

Make a game from where a game module kept it before games were nodes, a file or a folder, a game of the module in /archive/games: the file, or the folder's files, moved into it and the folder removed; the links that led to the game, players' favourites, led to it; each player's saves of it named as the game, from its old id; and what the module says of it kept on it. A game module's setup runs it once over its old folder.

<small>administrators only · changes things</small>

```text
games-adopt [--id=<string>] <module> <path> <name>
```

| Argument   | What it is                                             |
| ---------- | ------------------------------------------------------ |
| `<module>` | the game module that plays it.                         |
| `<path>`   | where the game was, its file or its folder.            |
| `<name>`   | the game's name in /archive/games, its id from now on. |

| Option          | What it does                                                                                 |
| --------------- | -------------------------------------------------------------------------------------------- |
| `--id=<string>` | the game's id before, which its players' saves folders are named by; its name when left out. |

```bash
games-adopt rover /groups/users/rover/star.rvr star
games-adopt rover /groups/users/rover/STAR star --id star-rover
```

With `JSON_OUTPUT=1`: Where the game is now, and how many files, links and players' saves folders moved.

### `games-describe`

Keep on each game's node, as its attributes, what its game module's list command says of it: its title as name, genre, description, year, developer, publisher, players, platform, and the game it needs. Search finds a game by them. An upload, a download and the move of the games run it.

<small>changes things</small>

```text
games-describe <path>...
```

| Argument    | What it is                    |
| ----------- | ----------------------------- |
| `<path>...` | the games, in /archive/games. |

```bash
games-describe '/archive/games/Star Rover'
```

With `JSON_OUTPUT=1`: One entry per game: its path and the attributes written, or why none were.

### `games-fetch`

Fetch a free game a game module offers, as Download on the Games page does: its release is fetched, checked against its SHA-256 and, a zip, unpacked, and what the module keeps of it moved into a new game in /archive/games, named as the offer or, when another game has that name, as the module and the offer (rover-demo), whose module's description is kept on it, or, for what is no game but what the module's games play on, into the module's data folder in /var/lib/games; readable by everyone when the offer is public. A game whose module fetches it itself is fetched with the module's own command, which names it as the offer.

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

With `JSON_OUTPUT=1`: Where the game is, its path; for what is no game, the module's data folder.

### `games-host`

Host a game that others here join, and whoever holds a share link to the game made with --sockets: its module's service runs it until you stop it with games-stop or nobody has played for five minutes. A game may be hosted many times over, up to 3 at once by one person and 8 at once in all.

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
games-join k3x9 --game '/archive/games/Star Rover'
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

With `JSON_OUTPUT=1`: The game modules (title, icon, the route a game is played at, its list and fetch commands, the rules it takes dropped files by, how it plays together, how to add its games in Markdown), every game each lists (id, module, title, installed or offered, size or download, cover, path, when it was added, family, genre, maps), installed games first, and what could not be read: a drop-in that is wrong, a list command that failed.

### `games-new`

Make a new game of a game module in /archive/games, empty, for an upload to fill: the Games page makes one for each game dropped on it. It takes the name given, or the first free one after it, 'name (2)' and on.

<small>changes things</small>

```text
games-new <module> <name>
```

| Argument   | What it is                                                              |
| ---------- | ----------------------------------------------------------------------- |
| `<module>` | the game module that plays it, as games-list lists it.                  |
| `<name>`   | the game's name: what was dropped, a file's name without its extension. |

```bash
games-new rover 'Star Rover'
```

With `JSON_OUTPUT=1`: Where the game is, its path.

### `games-of`

List one game module's games as its list command answers them, run as the caller, all it says of each kept: what its page plays them with. With a path, only the game there, as someone who opened a share link to it reads it, once the path is a game of the module's.

<small>reads only</small>

```text
games-of <module> [<path>]
```

| Argument   | What it is                                                          |
| ---------- | ------------------------------------------------------------------- |
| `<module>` | the game module, as games-list lists it.                            |
| `[<path>]` | only the game at this path, a game of the module in /archive/games. |

```bash
games-of rover
games-of rover '/archive/games/Star Rover'
```

With `JSON_OUTPUT=1`: One entry per game, as the module's list command answers it: id, title, state, and whatever else the module says of it; with a path, the game there, or none when the path is no game of the module's.

### `games-relay`

Run the games hosted of every game module whose players play peer to peer, passing each player's datagrams to the others; no game runs on the server (the games-relay service)

<small>administrators only · changes things</small>

```text
games-relay
```

```bash
service restart games-relay
```

### `games-repair`

Find the games, and the files and folders in them, that someone who is not signed in could read, by way of any share link, and close them; everyone with an account reads them as before, and so does whoever has a link to the game.

<small>administrators only · reads only</small>

```text
games-repair [--apply]
```

| Option    | What it does                                      |
| --------- | ------------------------------------------------- |
| `--apply` | Close them (default is to say how many there are) |

```bash
games-repair
games-repair --apply
```

With `JSON_OUTPUT=1`: open: how many games, files and folders were open to everyone, and applied: whether they are closed now.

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
games-servers --game '/archive/games/Star Rover'
```

With `JSON_OUTPUT=1`: One entry per hosted game: its id, its module, the game's id, where it is (path), the folder its hosted games are in (servers), its title and family, the map, the mode, how many may play, who hosted it and when, its state (starting, running or failed, with the error), and its players with their frags, pings and seats.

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

## S

### `search-game`

Search the games in /archive/games by their title, or by their genre, developer, publisher, platform or description.

<small>reads only</small>

```text
search-game [--kinds] [-l <number>] <query>
```

| Argument  | What it is         |
| --------- | ------------------ |
| `<query>` | Search query text. |

| Option        | What it does                                                |
| ------------- | ----------------------------------------------------------- |
| `--kinds`     | print the content kinds this provider can return, and exit. |
| `-l <number>` | Max results per channel (default 10)                        |

```bash
search-game 'star rover'
search-game platform
```

With `JSON_OUTPUT=1`: matching games, one row per channel that found them (name, description), best first within each.

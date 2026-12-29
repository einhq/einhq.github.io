# Games

The Games module gives EiN a **Games** page: a card for each game you can play in the browser, on
the computer you sit at, with the keyboard and the mouse. Your saved games and settings are kept in
your home, so you go on where you left off on any computer. A game can be played together by the
people here, and shared by a link with someone who has no account here. This page is for everyone
who plays, and for the administrator who sets the games up.

The games themselves come from **game modules**. Games names none of them: each game module brings
the engine that plays its games and the commands that fetch and list them, and Games gives every one
of them the same page, the same saves and the same way of playing together. A game's engine runs
beside the page in the browser, in a worker of its own, and reads the game's files from EiN as it
needs them, so a large game starts without downloading all of it first.

## Install it

Game modules are made by others than EiN, and are not among EiN's published modules: install one
from its repository's address, as [Modules from other places](../admin/modules.md#modules-from-other-places)
describes, or by name once its organisation is one of your **Module sources**:

```bash
# in EiN's terminal, as the administrator
mod install https://forge.example/someone/module-rover
```

A game module needs Games, and `mod install` installs Games along with it. You can also install
Games by itself, `mod install games`, but its page then says that no game module is installed.
[Modules](../admin/modules.md) covers installing, updating and removing modules.

**Games** is then in the sidebar, under **Browse**, for everyone who is signed in.

## The Games page

**Games** has every installed game, on the three tabs that
[every page of things](../guide/interface.md#start-cards-and-list) has:

- **Start** has **Your favourites** first, then a shelf for each genre with at least two games, the
  fullest first, whose title opens all of it, and the rest on **Other games**.
- **Cards** and **List** have every game, in the order you choose. The cards are drawn as you scroll,
  so a page of hundreds of games opens as fast as one of a few.

A card has the game's picture, whole, and its name, and under it the year it is from, what it was
made for, and how many can play it, as far as its game module says; with neither year nor machine it
names the module. A card opens the game's own page.

On the right of the filter box, **Genre** shows every game of one genre, such as **Shooter**,
**Platform** or **Strategy**, a favourite or not, or **Every genre**. It lists the genres the games
have, as their game modules say them, and the modules name genres alike, so one genre brings
together the games of every module; a game whose module knows no genre for it shows under **Every
genre** alone. **Genre** is there when the games have more than one way to narrow them. Type in
**Filter games…** to narrow what the genre shows, by title, genre or game module. Beside **Genre**,
the sort puts the installed games in order: **Name (A-Z)**, as they first show, **Latest made**, the
youngest games first, or **Newest added**,
the games put on EiN last first. On a phone, both are in the menu of the button beside the filter
box. The free downloads are always in order of their names. **Games** at the top
of a game's page goes back to the page as you left it, filtered and in the order you chose.

Above the games, **Playing now** lists the servers of games that run here, of every game module,
while there are any: a row each with the game's picture and title, whose server it is and how it is
played, such as "anna's server · arena3 · deathmatch · 1/4 playing". A row opens the game's page with
that server's **Join** first at the foot of its frame (see [Play together](#play-together)).

Under **Free downloads** are the games a game module offers but that are not here yet, such as a
free demo or a game whose makers gave it away, a line each with what it is. Only an administrator
downloads one, since it comes from the internet: the button at the end of its line, which says how
much it downloads. Everyone else sees "An administrator can download them."
Once it is downloaded, it moves up among the installed games.

To the administrator, the page also lists at its foot what the game modules could not answer, such
as a game module whose list of games failed.

### Favourites

Your favourite games are the first shelf on **Start**, so the games you play are not lost among the
hundreds a module for a console may have. The heart at the top right of a card's picture makes the
game one of your favourites, and takes it out again. It is filled, and always there, while the game is
one; with a mouse, another game's shows as you point at its card.

Favourites are your own, the same ones you give pictures on the Media page, kept as links in your
home's `stars` folder (`star`, in EiN's terminal). A game keeps its heart when it is moved or
renamed. The guest has no favourites, and sees no hearts.

## Play a game

Choose a game's card. Its page has the game's picture and title in the header, at its foot, with
**Games ›** above the title to go back, and its buttons at the bottom right. Under the title are what
the game is, for a game its module knows, and how it is played: its keys, what a click does now,
that <kbd>F8</kbd> takes a screenshot when you are signed in, and that <kbd>F11</kbd> toggles
fullscreen. Below
is the game's frame, its cover whole and dimmed behind the play button, at the game's shape,
until the game runs and again after it ends. Choose the play button to start it: a spinner stands
over the cover until the game draws its first picture, with what the game says it is doing under
it, how far it has come, and how much it has fetched; the first start of a large game in a browser
takes longest, as the browser keeps what the game read for the next.

- **The keyboard**: while the game has the keyboard, it takes every key it uses, before EiN does, so
  EiN's own shortcuts wait until you leave the game. A key held down with <kbd>⌘</kbd> (Meta) stays
  the browser's. Click the game to give it the keyboard back, after clicking elsewhere on the page.
- **The mouse**: in a game played with the mouse, a click on the game gives it the mouse: the
  pointer disappears, and moving the mouse turns or aims. <kbd>Escape</kbd> gives the mouse back.
  In a game that says when its menu is up, the mouse is yours while the game's menu or console is
  up and the game's again when you close it, and the <kbd>Escape</kbd> that gives the mouse back
  opens the menu too. If the browser does not hand the mouse back as the menu closes (Chrome does
  not after you took the mouse back with <kbd>Escape</kbd>), click the game. The line under the title says
  which is the case.
- **The keys, drawn**: a game module may draw its game's controller, such as a console's pad. On a
  computer with a mouse, a wide enough header then shows it on a dark panel at its top right, above the
  buttons, with your
  key on each of its buttons, and beside it a row for each of the game's other keys, ending with
  <kbd>F8</kbd> **Screenshot**, when you are signed in, and <kbd>F11</kbd> **Fullscreen**, which
  you can click as the screenshot and fullscreen buttons. The line under the title then
  leaves the keys to the panel. **Keys** under **⋮** in the header shows the controller in a dialog,
  also where the header is too narrow for the panel: click a button on it, then press the key you
  want for it, or <kbd>Escape</kbd> to keep the one it has. A button that had that key takes the old
  one, and **Reset** goes back to the game module's own keys. Your keys are kept by the game module,
  for you alone, on every computer.
  A game whose keys are bound in its own menus has them shown only, and the dialog says where in the
  game they are changed.
- **Fullscreen**: <kbd>F11</kbd>, or the button in the header, shows the running game on the whole
  screen, and again leaves it; a game may offer it in its own video menu as well. On a computer a
  game always starts in the page, since a browser goes fullscreen only when you press a key or click. In
  fullscreen the game keeps the mouse, its menus up or not, and <kbd>Escape</kbd> is the game's
  alone: turn fullscreen off, press <kbd>F11</kbd>, or quit the game to leave. That takes Chrome or
  Edge, with EiN's address starting `https://` (or on the computer EiN runs on); holding
  <kbd>Escape</kbd> down still leaves fullscreen there. Elsewhere, and in Firefox and Safari,
  <kbd>Escape</kbd> leaves fullscreen, and the game carries on in the page with its menu open.
- **Sound off** and **Sound on**, the loudspeaker in the header, turn the game's sound off and on.
  Your browser remembers it, for every game.
- **Quit** from the game's own menu ends the game, and the page shows the play button again.

### Play on a phone or a tablet

Every game is played on the whole screen of a phone or a tablet, on its side. A game whose module
draws controls for a touch screen, such as a console's pad or a shooter's buttons, is played without
a keyboard; one played with clicks takes a tap as a click. The line under the title says how:

- **Play** shows the game on the whole screen and turns the screen on its side, where the browser
  lets a page (Chrome on Android does). Turning the phone on its side on a game's page does the same:
  it starts the game, or goes on with a paused one.
- On its side, the controls stand left and right of the game: the d-pad on the left, the buttons on
  the right, as the game's module draws them, with a short buzz for each press where the phone has
  one. The d-pad is a joystick: put your thumb on it and slide, and its knob follows, pressing the
  direction you push towards, two at a diagonal; a tap on one of its arrows presses that direction.
  In a game that turns with the mouse, left and right on the joystick turn slowly near its middle
  and faster the further out you push, so you can aim finely, and a quick tap in its middle may use
  or open, as its knob says. Such a game may also have an upright slider by its right edge: slide
  up or down to look, faster the further from its middle, and let go to stop and level the view;
  while sliding, move your thumb a little to one side to do what that side says, such as jump or
  fire. A button such as **Run** may stay on from one tap to the next, lit while it is.
  Slide a finger from one button to the next to press it instead, or put it between two to
  press both. On a tablet, whose screen has less room beside the game, they stand over its edges.
  In a game that looks around with the mouse, drag a finger over the game, between the controls, to
  turn and look. A game whose own buttons are small, as a strategy game's, may bring them out to the
  sides instead: each shows that part of the game's screen as the game draws it, larger, and a tap on
  it clicks the game's button there. Its module may play a finger over the game as the mouse too,
  with a double tap for the right button.
- A game that takes text, such as a player's name, a saved game's or a chat line, has a keyboard
  button at the top: a tap brings up the phone's keyboard and the next puts it away. What you type
  reaches the game as a US keyboard's keys, a letter with an accent as the letter alone (é as e), and
  the keyboard's corrections as erasing and typing again. Where the game's module can tell that the
  game waits for text, the keyboard comes up by itself as the field opens and goes once it closes.
- **Back** leaves the whole screen and pauses the game, its sound with it, and so does holding the
  phone upright again, or turning the screen to portrait. Where the browser cannot tell how the
  phone is held (EiN opened at an address starting `http://`, or Safari, which asks first), a pause
  button stands at the top instead. **Play** over the paused game, or turning the phone on its side
  again, goes on where it stood; if the browser refuses the whole screen, the game waits paused
  for a tap on **Play**. A game played together is not paused, since the others play on.
- While the game runs, the screen stays on, so a game played with a gamepad, or watched, does not
  go dark; a paused one lets the phone sleep. Browsers allow that only at an address starting
  `https://`; see [Ports, HTTPS and remote access](../admin/network.md).

Where a browser shows no page on the whole screen, as Safari on an iPhone, the game covers the page
on its side instead.

#### Lay out a game's controls

Each game can have controls of its own: only the buttons it uses, where they suit it, and named for
what they do in it, such as **Jump** rather than **A**. Pause the game and choose **Edit controls**
under the play button; the controls stand beside the paused game, with a panel at the top.

- Drag a control to move it, beside the game or over it: each side reaches to the middle of the
  screen, so a button moved or made larger towards the middle stands over the game, and a tap on it
  there presses it while a tap on the game elsewhere stays the game's.
- Tap a control to pick it: the panel then takes a new name for a button (leave it empty for the
  game module's own), makes it smaller or larger, hides it or shows it again, and moves it to the
  other side. A hidden control is drawn faint while you edit, to be shown again.
- **Done** keeps the layout, **Reset** goes back to the game module's, and **Cancel** or **Back**
  leaves it as it was.

The layout is the game's, for everyone who plays it here, as its picture is: it is kept with the
game, so a share link's visitor plays with it too. Changing it takes an account and the right to
write the game's files.

A game stands still while its page is hidden, such as in another tab, and its sound waits with it.
Leaving the page stops the game. When a game stops by itself with an error, the frame says so, with
the last lines the game wrote, which often say why, and **Play again**. A game that broke down, with
an error such as "memory access out of bounds", also says where in its code it did, the line under
the error: worth handing on with the error when reporting it.

### Start on a map

Some games can start on any of their maps, rather than at their own beginning. Their page has a
**Play on a map** button (a map) in the header. It opens a list of the game's maps, with their titles
where the game has them, and a filter at its top: type part of a map's name or title, such as
`arena`, and choose `arena3` to start the game there.

### Saved games and settings

When you are signed in, what the game writes for you, its saved games and its settings, is kept in
your home, in a folder of each game's: `~/.games/rover/classic` for the game `classic` of a game
module named `rover`. The next time you play the game, on any computer, it reads them from there, and its
own menus list your saved games. Nobody else sees them, and each game has its own, so a save is only
ever loaded into the game it was made in, or into an expansion of that game, which shares its
folder. A game module may keep your settings once for all its games, in `~/.games/rover` itself, so your key bindings are the same whichever of its games you play.
Without an account nothing is kept beyond the page.

### Screenshots

When you are signed in, <kbd>F8</kbd> while the game has the keyboard, or **Take screenshot**
under **⋮** in the header, saves what is on the screen as a picture in your home, in a folder of
each game's: `~/.games/.screenshots/rover/classic` for the game `classic` of a game module named
`rover`. The file is named by when you took it, such as `2026-12-01_14-03-22.png`, with `_2` and
so on added for more taken in the same second, and the game goes on running. The picture is the frame as the game draws it, at its own size, without the page
around it.

<kbd>F8</kbd> is the page's then, not the game's: in Doom and Duke Nukem 3D, where it turns the
game's messages on and off, it takes a screenshot instead.

### Use a frame as the game's picture

While a game runs, **Use this frame as cover** under **⋮** in the header takes what is on the screen
at that moment as the game's picture: its title screen, say, or a moment you like. The game goes on
running. The picture is the frame as the game draws it, at its own size, and it is the game's for
everyone here, on its card and behind the play button, until someone takes another. It is offered for
the games whose module says where a game's picture goes; writing it needs the right to write there,
as the games themselves do.

### Delete a game

**Delete game** under **⋮** in the header removes the game's files from EiN, for everyone who plays
here, after asking. What players keep of it, their saves, stays in their homes. Deleting it needs
the right to remove its files, which an administrator has.

## Add games and maps by dropping them

Drop a game's files or folder anywhere on the Games page to add it, and drop a map to add it to a
game you have. While you drag files over the page it says "Drop games and maps to add them".
**Upload files** and **Upload folder** in the header pick them instead; what you pick goes where a
drop of it would.

How each game module wants its games put together, which files a game is, how its folder is laid
out, where its music goes and in which format, is under **?** in the header (**How to add games**,
also on the page while it has no games): a card for each installed game module, with examples of
the files and folders it takes.

Each game module says which files are its own: by their names, such as a name ending in `.rvr`; for
a folder, by a file at its top; and for a file, by the bytes it starts with. The page tries every
thing you drop, a file or a folder, against each module's rules, without uploading anything first:

- When exactly one place takes it, it is uploaded there: a game is a new game of its game module,
  named after what you dropped, and a map goes into the `maps/` folder of the game it is for. A
  folder of games, such as a console's folder of ROMs, is a new game for each of them.
- When more than one place could take it, such as a map that two of your games can play, or when no
  game module recognises it, a dialog, **Where do they go?**, asks for each such thing where it goes.
  A recognised thing has the first place chosen already; one nobody recognised can be a new game of
  any game module or go into any installed game. **Leave it out** uploads it nowhere. **Upload** sends
  the rest.

What is uploaded goes through EiN's uploads, as any upload does, and once it has landed, a notice
says what went where, such as "Uploaded level9.map, a Star Rover map, into Star Rover › maps", and
the cards are read again. Nothing starts by itself: a new game is a new card, and a new map is
played from its game's page, with **Play on a map** or as the map to host a game on.

A game that is here already is not added twice. As the upload lands, each game it brought is
compared with its module's games by its files' contents, whatever it is called: a game that is one
file by that file, a folder by the files in it. A copy is removed again, and a notice says so,
"Sonic The Hedgehog was here already". A game whose name a game here has already, such as a second
`ID1`, is made under a name of its own, `ID1 (2)`, rather than added to that game.

Every game is kept in the archive, in `/archive/games`, one game each, whatever module plays it, with
what is known of it: its title, genre, year, who made it. Search and the finder (<kbd>Ctrl</kbd>+<kbd>K</kbd>)
find a game by them, and open its page.

### Game pictures are not photos

The games in `/archive/games`, and every picture in them, such as a game's cover, are kept out of
EiN's media work and the library's views: their faces are not looked for, their text is not read,
and they are not among the photos, the timeline or the pictures search finds, as the family's photos
are. They are given sizes all the same, so that a game found by search shows its cover. Games gives
the folder the `processing` attribute `["renditions"]`
([Which processing a folder wants](../concepts/pipelines.md#which-processing-a-folder-wants)) and
marks it unlisted as it is set up.

## Share a game by a link

You can send a game to someone who has no account here, as you send an album: they open the link in
their browser and play it, alone or on a server of it that runs here.

1. On the game's page, choose **⋮ → Access**.
2. Under **Share with a link**, choose **Create link**, and how long it works.
3. Copy the address and send it to them.

Whoever opens the link sees the game's page and nothing else of EiN. They play the game as you do,
and join a server of it while one runs (see [Play together](#play-together)), under the name they give
in the game's own settings. Nothing of theirs is kept: no saved games and no settings, so the next
time they start over. They cannot start a server, and they write nothing on EiN but what they send
the game's server.

The link works until it expires, or until you choose **Delete link** in the same dialog, which also
drops them from a server they play on. The **Access** dialog's other rows share the game with people
and groups who have accounts, as for anything else ([Access](../guide/access.md)).

Two things make a link work for someone outside your home:

- EiN has to be reachable from outside. When the administrator sets EiN's **Public address**
  ([`CFG_PUBLIC_URL`](../reference/settings.md#cfg_public_url)), links are made with it, whatever
  address you opened EiN at; without it, open EiN at the address they reach before you copy the link.
- The game's module has to list a game by its folder, which is what the link opens. A game module
  that does not has no **Access** in the menu.

### Games from an earlier version

Up to version 0.4.5 of the Games module, a game's files could also be read by someone who had opened
any share link, an album's say, and knew EiN's commands. The update closes the games to them by itself,
once, within minutes of the start. Everyone with an account plays them as before, and a link to a game still opens that game. In EiN's
terminal, as the administrator, `games-repair` says how many games, files and folders are still open
that way, and `games-repair --apply` closes them. Run it after restoring a backup or a game from the
trash from before the update, or after moving in files from elsewhere that anyone may read. A game you
had shared with **Visitors who are not signed in** is closed to them too: share it again in its
**Access** dialog. So are the games on a screen that shows things as a group other than **Users**,
until they are shared with that group.

What is [mounted](../concepts/files.md#mounts-parts-of-the-tree-kept-elsewhere) in the games folder is closed too, except where EiN cannot do it:
a mount that is read-only, or a host folder or an SFTP server, which keeps no access lists, so that closing
it would close it to everyone with an account too, or a mount whose disk or machine is away. The rest is closed all the same, and `games-repair --apply`
says how much is left and the first of it, and after four tries the
[**Status** page](../admin/monitoring.md) says so too. Change the permissions where
the files are, or leave it be with `repairs skip games/others`.

## Play together

A game that can be played together, one whose module plays together and that has maps, has
**Multiplayer** in its header, with the number of its servers that run beside it. Its menu has:

- **Start a server…**, for those signed in.
- Each server of the game that runs: "Join anna's server", with its map, how it is played and who
  plays under it. Choosing one starts the game on it, or moves you to it from the game you play; the
  one you play on is marked **Playing on anna's server**. A server still starting says so.
- **Stop your server on arena3**, for each server you started, and for an administrator every one
  (see below).

A game can have several servers at once, of different maps or modes or for different people, and
each is a game of its own.

### Start a server here

**Start a server…** has EiN run the game on the server for others to join, beside any servers of it
that run already. Choose the **Map**, how it
is played, such as **Deathmatch** or **Cooperative**, and how many **Players** it has room for, each
asked only when there is a choice: a game with one map, or for two players, asks none of them.
Then **Start server**. It takes a moment to start; you need to be
signed in.

You may run three servers at once, of one game or of several, and EiN runs eight at once in all, for
everyone: **Start a server…** says so when you have three, and a server past eight is refused with
why. Stop one to start another.

A game whose module has bots for it also has **Bots**, players the computer plays, off at first, in a
mode they play: a module may have them for some of its games and modes only. Turned on, it asks their
**Skill** and how many to **Fill up to**: bots take the seats nobody has until that many
play, you among them, so you can play alone against the computer, or a game for four that two have
joined still has four. Each gives up their seat as someone joins.

A game whose module has limits for it also asks what ends a match, in a mode they hold in, such as
**Deathmatch**: a **Frag limit**, the frags a player reaches to win, 20 at first, and a **Time
limit**, the minutes a match lasts, none at first; 0 is no limit for either. A module may have one
of them only, or have them for some of its games only. When a match ends, the game shows its
scores and goes on to the next, as the game itself does.

While it runs, a button at the foot of the game's frame says whose server it is and who plays:
"Join anna's server", with "arena3 · deathmatch to 20 frags · 1/4 playing" under it, one under the
other for each server that runs, as many as fit the frame and three at most; a line under them says
how many more there are and opens **Multiplayer**. Each starts the game on its
server at once, for you, for everyone else here who opens the game's page, and for anyone who
opened a link to the game. A game that others may watch says how many do: "2/2 playing · 1
watching", and one with bots says "with bots", who are not counted. Once you are
in, the game may say more of itself in the line under its title, such as who plays which controller. The play button above them starts the game alone, as at any time; the
game's own menus find every server from there too (below). A player who reloads the page comes back
as the same player.

The server runs until it is stopped:

- **Stop your server on …** under **Multiplayer** stops it, for the one who started it and for an
  administrator, after asking: everyone in it is dropped.
- When nobody has played on it for five minutes, it stops by itself.
- It stops when the service that runs it stops.

### Find a server in the game

A game played against a server also finds the servers of it that run here from its own menus, as
it would on a home network: its search for local games, or its server browser's LAN list, shows every
one, by its map and who plays, and choosing one joins it. Each server is at an address of its own
there, such as `10.66.1.1`, which the game's console also connects to. This works whether you started
the game with the play button or with **Join**, and for someone who opened a link to the game too.

### The services that run them

A hosted game is run by a service, which runs while its module is installed. It keeps what it runs
in `/var/lib/games/servers`, a folder for each game, which the game reaches by a hidden link in it,
`.servers`. Everyone with an account sees who hosts and plays there, and so does whoever has a link to
that game; the visitor of a link to anything else, another game too, does not. The service keeps that
so: a link made to a game shows its servers within a few seconds. It makes the hidden link itself. A game with something else by that name in it is not hosted, and the service's log says so,
until it is removed; the module's other games are.

- A game module whose games play against a server brings that server as a service of its own, with a
  name of its own.
- For a game module whose players play directly with one another, Games' own service,
  `games-relay`, runs the game: it runs none of the game itself, and passes each player's moves to
  the others. It takes up a module installed while it runs within a minute, without a restart;
  until then, starting a server says that it does not run that module's games yet.

When the service is not running, starting a server says so, and nobody can host its games until an
administrator starts it, on the **Status** page's **Services** tab or in the terminal:

```bash
# in EiN's terminal, as the administrator
service start games-relay
```

[Services and logs](../admin/services-logs.md) covers services, and the lines each service writes
about the games it runs, who sat down and who left, are in its log.

## On a dashboard

A game module can offer [Dashboards](../dashboard/index.md) a card of its own that plays one of its
games' demos, as the game does when nobody plays: silent, without keys or mouse, one demo after the
other. Add it as any card; it is listed under the game module.

## From the terminal

The same is there in EiN's terminal:

```bash
games-list                                # the game modules and their games
games-host rover classic arena3 --max 4 --mode deathmatch
# k3x9
games-host rover classic arena3 --max 8 --bots hard --fill 4   # bots until four play
games-servers                             # the games hosted, and who plays in each
games-servers --game /archive/games/classic   # the games hosted of one game
games-stop k3x9
share-link create /archive/games/classic --page /games/rover/classic --sockets   # a game's link
games-new rover 'Star Rover'              # a new game of rover's, for an upload to fill
games-describe /archive/games/classic     # keep on the game what its module says of it
search-game rover                         # find games by title, genre or maker
star /archive/games/classic               # one of your favourites; -d takes it out
```

`games-host` answers the hosted game's id once it runs, and refuses one past the three a person may
run at once or the eight EiN runs in all. `games-servers` lists each with its
module, game, map, mode, players and state. `share-link create` makes the same link **Access** does
([Visitors and share links](../admin/permissions.md#visitors-and-share-links)): `--page` is the game's
page and `--sockets` lets its visitors join its servers. Downloading a game, and its game module's own
commands, are the game module's.

## Related pages

- [Modules](../admin/modules.md): installing a game module
- [Dashboards](../dashboard/index.md): the cards a game module offers
- [Services and logs](../admin/services-logs.md): starting a game's service, and its log
- [Writing a module](../develop/modules.md#offer-games): making a game module of your own

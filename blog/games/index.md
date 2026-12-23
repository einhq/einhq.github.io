---
date: 2026-12-21
summary: 'How Doom, Quake, Duke Nukem 3D and console games run in EiN: WebAssembly engines in a worker, files read a piece at a time, hosted matches, and a WebGL renderer for Quake.'
cover: four@2x.webp
---

# Games: WebAssembly engines in a worker, files read on demand, and hosted matches

The [Games](../../docs/games/index.md) module gives EiN a page of games that are played in the browser. It contains **no game and no engine**, and it knows none by name. The games and engines come from **game modules**. Anyone can write one, and install it from a repository. This post uses four of them as examples, for Doom, Quake, Duke Nukem 3D and old consoles. This post covers how a game module plugs in, how an engine written for DOS or Windows runs beside a web page, how it reads its files, and how people play together. It then looks at three of the engines in turn, Doom, Quake and Duke Nukem 3D, and at what each of them needed. [The post about the core](../meet-ein/index.md) explains nodes and modules.

![Four games running in the browser: a pistol pointing down a corridor, a rusty industrial hall, a rooftop behind a chain-link fence at night, and a platform game with a green squirrel.](four.webp "Freedoom, LibreQuake, Duke Nukem 3D's shareware episode and Nova the Squirrel, a homebrew NES game. Each picture is a frame from the game's page in EiN.")

## Four game modules

These modules are not EiN's own. Each one has its own repository and its own release history:

| Module                                                      | Games                                     | Engines                                                                                                                                                      |
| ----------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [doom](https://github.com/fredrik/ein-module-doom)          | Doom, Heretic, Hexen, Strife              | [Crispy Doom](https://github.com/fabiangreffrath/crispy-doom)                                                                                                |
| [quake](https://github.com/mattiasrunge/ein-module-quake)   | Quake, Quake II, Quake III Arena          | [quakegeneric](https://github.com/erysdren/quakegeneric), [Yamagi Quake II](https://github.com/yquake2/yquake2), [ioquake3](https://github.com/ioquake/ioq3) |
| [duke3d](https://github.com/mattiasrunge/ein-module-duke3d) | Duke Nukem 3D                             | [EDuke32](https://www.eduke32.com/)                                                                                                                          |
| [retro](https://github.com/mattiasrunge/ein-module-retro)   | NES, Super NES, Mega Drive, Master System | The [libretro](https://www.libretro.com) cores FCEUmm, Snes9x and Genesis Plus GX                                                                            |

An administrator installs a module by its address, in EiN's terminal or under **Settings → Modules**. If Games is missing, it is installed too:

```bash
mod install https://github.com/fredrik/ein-module-doom
mod install https://github.com/mattiasrunge/ein-module-quake
mod install https://github.com/mattiasrunge/ein-module-duke3d
mod install https://github.com/mattiasrunge/ein-module-retro
```

The modules come **without game data**. Some data may be passed on freely, such as [Freedoom](https://freedoom.github.io), [LibreQuake](https://github.com/lavenderdotpet/LibreQuake) and the shareware episodes of the time. The Games page offers this data under **Free downloads**, and the terminal offers it too:

```bash
games-fetch doom freedoom2
games-fetch quake librequake
```

For everything else, you bring **the files of your own copy**. Drop `doom2.wad`, a folder with Quake's paks or a console's ROM on the page, and it becomes a game.

![The Games page: three servers listed under Playing now, and cards for Duke Nukem 3D, Freedoom, Hexen, LibreQuake, Nova the Squirrel and Quake. Each card names its module.](games.webp "One page with games from four modules. A module's own commands supply every card, and every server under Playing now.")

## How a game module plugs in

A game module describes itself in one file, `etc/games.d/games.json`. This is the start of the file in the doom module, with one of its offers:

```json
{
  "title": "Doom",
  "icon": "skull",
  "route": "/games/doom",
  "list": "doom-wads",
  "fetch": "doom-fetch",
  "offers": [
    {
      "id": "freedoom2",
      "title": "Freedoom: Phase 2",
      "genre": "Shooter",
      "download": 24143781,
      "url": "https://github.com/freedoom/freedoom/releases/download/v0.13.0/freedoom-0.13.0.zip",
      "sha256": "3f9b264f3e3ce503b4fb7f6bdcb1f419d93c7b546f4df3e874dd878db9688f59",
      "keep": [{ "from": "freedoom-0.13.0/freedoom2.wad", "to": "freedoom2.wad" }]
    }
  ],
  "drops": [
    { "place": "new", "label": "a PWAD, levels for one of them", "name": "\\.wad$", "magic": [{ "at": 0, "text": "PWAD" }] }
  ]
}
```

`list` names the command that returns the module's games. `offers` are the free downloads, and each one is checked against its **SHA-256**. `drops` says which dropped files belong to the module. It goes by the file's name and its first bytes. The page tries these rules in the browser, before anything is uploaded.

A game is a node of type `game` in `/archive/games`, with the module's files inside it. Its title, year and genre are attributes, so **search finds a game** like it finds anything else. The game's access list decides who may play it. The things that a player keeps go in their own home, in `~/.games/<module>/<game>/`. So a game saved on one computer is also there on the next one.

The module only needs to supply its engine, and a page that gives the engine to Games. Games draws that page and does the rest: the cover, the keys, touch controls on a phone, screenshots, sound, saves and multiplayer.

## An engine in a Web Worker

The engines are written in C and C++, and built to **WebAssembly** with Emscripten. None of them runs on the page itself. Each one runs in a **Web Worker**, which is a separate thread. So a slow frame in the game does not hold up the page around it.

Emscripten programs usually use the browser through Emscripten's port of SDL. This port listens to the page's DOM events, but a worker has no DOM. So each engine has its own small **platform layer** instead of SDL: a few functions for keys, sound, network and frames. In the worker, the module wraps the engine in an object that Games drives. This is the main part of that object's type:

```ts
export type Engine<P = unknown> = {
  /** Load the engine and start the game; the page is told it started once this resolves. */
  boot(boot: Boot<P>): void | Promise<void>;
  /** Run the game on by a frame, or by the time since the last tick. */
  tick(): void | Promise<void>;
  /** The frame drawn since the last time it was asked, as a picture to hand over; nothing when none was. */
  frame(): ImageBitmap | undefined;
  /** The next `frames` frames of sound at the page's sample rate (`Boot.sampleRate`), interleaved 16-bit stereo. */
  sound?(frames: number): Int16Array<ArrayBuffer> | undefined;
  /** A key of the engine's own numbering went down or up. */
  key?(pressed: boolean, key: number): void;
};
```

At each animation frame, the page sends the worker a **tick**. The worker runs the game, and answers with the frame and the sound for the time that has passed. The page does not send a new tick until the worker has answered the last one, so a slow machine draws fewer frames instead of falling behind. Pictures and sound are **transferred**, not copied. There is no shared memory. A browser only gives shared memory to pages that isolate themselves with special headers.

`tick` expects the engine to return after each frame, and most engines could be made to do that. EDuke32 still has its own loops, and these expect to run until they are done. So EDuke32 is built with Emscripten's **ASYNCIFY**. It can unwind the C stack in the middle of a loop and let the worker go on. At the next tick, it restores the stack.

A game has its own rate, which is not the screen's rate:

- **Doom** counts 35 tics a second. Crispy Doom draws as often as the screen refreshes, and it draws the movement between the tics.
- **A console** runs at its own speed, about 60 frames a second. The worker runs the frames that are due. On a 60 Hz screen that is one frame each time, and now and then one more or one fewer.
- **Sound** has a clock of its own. The page plays it from a short queue. The retro module resamples the sound slightly faster or slower, so that the queue keeps a few frames' worth waiting. This way there are no gaps, and the sound never drifts from the picture.

## Reading a file a piece at a time

A game's data can be hundreds of megabytes, but a level uses only a small part of it. The engine opens its files with `fopen` and reads them with `fread`, as it always has. Behind these calls, Games puts a file whose bytes **stay in EiN** until they are read. For each read, Games gets the pieces that the read falls in. A piece is normally 1 MiB, and it is fetched with an HTTP range request:

```ts
const request = new XMLHttpRequest();
request.open('GET', url, false);
request.responseType = 'arraybuffer';
request.setRequestHeader('Range', `bytes=${start}-${(total === undefined ? start + chunk : Math.min(total, start + chunk)) - 1}`);
request.send();
```

The `false` makes the request **synchronous**. On a page that would be a mistake, since everything stops until the answer comes. Here that is the purpose. `fread` must not return before it has the bytes, and only the worker waits.

A piece is fetched once. It is also kept in the browser's **IndexedDB**, so the next start reads it from there. The figure shows which pieces of LibreQuake's two paks were read, and in which order. It was recorded from a browser that had never played the game:

<figure class="demo" id="pieces"><p class="demo-fallback">LibreQuake's paks make up 48 pieces of up to 1 MiB. Starting the game on its first level fetches 30 of them. Starting it again fetches none, since the browser kept them. The second level needs 8 more. The other 10 have not been read at all.</p></figure>

The larger the game, the more this saves. A level of the full Quake II reads about 18 MB of the game's 208.

Waiting for each read is fine while a level loads. But it is not fine during play, because the wait **stops the game**. So two kinds of read are fetched ahead, in the background:

- **Streams.** Some reads continue where the last one ended, with pauses between them. Music is read like this. For such reads, the next piece is fetched before it is needed.
- **What the engine knows is coming.** Quake III loads the other players' models the first time it shows the scores, and it used to stop for a second or two then. But the server has told the game about those players long before that. The module now fetches their models as soon as the players are named, so the game finds the models already there.

## Playing together

Someone with an account starts a **server** for a game, from the game's page or in the terminal. The others then see **Join** on the page:

```bash
games-host quake librequake lq_e0m1 --max 4 --mode deathmatch --bots 2 --fill 4
games-servers     # what is hosted, and who plays
```

The engines expect UDP. In the browser they get EiN's **socket nodes** instead, over a WebSocket, and each datagram is sent as one message. Every player has an address such as `10.66.0.2`, and every server one such as `10.66.1.1`. None of these exists on any network. Still, the games' own menus work. A game searches for local games with a broadcast, and Games answers it with the servers that are running.

What runs on EiN depends on how the game was built to be played:

| Games                      | What runs on EiN                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------- |
| Quake, Quake II, Quake III | The game's own dedicated server, also built to WebAssembly                                    |
| Doom, Heretic, Hexen       | Crispy Doom's server. It passes on the players' moves, and keeps them for whoever joins later |
| Duke Nukem 3D, consoles    | Only a **relay**, which passes each player's messages to the others                           |

Each hosted game runs in a worker of its own, so it keeps its pace while EiN is busy with something else.

The console games show what a relay can do. **Only button presses travel**. Every browser runs the same console, and a frame runs once both players' buttons for it have arrived. The buttons are sent a few frames ahead, and the connection's round trip time decides how many. When someone joins, the host's browser sends them the current state of the whole machine, including its memory. Every five seconds the host's browser also sends a checksum of that state. If a browser's own checksum differs, it is sent the host's console again.

**Bots** can fill the empty seats, and they give up their seats as people join. Quake III has its own bots. Quake and Quake II came without any, and the quake module has taught Quake III's bots to play them too. A section [further down](#quake-iiis-bots-in-quake-and-quake-ii) explains how.

![A LibreQuake deathmatch in the browser, with the bots Grunt, Athena and Major on the scoreboard and the line "Grunt was pierced by Athena" at the top.](match.webp "This match was started by the command above. Three of its four players are Quake III's bots, playing Quake.")

With a **share link**, a game can also be shared with someone who has no account. The link opens only that game's page, and the visitor can join a running server. Nothing that the visitor does is kept.

```bash
share-link create /archive/games/librequake --page /games/quake/librequake --sockets
```

## Doom: a loop that returns, exact calls, and joining a game under way

Crispy Doom is close to the original source, and its port to the browser is small: a platform layer and three patches. Two of the patches show the problems that C code from 1993 meets in a browser. The third lets people join and leave during a game, which Doom was not made for.

### The loop

Doom runs in a loop that never ends. While this loop runs in a worker, nothing else can happen there, and not even a key press arrives. The first patch hands the loop over to the worker. This is what the patch changes in the main loop:

```diff
-    while (1)
-    {
-        D_RunFrame();
-    }
+    // [EiN] the worker runs the frames, as the page asks for them
+    EIN_MainLoop(D_RunFrame);
```

The screen melt between two levels also had its own waiting loop. Now, when no tic has passed, the loop returns, and the melt continues at the next frame.

### Calls with too many arguments

Everything that moves in Doom steps through a table of **states**, and a state can name a function to call. A monster's function takes one argument, the monster. A weapon's function takes three: the player's body, the player and the weapon's sprite. Crispy Doom lets mods mix the two, so it calls every function from the table with three arguments.

That works on a PC, because the function never looks at the extra arguments. But **WebAssembly checks the function's type at every call through a pointer**, and stops the program when the type differs. So the second patch lists the weapons' functions, and calls every other function with the one argument that it takes.

### Joining a game that has begun

Doom's multiplayer is **lockstep**. No positions are sent. Each player's machine runs the whole game, and only the players' **commands** travel: walk, turn, fire, 35 times a second. The game has no other input. Even its random numbers come from a fixed table, so the same commands always give the same game.

That is why Doom does not let anyone join after the start: a newcomer's machine knows nothing of what has happened. But the same rule also gives a way in, because the commands are all that is needed to make it happen again. The server **keeps every tic's commands**, and anyone who joins gets them all:

1. The server gives the newcomer a place in the game. The place starts at a tic that has not been sent to anyone yet, and in that tic every player's game is told about it.
2. The newcomer's game plays the match from its first tic, in the same way as Doom plays a recorded demo. It does so **silently and unseen**, and it runs as many tics in each frame as fit in 30 milliseconds.
3. At the agreed tic, the newcomer's game is where all the others are. The player appears at a start point, and the others see a message that the player has joined.

The others wait for a moment while the newcomer catches up. With a long game, this takes a few seconds.

This only works if the newcomer's game does exactly what the others' games did, even in the status bar. In Heretic's status bar, the life chain wiggles by the game's own random numbers. Nobody sees the status bar of a game that is catching up. But if that game skipped the status bar, every random number after that would be a different one, and the games would drift apart. So the chain also wiggles in a game that is catching up.

![Freedoom with a pistol in front. Another player, in green, stands further down the corridor with their back turned.](join.webp "A Freedoom game that was joined half a minute after it began. The player further ahead has been in the game from the start.")

## Quake: a WebGL renderer that draws as the software one did

Quake came with a renderer that ran only on the processor. Later came GLQuake, which is for graphics cards and looks different. The module builds on Quakegeneric, which has only the first renderer. That renderer works in the browser, but the processor computes every pixel, in one thread.

So the module has **a renderer of its own for WebGL 2**. It is written to look like the software renderer, not like GLQuake. The player can switch between the software renderer and this one in the middle of a game, under **Options → Video Options**.

### Light through the colormap

Quake's pictures have 256 colours. A texture holds numbers, and each number is a place in the **palette**. Light is not a multiplication either. Instead, it is another table, the **colormap**, with 64 rows of 256 numbers. Each row is one level of light, and it says which colour each colour turns into at that level. Three things in Quake's look come from this table:

- **Light falls in bands**, because there are only 64 levels.
- **Some colours never darken.** They are the same in every row, so lamps and buttons glow in a dark room.
- **Light can brighten.** The brightest rows are about twice as bright as the texture itself. GLQuake multiplied the texture by the light, so it stopped at the texture's own brightness.

The new renderer keeps all of this. To do that, it moves the tables to the graphics card. Textures are uploaded as they are, at one byte a pixel. The palette and the colormap become two small textures of their own, and the **fragment shader** does the lookups:

```glsl
vec4 colour(int index) {
	return vec4(texelFetch(u_palette, ivec2(index, 0), 0).rgb, 1.0);
}
int lit(int index, int row, int block) {
	return int(texelFetch(u_colormap, ivec2(index, block * 64 + clamp(row, 0, 63)), 0).r * 255.0 + 0.5);
}
```

`block` chooses which colormap to use, since the colouring of a player's shirt and trousers is a colormap too. The processor builds the lightmaps just as the software renderer does, including flickering lamps and rocket flashes. Moving water, the two layers of the sky and the square particles also follow the original's arithmetic.

Quake's own code still draws the menus, the status bar and the console, into a picture of 256 colours. The last pass lays that picture over the 3D view. It also makes the view sway under water, and tints the view when the player is hurt.

In the view below, **about one pixel in a hundred** differs noticeably between the software renderer and WebGL with nearest filtering:

<figure class="demo compare" id="looks"></figure>

![A riveted metal wall with a glowing yellow lamp, in coarse square pixels.](look-soft.webp "Quake's own renderer, as in 1996, at 1280 by 720.")

![The same wall and lamp in WebGL with nearest filtering, an almost identical picture.](look-near.webp "The module's renderer on the graphics card, with the same texels, the same bands of light and the same glow.")

![The same wall and lamp in WebGL with linear filtering, with smooth textures.](look-lin.webp "This is the default. Textures and light are smooth, and they are as bright as in the other two pictures.")

**Linear** filtering, the default, cannot use the colormap. The average of two colours' numbers is not the colour between them. So for this filtering, the textures are first converted to real colours. They are also filtered along the slope of floors and walls. The light is smooth, but its strength still comes from the colormap: the renderer measures how bright each of the 64 rows is, and uses that curve. The texture's alpha channel marks the colours that never darken, and the light does not affect them.

### Seeing through the water

The new renderer can draw water that is half transparent. But on id's own levels, this at first shows **nothing** below the surface. Quake does not work out what is visible while it draws. A tool did that when the level was made. For each small part of the level, the tool stored which other parts can be seen from there. For id's levels, that tool treated water as a wall. So the bottom of a lake is never drawn from above, and the server does not even send the monsters that are in the lake.

So for a level that was made that way, the module works out the missing part itself:

1. It finds every surface of water, slime or lava, and the two parts of the level on either side of it.
2. If a part of the level can see one side of such a surface, that part also gets everything that the other side can see.
3. The renderer and the server both use the longer list, so the monsters in the water are also visible.

The monsters themselves still use the original list. They do not see the player any sooner than they did in 1996.

<figure class="demo compare" id="water"></figure>

![A cave with a wooden platform over brown water. Nothing shows through the water.](water-opaque.webp "Water as it was in 1996. The three pictures are brightened.")

![The same cave. The water is a flat grey, with a small box floating in it.](water-void.webp "The level's own list says that nothing can be seen here. Behind the water there is an empty background and a box. The box lies on a bottom that is not drawn.")

![The same cave. The rock walls, the bottom and the platform’s posts go on below the surface.](water-seen.webp "The walls, the bottom and the platform's posts go on under the surface.")

### Smoother movement, and newer levels

Quake's monsters move and change pose **ten times a second**, whatever the screen does. The renderer blends each pose into the next, and it blends each step too. It does not blend the things that should jump: a teleport, a muzzle flash, a flame.

People still make levels for Quake that are far larger than the original engine could load. Many are made for [QuakeSpasm](https://quakespasm.sourceforge.net/), so the module does what QuakeSpasm does. It loads the larger **BSP2** level format, and speaks the extended network protocol that such levels need. The WebGL renderer draws their fog, their skies, their transparent walls and doors, and their **coloured light**. In nearest filtering, red, green and blue each go through the colormap at their own level of light. So coloured light also falls in bands.

### Quake III's bots in Quake and Quake II

A bot in Quake III is made of two parts. A library finds the way and picks the goals, and the game's code decides what to do about them. The module builds the library into the servers of Quake and Quake II. The second part goes in too, cut down and adapted to each game's weapons and items.

- **The way.** The library needs a map of the places where a player can stand, and of how to get from one to the next. Quake III's own tool, **bspc**, makes this map from a level. The module also has that tool as WebAssembly, and runs it on EiN the first time a level is hosted. The tool takes up to about ten seconds for one of id's levels, and the result is kept.
- **The player.** In Quake, a bot is a player without a connection. The server gives it a seat, and moves it by the same kind of command that a person's keyboard sends. Quake's game code is unchanged and does not know the difference, so the bots also work in a mod that keeps id's items.
- **The game's own ways to travel.** Quake II's moving platforms, jump pads and doors work differently from Quake III's. The bots are taught to wait for a platform, ride it and step off, and to steer out of a jump. When a door stays shut, they are taught to go and press its button.

In Quake II's cooperative games, bots fight the monsters beside the players. They follow the nearest person, and they leave it to the people to use the exit.

### A rounding error in Quake III

Quake III needed the least work. ioquake3 has a renderer that suits WebGL 2, and the game's rules are **bytecode**, which ioquake3 interprets. One bug is worth describing. The graphics menu showed a screen's shape as `2.` where it should have said `16:9`. The bytecode has an instruction that turns a decimal number into a whole one. In C, that cuts the decimals off. ioquake3 does that on a PC. But on other processors, its interpreter **rounded to the nearest** whole number instead, and WebAssembly is one of those other processors. The menu was only the place where the bug showed, because the game's rules use the same instruction. Now the interpreter cuts the decimals off on WebAssembly too.

## Duke Nukem 3D: fewer WebGL calls, smaller textures

EDuke32's renderer, Polymost, is written for **OpenGL as it was in the 1990s**. It sets a matrix, a colour and a texture, and then sends the corners of a polygon one by one. WebGL 2 has none of that. Emscripten can imitate the old calls, and the first version used that imitation. It worked, but the first level took **2,800 WebGL calls a frame**. A call to WebGL costs far more than a call to a native driver, because the browser checks every one.

The module now has a layer of its own between Polymost and WebGL. It does two things:

- **State is remembered, not sent.** When the renderer sets a blend mode or a texture, the layer only notes it. The layer tells WebGL about it when something is drawn, and only if it differs from what WebGL already has.
- **Polygons are merged.** When polygons are drawn one after another with the same state, they are collected in one buffer and drawn with one call.

The same level, with the same picture, takes about **250 calls a frame**. Polymost itself still makes the same calls as before.

The second problem came with the **High Resolution Pack**, a set of new textures and models that fans have made for the game. With the pack, the first level took 20 seconds to load. A large part of that time was spent on building an 8-bit copy of every texture, and only the classic renderer uses these copies. Without them, and with quicker PNG decoding, loading took 4 seconds.

The next problem was memory. A level held about 420 MB of textures on the graphics card. Each was stored uncompressed, and some were stored four times, once for each palette that tints them. Two changes brought this down to **between 40 and 60 MB**. The engine compresses each texture as it uploads it, to a format the card reads directly. The shader works out the tints, so one copy is enough.

## Read more

[Games](../../docs/games/index.md) in the documentation covers playing, adding games and hosting them. [Offer games](../../docs/develop/modules.md#offer-games) is the guide to writing a game module. The source of [Games](https://github.com/einhq/module-games) has the worker, the lazy files and the relay described here, and each game module's README describes how its engine was ported.

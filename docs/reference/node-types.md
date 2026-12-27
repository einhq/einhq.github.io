<!-- Written by tools/reference.ts from `docs node-types` on a running EiN: make reference, never by hand. -->

# Node types

Every node has a type, which decides what it holds and how it behaves. These are the 34 types of an EiN with all its modules. [Nodes and node types](../concepts/nodes.md) explains what a node is.

## Content

What the archive is made of: what people add, and what EiN works out about it.

| Type | What it is | Lives under | Module |
| --- | --- | --- | --- |
| `album` Album | A collection of photos and videos that behaves as a directory. It holds its files, and links the ones added to it from elsewhere. It remembers its cover, the time span of its media, and the stacks of similar photos taken in a row. | `/archive/albums` | Archive |
| `album-profile` Album profile | A summary of a library album's members — their times, days, places, people and a few pictures that stand for how it looks — kept beside it as its .profile child, which staging matches suggested groups against. |  | Archive |
| `camera` Camera | A camera or phone, matched by make, model and serial number. Knows its time zone, so photos without one get their capture time right. One that is part of a device that records where it was, a phone, links the device as its child device, and its track is the device's. | `/archive/cameras` | Archive |
| `exif` EXIF | The metadata read from a media file — camera, picture, exposure, its clock readings and GPS fix — kept as a child of the file. |  | Media |
| `file` File | Stored bytes with a name, a mimetype, a size and a checksum: a photo, a video, a document, an event text. Media files carry what was read from them (capture time, orientation, faces) and hold their derived pieces — thumbnails, captions, EXIF — as children. |  | Core |
| `game` Game | A game in /archive/games, played on the Games page by the game module its module attribute names: inside, the module's files of it (a ROM, a WAD, paks, a disc's files), its coverPhoto and its .servers, a softlink to its hosted games in /var/lib/games/servers. Its name attribute is its title; genre, description, year, developer, publisher, players, platform and needs (the game it is played with) say the rest. | `/archive/games` | Games |
| `location` Location | A location under /archive/locations: its name, the address it was written down with and how that was geocoded, the people who lived there and the photos linked to it. Where it is on the map is its child named position, a point, circle or outline. | `/archive/locations` | Archive |
| `media-region` Region | A box on a photo, kept under the photo's regions/ directory: a face the detector found, a box someone drew, or a tag imported from the old archive. It carries who is in it. A region that shows a usable face has the face's vector as a child named embedding, and only those take part in face recognition. |  | Archive |
| `person` Person | Someone in the archive, with names, dates of birth and death, and contact details. Parents, children and partners are links between people; the photos they appear in are found by their faces. | `/archive/people` | Archive |
| `position` Position | A point on the map with an optional radius or outline. A photo, a location or an event keeps where it is as a child named position. |  | Core |
| `recipe` Recipe | A recipe in /archive/recipes: its title, the servings it is written for, its ingredients and steps in sections, the categories it is in, the language it is written in and the page it was taken from. Its pictures are files in its pictures/ directory, one of them its cover. | `/archive/recipes` | Recipes |
| `track` Track | The route something travelled: timestamped GPS points, live or from GPX files, summarised by their extent and time span. A device under /dev keeps its position as one, its `position` endpoint. |  | Core |

## Structure

How the tree is arranged: folders, links, and what holds other nodes.

| Type | What it is | Lives under | Module |
| --- | --- | --- | --- |
| `directory` Directory | A folder that holds other nodes. The archive roots — albums, people, locations, devices and labels — are directories. |  | Core |
| `group` Group | A set of users, under /etc/groups. A node's group, and any group in its ACL, decides who besides the owner may read or change it. |  | Core |
| `softlink` Softlink | A pointer to another node by path, followed transparently. Album covers, pictures added to an album, labels and the relations between people and locations are all softlinks. |  | Core |
| `user` User | An account that can sign in, under /home. Owns nodes, belongs to groups, and keeps its settings and shell history in its home directory. |  | Core |

## System

How EiN runs: its commands, logs, queues and the other parts of the system that are nodes too.

| Type | What it is | Lives under | Module |
| --- | --- | --- | --- |
| `app-password` App password | A password of its own for one app or phone of an account, kept as its SHA-256 with what the app is called, when it was last used and where a phone's photos go: a child of the account's .apps, readable by the administrator alone. `app-password` makes, lists and takes them back. |  | Core |
| `command` Command | A built-in shell command, carrying its own description, arguments and flags. Commands a module adds are files in the module's bin directory instead. |  | Core |
| `control` Control | An endpoint of a device that is written to change it: a switch, a dimmer, a setpoint. What is written goes to the device's driver; what is read are the states the device reported. |  | Core |
| `device` Device | Something that reports or can be switched, under /dev: a phone, a sensor, a plug, a camera. Its endpoints are its children, logs, tracks, controls and streams, and what is written to the device itself goes to its driver, which reads it into them. | `/dev` | Core |
| `device-app` App pairing | The EiN app's pairing with a phone: a one-time pairing code waiting for the app and the token the app was given, each kept as its SHA-256, in the phone's child .app, readable by the administrator alone. `device-app` pairs the app and takes it away. |  | Core |
| `device-key` Device key | The key a device carries to write to /file/dev/\<device> without signing in, as a phone posting its position does: the device's child .key, readable by the administrator alone. `device-key` makes, shows and takes it away. |  | Core |
| `embedding` Embedding | A numeric fingerprint of an image, a face or a text, kept for similarity search: what finds photos by what they show and faces of the same person. |  | Core |
| `log` Log | An append-only record of entries kept for a retention period, such as the system log under /var/logs. A device's readings and events are logs under it, one an endpoint. |  | Core |
| `null` Null | /dev/null: reading it gives nothing and what is written to it is thrown away, for output nobody wants. |  | Core |
| `pool` Pool | Background jobs waiting for a worker with the right resources, under /var/pools. `pool stat` shows what is waiting. |  | Core |
| `queue` Queue | A durable first-in, first-out buffer; reading an entry removes it. The pipeline engine takes its work from one. |  | Core |
| `router` Router | A live broadcast channel: what is written reaches every current reader and nothing is kept. /dev/events is one. |  | Core |
| `session` Session | A signed-in connection — a browser, an SSH login, a service — under /var/sessions. Removed when it ends. |  | Core |
| `share-link` Share link | A link that opens an album, and what it holds, to whoever has it, without signing in; under /var/links, with when it expires and how often it was opened. `share-link` makes, lists and turns them off. |  | Core |
| `socket` Socket | A meeting point between one listener and its clients, such as a module's service and the pages that talk to it. Its owner listens on it and accepts connections; whoever may read and write it connects, each connection two-way whole messages between that client and the listener alone, and nothing is kept. A page connects over a WebSocket at its `/file/` address, `?mode=rw`. |  | Core |
| `stream` Stream | Live bytes from one writer to whoever reads, such as a camera's video under its device, which its driver writes. Nothing is kept: a reader gets the bytes from the moment it opens it (`cat /dev/front-door/main.ts > door.ts` records the camera until stopped). A page holds one open over a WebSocket at its `/file/` address, `?mode=w` as its writer, `?mode=r` as a reader. |  | Core |
| `tty` Terminal | An interactive terminal belonging to a session, with its size and working directory. |  | Core |
| `user-invite` Sign-in link | A link an administrator makes for an account, with which its person chooses their own password once at /invite/\<token> before it expires: the account's child .invite, readable by the administrator alone. `user-invite` makes, shows and takes it away. |  | Core |

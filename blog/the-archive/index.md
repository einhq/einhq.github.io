---
date: 2026-12-03
summary: "How EiN's Archive module keeps a family's photos, people and places as nodes in one tree, and how a file gets from an upload into an album."
cover: photo.webp
---

# The Archive: files, albums, people and places

The Archive is EiN's first application. It is the module that makes EiN a family archive. It has albums of photos, videos, recordings and documents, the people in them, and the places where they were taken. It is an ordinary module. It is built on the core, which [the first post](../meet-ein/index.md) walks through. Everything it keeps is a **node** in the same tree, with an owner, permission bits and attributes. This post is the first in a series on the Archive. It goes from a single photo to albums, people and places.

## The tree under /archive

The Archive keeps its content in one folder per kind of thing:

| Path                 | What it holds                                                           |
| -------------------- | ----------------------------------------------------------------------- |
| `/archive/albums`    | Albums, with the photos, videos, recordings and documents in them       |
| `/archive/people`    | People, with their family, homes and events                             |
| `/archive/locations` | Named places, each with its shape on the map                            |
| `/archive/cameras`   | Cameras, phones and scanners, with their owners                         |
| `/archive/sources`   | Files that other content was read from, such as an imported family tree |
| `~/staging`          | In each person's home: files on their way in. Nobody else sees them     |

The folders belong to the content, not to the module. Removing the module **leaves them where they are**.

## A photo and what is kept beneath it

An uploaded photo is a `file` node, and it is **frozen**. Nothing in EiN writes over its bytes again. EiN puts what it works out about the photo in two places. Short facts, such as the capture time, become attributes on the file. The rest becomes **children of the file**, since any node in EiN can have children.

Below is a photo from [the demo](https://demo.einhq.eu), together with the nodes that it has there. Step through to see how the nodes appear, or choose a node. Once the metadata is read, many of the steps run side by side:

<figure class="demo" id="photo"><p class="demo-fallback">A photo arrives as a file node with nothing beneath it. <code>exif-extract</code> writes <code>metadata/exif</code>. <code>exif-interpret</code> sets the capture time and writes <code>position</code>. Softlinks named <code>camera</code> and <code>location</code> point to the phone that took the photo and to the place where it was taken. <code>thumbnails</code> gets five AVIF pictures, and <code>metadata</code> gets a vector for search and a fingerprint for finding copies. <code>regions</code> gets one node for each face, with the face's vector and a crop. Then each face gets a person.</p></figure>

When a photo is moved, it **takes all of this with it**, and nothing is computed again. When it is deleted, its children are deleted too.

What is derived depends on the kind of file:

| Kind      | What EiN makes from it                                                                      |
| --------- | ------------------------------------------------------------------------------------------- |
| Photo     | Date, place, camera, thumbnails, faces, text in the picture, vectors for search             |
| Video     | The same things from its frames, a version the browser can play, chapters, and a transcript |
| Recording | A playable version, a picture of the sound, and a transcript with who speaks                |
| Document  | A picture of the first page, and its text                                                   |
| GPX track | Points, added to the track of the device that recorded it                                   |

The [Media](../../docs/media/index.md) module reads the files, and the media service beside EiN does the heavy work. The Archive adds what the results mean: when, where, who and with which camera.

## Dates: the wall clock and the instant

Several sources can say when a photo was taken, and they often disagree. The Archive uses the first source in this list that has an answer:

1. A date **set by hand**.
2. A date that a person set in a **sidecar**, which is an XMP file or the JSON from a Google Photos export.
3. The **GPS** receiver's clock.
4. The **camera's** own clock, corrected by what is known about that camera.

A file name never dates a photo. The time of the upload never dates it either. If the camera is registered as a scanner, EiN ignores its clock, because that clock says when the print was scanned.

The result is **two attributes**, not one. Here they are for the demo photo:

```yaml
takenAt: '2025-12-27T13:16:18+13:00'
takenAtSource: gps
takenAtUtc: '2025-12-27T00:16:18Z'
```

`takenAt` is the time that a clock on the wall showed, and it is what people see. It can be as vague as `1968-08` or `1975`, and is then shown that way. `takenAtUtc` is always a complete instant, and the timeline sorts by it.

## Getting files in: staging

New files normally land in **staging**, a private area in the uploader's home. It has mode `0700`. It is also marked **unlisted**. This keeps its files out of the views that cover the whole library, such as search and the map. Files arrive by upload, SFTP, a phone's backup over WebDAV, or as a zip that EiN expands.

![There are four ways in: upload, drag and drop, SFTP or WebDAV, and a zip or Takeout. They lead to a category folder in staging. There, files are prepared and grouped into suggested albums. Then they are filed into an album or discarded to the trash](../../docs/diagrams/staging-flow.svg)

In staging, each file is read and its faces are found. Then the **organizer** puts every photo, video and recording in one group. It cuts the stream where there is a long pause, or where time, distance and the people in the pictures change together. Days away from home are joined into a trip. A folder that a person has named becomes a group with that name.

A group is only a suggestion. It is an `album` node with softlinks to the files, so the group can be split, merged or renamed without touching the files. EiN also compares the group with the albums that are already in the library. If one of them fits, EiN proposes adding to it. **A person decides on every group**: whether it goes to a new album, an existing one, or the trash.

**Filing is a move, not an import.** The files keep their node ids and everything beneath them, and take on the access of the album that they enter. Links to the files follow them. EiN writes each decision to a journal, together with the plan that undoes it.

Staging is also where **duplicates** are found. There are three kinds:

- An **exact copy** has the same SHA-256 as a file that its owner can already open. EiN finds it first and does not process it any further.
- A **look-alike** is the same picture, but its bytes are different. It can be, for example, a smaller version that a phone app saved. EiN finds it by its fingerprint and leaves it for a person to judge.
- A **burst** is several shots that were taken seconds apart. It is not a duplicate. EiN folds the shots into a stack and removes nothing.

## Albums: members, permissions and links

An `album` node behaves as a directory. The files in it are its children. A photo that already lives in one album can be **added to another as a softlink**, so it is stored once and has one date, one place and one set of faces. The cover is also a softlink, and its name is `coverPhoto`. When an album's members change, a pipeline updates the album's time span and stacks. If the album has no cover, the pipeline also gives it one.

Albums have **no permission system of their own**. They use the owner, group, mode bits and access list that every node has:

- A new album follows its creator's preference. On a new installation, only the creator sees it until it is shared, unless the administrator has chosen a default group.
- A **private album** is one that only its owner can read. It lies beside the others in `/archive/albums`, but no other user sees it in lists, counts or search results. The administrator can still read it.
- A few photos in a shared album can have **access of their own**. They are marked with a pin, and later changes to the album's access do not apply to them.
- An added photo keeps the access that it has in the place where it lives. Linking it into a shared album **does not share it**.

An album can also be shared with someone who has no account, by a **share link**. The link is a principal of its own, with a uid but no account. It gets read access through an ordinary entry in the access lists of the album and of what is in the album. Whoever opens the link acts as that uid. Photos with their own access are not included. A link expires after 30 days unless its maker chooses otherwise.

```bash
album create /archive/albums/summer-2026 --name 'Summer 2026'
album add /archive/albums/summer-2026 /archive/albums/sailing-2025/IMG_0660.HEIC
share-link create /archive/albums/summer-2026
```

## People: faces and relations

A `person` is a node under `/archive/people`, with a name, dates of birth and death, and details such as contact information. Two kinds of data point to people: the faces in pictures, and other people.

**Faces.** Each face in a photo is a `media-region` node with a box, a crop and a **vector**. The Archive compares the vector with the 24 most similar known faces. These faces vote for the people that they belong to. There are three outcomes:

- The face **joins a person** when the votes clearly favour one. A face that a person has tagged counts four times as much as a face that recognition placed.
- It **starts an unidentified person** when it matches nobody but is large and clear enough. The next photo of the same stranger joins that person, so if you name them once, every face that they have gets the name.
- It **stays unknown** when it is too small or unclear.

Some answers are ruled out. EiN never automatically makes two faces in one photo the same person. Nobody is recognised in a photo that was taken before they were born. All of this happens on your own machine.

**Relations.** The family tree is made of **pairs of softlinks**. A person has folders for `parents`, `children` and `partners`, and each link in them has a counterpart in the other person's folders. The link's attributes name that counterpart and say what the relation is:

```ts
export type RelationAttrs = {
  relation?: {
    peerLink: string;
    /** non-blood parent tie (adoptive|step|foster) or partner kind (married); unset ⇒ blood/partner */
    kind?: string;
    /** partnership start (ISO) */
    from?: string;
    /** partnership end (ISO) */
    to?: string;
  };
};
```

When one half of a pair is deleted, a core service named `relations-guard` removes the other. Only parents, children and partners are stored. **Everything else is worked out** by walking the links: siblings share a parent, and a grandmother is a parent's mother. The same walk is used to draw the tree and to answer questions in the terminal:

```console
$ person-how-related /archive/people/Peggy_Wrenfield /archive/people/Ruby_Wrenfield
Ruby Wrenfield is Peggy Wrenfield's granddaughter
```

![Peggy Wrenfield's Family tab: her card is beside Arthur Wrenfield's, and the row below shows their children and their partners](../../assets/shots/family.webp "The Family tab draws the links as a tree. The years on the line between two partners come from the link's from and to.")

A family tree from a genealogy program can be imported as a GEDCOM file. EiN matches the people in it with the people who are already in the archive, and adds what is missing.

## Places: positions, locations and tracks

Three node types say where something is. Two of them, `position` and `track`, belong to the core. The third, `location`, belongs to the Archive.

- A **`position`** is a point, a circle or a polygon. A photo's `position` child is the point where it was taken. Its attributes hold the address that was found for the point and the weather at that hour.
- A **`location`** is a named place, such as a home or a town. It has its own `position` child, which is its shape on the map. If a photo's point falls inside the shape, the photo gets a `location` softlink to the place. When the shape is changed, the links are updated to match. EiN never replaces a link that a person made.
- A **`track`** belongs to the device that recorded it. It is kept under `/dev`, for example at `/dev/erik-iphone/position`. The Archive cuts it into trips and stays, and a trip can become an album.

People's **homes** are link pairs of the same kind as in the family tree. One half is in the person's `homes` and the other is in the location's `residents`. Both halves have the years.

**Cameras** connect the two sides. EiN matches a photo to a `camera` node by serial number. When there is no serial number, it uses the make and model. The camera has owners and a time zone. For a phone, it also has a link to its device. This link is how an album's map can show the pictures together with the route of the phone that took them:

![The album Sailing in the archipelago on its Map tab. A map of the archipelago shows two piles of photos, and the routes that a phone recorded join them](../../assets/shots/album-map.webp "An album's pictures and the track of the phone that took them. No route is stored in the album.")

EiN asks outside services for two things here: **addresses and place names** from OpenStreetMap, and **weather** from SMHI and Open-Meteo. A request contains a place or an address, and a weather request also contains a date. A request never contains a picture. You can turn the weather off, and you can use an address server of your own.

## The viewer: one file and its links

The viewer shows one file with everything the tree knows about it. The panel on the right comes from one command, `media-details`. It reads the file's attributes and the nodes beneath it, and it follows their links.

![The viewer shows the photo of Ruby Wrenfield, Helen Okafor and David Okafor by the sea, with their names on the face boxes. The details panel shows the camera, the album, the three people with their ages, the place on a map and the weather](../../assets/shots/lightbox.webp "The demo photo again. Most rows in the panel come from the nodes in the figure above.")

The rows are not stored on the photo. They are **joined when the panel is read**. The ages come from each person's date of birth and the photo's date. If you correct a birthday, every photo of that person shows the right age. The names, the camera and the place each lead to a page of their own, and each of these pages has its own media.

## The Archive's node types in mod.json

The first post said that a node type is just a name and an attribute type. The Archive declares six of them in its manifest: `album`, `person`, `location`, `camera`, `media-region` and `album-profile`. The last one is the summary of an album, and staging compares its groups with these summaries. This is one of them:

```json
{
  "type": "person",
  "pattern": "person",
  "label": "Person",
  "category": "content",
  "root": "/archive/people",
  "searchable": true,
  "plural": "People",
  "description": "Someone in the archive, with names, dates of birth and death, and contact details. Parents, children and partners are links between people; the photos they appear in are found by their faces."
}
```

A person has **no content**, only attributes and children, so the type needs no registry. If you run `cat` on a person, it answers `unsupported node type 'person'`. The rest comes from the core: paths, permissions, events, the audit trail and queries. The declaration adds a little more:

- `root` makes `@` in the search box complete names from that folder.
- `ui.open` is in another part of the manifest. It maps a type to its page: `"person": "/people/{name}"`. A person then becomes a link wherever EiN shows one.
- `indexes` asks PostgreSQL to index the attributes that the module queries by, such as `takenAtUtc` and `personId`.

The behaviour is in about 150 commands, 26 pipelines and a few services. The pages are built on those commands. A [module of your own](../../docs/develop/modules.md) can add its types in the same way.

## Where to read more

[The demo](https://demo.einhq.eu) holds the archive of the invented Wrenfield family, and you can browse it without signing in. [The Archive's documentation](../../docs/archive/index.md) covers it from the user's side, and [Access](../../docs/guide/access.md) covers sharing. The source is on [GitHub](https://github.com/einhq/module-archive).

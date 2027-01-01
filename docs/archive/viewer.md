# Viewing photos, videos and recordings

The viewer shows one photo, video, recording or document at a time, large, with what EiN knows
about it beside it. This page is for everyone who looks at pictures in EiN, on a computer or on a
phone: how to open the viewer and move through files, what the details panel tells you, and how to
work with faces, text in pictures, playback, transcripts, documents and slideshows.

## Open the viewer

Click any picture in a grid: an album, the **Media** page, a person's **Media** tab, your
**Favourites**, a search result. The picture grows out of its tile and fills the screen over the
page. With the keyboard, move to a tile with <kbd>Tab</kbd> and press <kbd>Enter</kbd> or
<kbd>Space</kbd>. While you are selecting pictures, a click ticks a tile instead of opening it;
[Albums](albums.md) explains selecting.

The viewer walks the list you opened it from, in that list's order. A search hit on something said
in a video or a recording opens it at the moment the words are spoken; see
[Search and the finder](search.md).

Each file in the viewer has its own address: the page's address with the file added in its
`fullscreen` parameter (`…?fullscreen=%2Fmedia%2F…`), or, opened on its
own, `/media/` followed by the file's path. You can copy it from the browser's address bar and send
it to someone who may see the file. Stepping to another
file replaces the address once you stop on it, instead of adding to the browser's history, so one
press of the browser's Back button closes the viewer and returns you to the page underneath. A
picture opened from **Similar** is the exception: Back returns to the picture it is like, and you
walk the list you were in again. A page the viewer leads to, such as a person's when you click
their name, opens over the viewer: Back returns to the picture you were on.

## What the viewer shows

![The viewer on a photo of Ruby Wrenfield, Helen Okafor and David Okafor on a coastal road, with their names on the face boxes, the bar under the picture, and the details panel on the right, with the file's name and close at its top, listing the camera, the album, the three people with their ages, the place with a map, the weather, and similar pictures](../../assets/shots/lightbox.webp "The viewer on a computer. The bar under the picture gives the position in the list, the date and the place; the details panel beside it says who took it, who is in it and how old they were that day.")

On a computer:

- **Top right**: close (×). It sits at the top of the details panel while it is open, and over the
  picture's background while it is hidden.
- **Over the picture**: an arrow to the next file while the pointer is on the right half of the
  picture, and to the previous one on the left half. With the [details panel](#the-details-panel)
  hidden, a handle sticks out of the right edge low down,
  above the bar: **Show details (i)** brings the panel back.
- **Chat**, where the assistant module is installed: at the right end of the details panel's foot,
  or in the handle under **Show details** while the panel is hidden. It opens the assistant in a
  drawer beside the picture, or as a dialog over it in a window narrower than 992 pixels, and is not
  shown while the chat is open; the chat's own × closes it. You can ask it about the picture you are
  looking at; see [Chatting with the assistant](../assistant/chat.md). Without the details panel,
  as from a share link, **Chat** is at the top right.
- **The bar under the picture**, from left to right:
  - the heart, **Favourite (s)**, when you may mark favourites;
  - where you are in the list, such as **24 of 26**. The **Media** page leaves this out, because it
    loads its feed a part at a time and does not know the whole count;
  - **Start slideshow**, which reads **Stop slideshow** while one runs;
  - the date and time the picture was taken, such as **Saturday, 27 December 2025, 13:16:18**;
  - the place: the name of the location the picture is linked to, or else the street address read
    from its GPS position;
  - **Show text** / **Hide text** (<kbd>t</kbd>) when text was read from the photo, **Pin faces** /
    **Unpin faces** (<kbd>f</kbd>) on photos and videos with faces found, **Fullscreen**, **Download**, and the cast icon, **Show on a
    screen near you**, when the file can go to a TV where you are
    ([On a TV where your phone is](../dashboard/screens.md#on-a-tv-where-your-phone-is));
  - **More** (⋮): **Show toolbar** / **Hide toolbar** when you may change the file, the buttons that
    did not fit, and **Show on** when you have a speaker or screen in the house to play it on.

  The buttons stay in the bar as far as there is room without cutting the date or the place short.
  In a narrower window they move into the More menu from the end: first the cast icon and **Download**,
  then the view buttons, and last the slideshow and the heart.

### The date under the picture

The date is shown as precisely as it is known, and no more. A picture known only to the year shows
**1975**, one known to the month shows **March 2004**, and neither is given an invented day or hour.
A date known only approximately shows a tilde, **~1985**.

Point at the date to see where it came from: **from the camera clock**, **from GPS**, **entered by
hand** or **from Google Photos or a sidecar**. A scan adds **a scan: its
scanner’s clocks are not when it was taken**. A picture taken in another time zone is shown at the
time on the photographer's clock, and the tooltip adds the same moment in your own time, such as
**27 Dec 2025, 01:16 your time**. [Dates and places of pictures](dates-places.md) explains which
date a picture gets and how to change it.

### The More menu

**More** (⋮) at the right end of the bar holds the bar's buttons it has no room for, in the bar's
order, **Show toolbar** and **Show on**:

| Row                                            | What it does                                                                                                                                                                    |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Favourite** / **Unfavourite** (<kbd>s</kbd>) | Adds the file to your favourites, or takes it out.                                                                                                                              |
| **Start slideshow**                            | Shows the list one picture after another; see [Watch a slideshow](#watch-a-slideshow).                                                                                          |
| **Show text** / **Hide text** (<kbd>t</kbd>)   | Lays the text read from the photo over it.                                                                                                                                      |
| **Pin faces** / **Unpin faces** (<kbd>f</kbd>) | Shows every face box with its name, or hides them again. Not there when no faces were found.                                                                                    |
| **Fullscreen** / **Exit fullscreen**           | Gives the viewer the whole screen.                                                                                                                                              |
| **Show toolbar** / **Hide toolbar**            | Shows the [toolbar](#the-toolbar) at the top of the viewer, or hides it. When you may change the file.                                                                          |
| **Download**                                   | Saves the original file to your device.                                                                                                                                         |
| **Show on a screen near you**                  | Plays the file on a TV where you are, chosen in your browser's own list of screens; see [On a TV where your phone is](../dashboard/screens.md#on-a-tv-where-your-phone-is).     |
| **Show on**                                    | Plays the file on a speaker or screen in the house; see [Play on a speaker or a screen](../devices/index.md#from-the-app). Only with the [Devices](../devices/index.md) module. |

The viewer remembers on this device whether the text, the faces and the toolbar are shown, from
picture to picture and the next time you open it.

### The toolbar

**Show toolbar** in ⋮ (on a computer **More** at the right end of the bar) floats the
[file's actions](#change-a-file-from-the-toolbar) as icons on a dark, rounded strip at the top of the viewer, where it stays from picture to picture (on a phone
under the date, with larger icons): **Edit**, **Access**, **Add to album**,
**Edit faces**, **Edit text**, **Restore…**, **Rotate left**, **Rotate right**, **Move to trash**
and the others, as the file allows. Point at an icon to see its name. An action that is on, such as drawing faces or a
mirrored picture, has its icon coloured. Past a divider at its right end, × (**Hide toolbar**)
puts it away again. The toolbar works with the details panel closed, and is hidden during a
slideshow.

The file name at the top of the details panel downloads the original too. To download several files
at once, select them in the grid and use **Download** in the selection bar.

## Move between files and close the viewer

- **Next file**: <kbd>→</kbd>, a click on the right half of the picture (its arrow shows while you
  point there), or swipe left on a touch screen.
- **Previous file**: <kbd>←</kbd>, a click on the left half, or swipe right.

A double-click on a photo zooms instead, so a click on a half steps a moment after it, once it is
not the start of a double-click. On a video, a recording or a document, a click on the player is the
player's; click beside it, or on the arrow.

The list goes round: after the last file comes the first again, and before the first comes the
last.

On a computer both pictures slide a little, to the left going forward and to the right going back,
while the old one fades out and the new one fades in over it. Between a wide picture and a narrow
one, the wide one shows through a frame that narrows to the narrow one's outline, or widens from
it. Stepping again within a third of a second, as when you run through many pictures, changes the
picture at once, without the slide; stepping back while a slide still moves runs it back. On
a touch screen the next picture slides in under your finger; the position, the date and the place
turn to it once it covers more than half the screen, and a swipe you take back before letting go
turns them back.

To close the viewer, press × at the top right, press <kbd>Esc</kbd>, use the browser's Back button,
or on a phone swipe down on the picture. The picture shrinks back into its tile, so you see where
you were in the grid.

<kbd>Esc</kbd> first closes whatever lies over the picture: an open menu, the enlarged map, the
text dialog or **Edit faces**. During a slideshow it stops the slideshow. Only then does it close the viewer.

## Zoom in on a photo

Photos and videos zoom; recordings do not, and nothing zooms during a slideshow.

| To                             | With a mouse and keyboard          | On a touch screen    |
| ------------------------------ | ---------------------------------- | -------------------- |
| Zoom in or out at a spot       | Turn the mouse wheel over the spot | Pinch                |
| Zoom in on a spot, or back out | Double-click a photo               | Double-tap           |
| Zoom in a step                 | <kbd>+</kbd> or <kbd>=</kbd>       |                      |
| Zoom out a step                | <kbd>-</kbd>                       |                      |
| Fit the whole picture again    | <kbd>0</kbd>                       | Double-tap           |
| Look around a zoomed picture   | Drag it                            | Drag with one finger |

Each file opens fitted to the screen. On a touch screen, swiping to the next file waits until the
picture is back at its fitted size; until then a one-finger drag moves around the picture. Over
text laid on the picture, the mouse wheel scrolls the text; hold <kbd>Ctrl</kbd> to zoom instead.

## Keyboard shortcuts in the viewer

| Key                          | What it does                                                          |
| ---------------------------- | --------------------------------------------------------------------- |
| <kbd>←</kbd> / <kbd>→</kbd>  | Previous / next file                                                  |
| <kbd>i</kbd>                 | Show or hide the details                                              |
| <kbd>f</kbd>                 | Show or hide the faces                                                |
| <kbd>e</kbd>                 | Edit the faces shown, or stop                                         |
| <kbd>t</kbd>                 | Show or hide the text in the picture                                  |
| <kbd>s</kbd>                 | Favourite or unfavourite                                              |
| <kbd>+</kbd> or <kbd>=</kbd> | Zoom in                                                               |
| <kbd>-</kbd>                 | Zoom out                                                              |
| <kbd>0</kbd>                 | Fit the picture                                                       |
| <kbd>Esc</kbd>               | Close: first a layer over the picture or a slideshow, then the viewer |

Videos and recordings have keys of their own; see [Play a video](#play-a-video). Press
<kbd>?</kbd> to see the shortcuts that work where you are, and see
[Keyboard shortcuts](../reference/shortcuts.md) for every key in EiN.

## On a phone or tablet

The viewer takes its phone layout on any touch screen, and in any browser window 768 pixels wide or
narrower.

![The viewer on a phone held upright: the date in a dark pill over the top of the picture, the position and the place under it, and the details sheet pulled up over the bottom half with the camera, the album and three people with their ages](../../assets/shots/phone-lightbox.webp "On a phone the details are a sheet you pull up from under the picture with a swipe.")

- The date sits in a dark pill centred over the top of the picture, with the time beneath it.
- The bar under the picture keeps the position in the list and the place, and the text, faces and
  fullscreen buttons as far as there is room.
- The top right corner has the cast icon, **Show on a screen near you**, when the file can go to a
  TV where you are, blue while a TV plays or is connected; and ⋮, which holds **Favourite**,
  **Start slideshow**, the buttons the bar has no room for, **Show toolbar**, **Download**,
  **Show on** and **Chat**.
- The details panel is closed when the viewer opens. Held upright, swipe up on the picture to pull
  up the details sheet over the bottom half, and swipe down on it to put it away. Held sideways,
  the details open as a panel on the right: press **Show details** beside ⋮, or swipe up, and swipe
  the panel to the right to close it.
- **Edit faces** is not offered on a phone held upright.
- **Fullscreen** on the bar gives the file the whole screen alone: a video goes fullscreen in its
  player, with its controls and subtitles, and a photo with nothing over it, no bar, details or
  buttons. Tap the photo to show its date and **Exit fullscreen**, and tap again to hide them.
  Swiping left and right, zooming and double-tapping still work on a photo; swiping up or down is
  left to the phone, so its own buttons come up from the bottom edge. A video in fullscreen stays
  on that video. The phone's own Back gesture also leaves fullscreen. An iPhone has no fullscreen
  for a photo, so the button is only there for a video.

| Gesture                                | What it does                                                 |
| -------------------------------------- | ------------------------------------------------------------ |
| Swipe left / right                     | Next / previous file                                         |
| Swipe up                               | Open the details                                             |
| Swipe down                             | Close the details; with the details closed, close the viewer |
| Pinch, or double-tap                   | Zoom a photo                                                 |
| Drag with one finger on a zoomed photo | Look around it                                               |
| Tap a pinned face                      | Open the person's page, or name an unnamed person            |

A swipe that starts at the very edge of the screen is left to the phone itself, so its own Back
gesture closes the viewer.

Turning the phone sideways gives the file the whole screen, as **Fullscreen** does, and turning it
upright again leaves fullscreen. An iPhone has no fullscreen for web pages, so there the viewer stays
as it is.
[EiN on a phone](../guide/phone.md) covers the rest of the interface on a small screen.

## The details panel

On a computer the details panel opens on the right each time you open the viewer. Press
**Hide details** at its foot, under the divider, or <kbd>i</kbd> to close it while you look; the
handle at the right edge or <kbd>i</kbd> brings it back, and it stays closed until you close the
viewer. On a phone you pull it up, as described above.

Each part of the panel is a row with an icon at its left. A row appears only when it has something
to show. Click a row's icon to fold the row to a single line with its name, and how many it holds
when it is a list, such as **People · 3**; click the icon or the line to unfold it. Which rows are
folded is remembered in this browser, for the next picture and the next visit. From the top:

| Row         | What it shows                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The file    | The file name, which downloads the original, and its size. Under it a line of facts: `3200 × 2400 · 7.7 MP · ISO 100 · 1/250 s`; a video adds its length and frame rate, and a recording its length, kbps, kHz and `mono` or `stereo`; a document shows its first page's size in millimetres, such as `210 × 297 mm`. Then the sharing chip, which says who can see the file ([Access](../guide/access.md)), and the file's labels; a label opens a search for it ([Media, Year and labels](media.md)). On a computer close sits at the right.                                                                                                                          |
| Description | What someone wrote about the file.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Duplicates  | Only for a file of yours still in your staging area that has exact copies: the other files with its bytes, as a small grid; click one to choose which to keep. See [Duplicates](duplicates.md).                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Transcript  | For videos and recordings with speech: what is said, line by line. See [Read along with a transcript](#read-along-with-a-transcript).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Camera      | The camera that took it, linking to its page; **Owned by** whoever owned it then, with the years; **Shot by** the photographer, when someone has said who. Without a registered camera, the make and model the file names. See [Cameras](cameras.md).                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Albums      | Every album the file is in, with its cover. A file can be in several albums without being copied.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| People      | Everyone recognised or tagged in the picture, with their age that day. See [People in the picture](#people-in-the-picture).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Place       | The location the file is linked to, as a link, the street address, and a small map. **Enlarge the map**, the button in its corner, opens it over the viewer with the picture on its spot, where **Map style and layers** changes the style and turns on layers such as **Tracks** or **Photos and videos**.                                                                                                                                                                                                                                                                                                                                                             |
| Weather     | For a file with a place and a date: the weather that hour, such as **14.5 °C · Wind 4 m/s, from SW · 40 % cloud**, and under it where that came from, an SMHI station or Open-Meteo. See [The weather at a place and time](places.md#the-weather-at-a-place-and-time).                                                                                                                                                                                                                                                                                                                                                                                                  |
| Stack       | For a photo stacked with others in this album: **N stacked photos**, or **Kept separate**, with a thumbnail of each and **Front** on the one the album shows. Click a thumbnail to see it in the viewer. **Make front**, **Keep separate** and **Allow stacking** are there when you may change the album and every photo in the stack. See [Albums](albums.md).                                                                                                                                                                                                                                                                                                        |
| Versions    | For a file with other versions, such as the camera RAW of a JPEG, the master a scan was made from or a restored copy: each one's name, which downloads it, with its kind of file and size; a restored copy also what was done to it, **Compare**, and **Show this copy** or, for the one shown, **Show the original**. See [Camera RAW](file-types.md#camera-raw) and [Restore a faded or damaged photo](#restore-a-faded-or-damaged-photo).                                                                                                                                                                                                                            |
| Similar     | Up to 12 pictures that look most like this one, nearest first, leaving out the picture itself and the rest of its stack. Click one to walk these pictures in the viewer; the browser's Back button returns to this one. **Show all** opens the **Media** page with every picture like it. Not shown for recordings.                                                                                                                                                                                                                                                                                                                                                     |
| Comments    | Comments on the file, with who wrote them and when: the full name set on their account (its username when it has none), beside the picture of the person the account is linked to ([Your picture and the person you are](people.md#your-picture-and-the-person-you-are)). Everyone who can see the file reads them. If you may change the file, write one in **Add a comment…**, which grows as you add lines, and press the send button inside it (**Comment**) or <kbd>Enter</kbd>; <kbd>Shift</kbd>+<kbd>Enter</kbd> starts a new line. The bin beside a comment of your own (**Delete comment**) asks **Delete comment?** and removes it when you press **Delete**. |
| Details     | The machine-written facts, folded until you open it. See [The Details section](#the-details-section).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| EXIF        | Every tag the file carries, one per row, or **No EXIF recorded**. Folded until you open it.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

### People in the picture

Each person has a badge with their age on the day the picture was taken: **69 years**, or
**8 months** for a child under one. A **~** in front, as in **~44 years**, marks an age that is
approximate because only the year or month of the person's birth is known, or only about when
they were born. There is no age when the picture has no date, or the person has no birth date or
one only before or after a year.

Pointing at a name lights up that person's face box on the picture, and pointing at a box lights up
the name. Click a name to open the person's page.

Point at a name for a moment and a card opens above it. It shows the person's picture, larger, with
their full name, the years of their life, where they live now and the start of their description,
as on their page; for a face nobody has named yet, the face itself. Under that is what you can do
with the face: **Show at 0:42** on a video (see [Faces in a video](#faces-in-a-video)), and **This
is wrong** when you may change the picture. For somebody heard in a video or a recording it also says
for how long, such as **Heard for 1:38**. Moving the pointer onto the card keeps it open;
moving away closes it. On a phone there is nothing to point with, so the actions are small buttons
at the end of the row instead.

If a face is not the person named, or you are not sure it is, press **This is wrong** (the question
mark on a phone). The card asks **Who is this, if not &lt;name&gt;?**, still under their picture to
compare with. Say who it is at the top, or press one of the buttons under the line:

- say who it is: pick someone, or type a name and choose **New person: &lt;name&gt;**, and press
  **Move**.
- press **Mark as doubtful** to leave it to somebody who knows. The face stays the person's, marked
  as doubtful until somebody answers, here or on the person's Faces tab (see
  [Doubtful faces](people.md#doubtful-faces)).
- press **Mark as unknown** when it was named by mistake and you do not know who it is. The face
  leaves the person and is listed again as a face nobody has named yet, such as **Unknown 8F3C81**,
  to be named later.
- press **Not a person** when the face is not anybody's: a pattern, a statue, a face on a poster.
  It leaves the person and is never put on anyone by recognition again. On a tag, a dashed box,
  the button reads **Remove tag** and removes the box. Either asks once more before it does it.

A doubtful face always has an orange question mark at the end of its row. Press it, or point at
the name and press **Is this them?** in the card. It asks **Is this &lt;name&gt;?** and shows who marked the face, such as
"peggy is not sure.":

- **Yes**: it is them. The face stays theirs, as a person's decision, and the doubt goes.
- **No, it is…**: pick who it is instead, or a new name, as above, and press **Move**.
- **Withdraw**: takes your doubt back without answering it.
- **Mark as unknown**: it is not them, and you do not know who it is either; as above.
- **Not a person** or **Remove tag**: as above.

Readers who may not change the picture see the orange question mark and who marked the face, but
cannot answer.

#### A person who is heard

Somebody can be listed because of their voice alone, without being seen. Their card has **This voice
is wrong** instead (the question mark on a phone), and asks **Whose voice is this, if not
&lt;name&gt;'s?**:

- say who it is: pick someone, or type a name and choose **New person: &lt;name&gt;**, and press
  **Move**.
- press **Mark as unknown** when you do not know who it is. The voice becomes an unidentified person
  of its own, to be named later.
- press **Not this person** to only take it off them. The voice is locked without a name, so
  recognition does not put it on anyone again. Nothing asks first.

The person leaves the list unless they are also seen or tagged, or another voice in the recording is
theirs, and the voice is called **Speaker 1**, **Speaker 2** and so on in the transcript until you
[say who it is](#read-along-with-a-transcript).

For somebody both seen and heard, **This is wrong** starts with a choice of what is wrong: **Face**,
with the answers for a face above; **Voice**, with those here; or **Both**, which moves the face and
the voice together to who you pick, or with **Mark as unknown** to one new unidentified person.

When two voices in the recording have the person's name, the card corrects them together. To correct
one alone, click its chip above the transcript.

#### Faces nobody has named

Faces that recognition has grouped as one person but nobody has named yet are listed with a crop of
the face and a placeholder name, such as **Unknown 8F3C81**. When you may change the picture, click
one, its box's name with the faces pinned, or **Name this person** in its card, to open
[**Who is this?**](#who-is-this), where you name them, say they are someone you already have, or open
their review. Without that right, the click opens the review itself. The card also has **Not a
person** (**Remove tag** for a tag), as above. [People and faces](people.md) describes the review and
how recognition works.

A face that belongs to nobody, one too small or turned away for recognition to start a person for,
is listed the same way under the name **Unidentified**, and its box on the picture reads the same.
Clicking it opens **Who is this?** too, when you may change the picture.

![The viewer on a black-and-white scanned print of a bride and groom on church steps, dated Saturday, 16 June 1956; the details panel names Helen's scanner as the camera, the album Arthur and Peggy's wedding, and two faces listed as Unknown RVVY0G and Unknown JCJY21](../../assets/shots/scan.webp "A scanned print. The camera row names the scanner it was digitized on, and the two faces nobody has named yet wait under placeholder names; clicking one opens the review where you say who it is.")

### The Details section

**Details**, near the bottom of the panel, holds the facts a reader seldom needs. It is folded until
you click its icon, and then stays open for the next picture and the next visit, like any row.

| Row                       | What it shows                                                                                                                                                                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Path**                  | Where the file is in EiN's tree, such as `/archive/albums/Cornwall_1968/img20120303_133900582.jpg`. Click it to open a terminal tab at the file ([The terminal](../shell/terminal.md)). Visitors who are not signed in see the path as text.  |
| **Text in image**         | The text read from the picture.                                                                                                                                                                                                               |
| **Text language**         | The language the text was read in, and how sure the reading was. If you may change the file, a menu to choose another; see [Read the text in a picture](#read-the-text-in-a-picture).                                                         |
| **Type**                  | The kind of file, such as `image/heic`.                                                                                                                                                                                                       |
| **Taken at**              | The capture time exactly as stored, such as `2025-12-27T13:16:18+13:00`.                                                                                                                                                                      |
| **Taken at (UTC)**        | The same moment in UTC.                                                                                                                                                                                                                       |
| **Time source**           | Where the date came from, in words, and any note left with it.                                                                                                                                                                                |
| **Damage**                | For a scan, what EiN found it has: faded colours, dust, scratches, out of focus, camera shake, or none. See [Find the scans worth restoring](#find-the-scans-worth-restoring).                                                                |
| **Restoring**             | A restoration asked for a video, or many photos at once, that has not been made yet, or why it could not be. See [Restore many photos at once](#restore-many-photos-at-once) and [Restore an old film or tape](#restore-an-old-film-or-tape). |
| **Created**, **Modified** | The file's created and modified times.                                                                                                                                                                                                        |
| Hashes                    | Fingerprints of the file's bytes, such as `sha256`.                                                                                                                                                                                           |

## Change a file from the toolbar

The [toolbar](#the-toolbar) holds what you can do to the file. It is there when you may change the
file: show it with **Show toolbar** in ⋮. To add a file
you may only see to an album, select it in a grid and use **Add to album** in the selection bar.

| Icon                                  | Who sees it                                                                            | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Edit**                              | Readers who may change the file                                                        | Opens **Edit file**: description, labels and location. See below.                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Access**                            | Readers who may change the file                                                        | Opens the Access dialog for this file. See [Access](../guide/access.md).                                                                                                                                                                                                                                                                                                                                                                                            |
| **Add to album**                      | Readers who may change the file                                                        | Opens **Add to an album**. Type part of an album's name to find it, or a name that is not taken to make an album by that name. The file is linked into the album, not copied. A file from your staging area has **Move to album** and **Link to album** instead: the first moves it out of staging into the album, the second leaves it there. A message such as **1 added to Christmas in Wellington** offers **Undo**.                                            |
| **Camera…**                           | Readers who may change the file, on photos and videos                                  | Says which camera took it, when the file names none or the wrong one. See [Say which camera took a picture](cameras.md#say-which-camera-took-a-picture).                                                                                                                                                                                                                                                                                                            |
| **Edit faces**                        | Readers who may change the file, on photos and videos, not on a phone held upright     | Draw, move or remove face boxes. See [Draw or correct a face box](#draw-or-correct-a-face-box).                                                                                                                                                                                                                                                                                                                                                                     |
| **Edit text**, **Add text**           | Readers who may change the file, on photos                                             | Opens the text in the picture to correct it, or to write it by hand. See [Correct the text, or add it by hand](#correct-the-text-or-add-it-by-hand).                                                                                                                                                                                                                                                                                                                |
| **Edit subtitles**, **Add subtitles** | Readers who may change the file, on videos and recordings                              | Opens what is said, line by line, beside the video or recording, to correct it. See [Correct the subtitles](#correct-the-subtitles).                                                                                                                                                                                                                                                                                                                                |
| **Restore…**                          | Readers who may change the file, on videos and on JPEG, PNG, TIFF, WebP and BMP photos | Makes a restored copy beside the photo: faded colours back, dust and scratches filled, blur taken out, grain lessened, a black-and-white one coloured, a small one enlarged. See [Restore a faded or damaged photo](#restore-a-faded-or-damaged-photo); to restore many at once, [Restore many photos at once](#restore-many-photos-at-once). A video's noise is lessened and its shake taken out: see [Restore an old film or tape](#restore-an-old-film-or-tape). |
| **Remove a blemish…**                 | Readers who may change the file, on JPEG, PNG, TIFF, WebP and BMP photos               | Paint over a spot, a stain or a tear to have it filled, in a copy beside the photo. See [Remove a blemish](#remove-a-blemish).                                                                                                                                                                                                                                                                                                                                      |
| **Rotate left**, **Rotate right**     | Readers who may change the file, on photos and videos                                  | Turns the file a quarter turn.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Mirror horizontally**               | Readers who may change the file, on photos and videos                                  | Flips the file left to right. A tick shows while it is mirrored.                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Move to trash**                     | Readers who may change the file                                                        | Moves the file to your trash, without asking first, and goes on to the next one. **Undo** in the message puts it back; so does the Trash page, later. See [Your trash](../guide/profile.md#the-trash).                                                                                                                                                                                                                                                              |
| **Take out of this album**            | Readers who may change the file, in an album it was only added to                      | Stands in place of **Move to trash**: takes the file out of the album, with **Undo**. The file stays where it lives.                                                                                                                                                                                                                                                                                                                                                |

A turn or a flip is kept on the file, for everyone who sees it. EiN moves the face boxes with the
picture and makes the smaller versions it shows again. A video is re-encoded by the media service,
which takes a while; until it is done the video plays the old way round. To undo a turn, turn it
back. The rotate and mirror icons are not offered for a file that cannot be decoded. There is no
cropping and no colour editing in EiN; **Restore…** makes a copy and leaves the file as it is.

### Change the description, labels or location

1. On the toolbar, choose **Edit**. The **Edit file** dialog opens, with the file name under its
   title.
2. In **Description**, write what the picture shows or what you know about it. Formatting such as
   bold and lists is kept.
3. In **Labels**, pick a label in use or type one. A space starts the next label.
4. To set where it was taken, pick a place in **A known location**, or click the spot in
   **On the map**, or type its coordinates there. The dialog warns: "The new location replaces the
   position the file carries, for the map and for searching by location."
5. To take the location away, press **Clear location**. The dialog warns: "The file will have no
   location, for the map or for searching by location."
6. Press **Save**. It stays greyed out until you have changed something; **Cancel** closes the
   dialog without saving.

The date is not changed here. To change when pictures were taken, select them in the grid and use
**Set time** in the selection bar; see [Dates and places of pictures](dates-places.md).

## Faces in the viewer

Face boxes stay hidden until you point at a face; then that face's box and name appear. Click the
name to do what clicking it in the details panel does: open a named person's page, or the review of
a face nobody has named yet.

- **Pin faces** in the bar or the More menu, or <kbd>f</kbd>, shows every box with its name. They
  stay pinned as you move from file to file and the next time you open the viewer on this device,
  until you unpin them. On a touch screen, where nothing can be pointed at, pinning is the way to
  see the boxes.
- With the faces pinned, click a box as you would its name. Unpinned, a box is part of the picture:
  a click or a double-click on a face does what it does anywhere else on the picture, so zooming in
  on a face never opens the person by accident.
- A name shows under its box, or above it for a face along the bottom of the picture, and never
  runs off its left or right edge.
- A face that belongs to nobody reads **Unidentified**, and is listed with the faces nobody has named.
- A dashed box is a tag: "Tag: a box with a name, not used to recognise faces". It says who is
  there without helping to recognise them in other pictures. A box drawn by hand is a tag, and so
  is a found face whose box someone has moved or resized.

### Draw or correct a face box

Use **Edit faces** when recognition missed a face, drew the box in the wrong place, or matched the
wrong person. It is offered on photos and videos you may change, except on a phone held upright. On
a video it pauses the video, and you draw on the frame on screen; the large play button leaves the
picture while you draw, and the one on the bar still plays. A box you draw on a video belongs to
that moment and shows from half a second before it to half a second after. A box already there can
be chosen and removed, given to someone else, or merged into another, but not moved or resized.

1. On the toolbar, choose **Edit faces**, or press <kbd>e</kbd> while the faces are shown. The bar
   under the picture reads **Draw a new box or select a face**, and every box shows, framed in blue
   while you edit rather than the viewer's white.
2. To add a face, drag a box over it, also while another box is selected, which is then let go
   (unless it waits for **Done** or **Cancel**). [**Who is this?**](#who-is-this) opens as soon as you
   let go of the mouse button. To change a face, click its box. To
   only say who it is, click the name under it: that opens [**Who is this?**](#who-is-this) and
   selects no box. For a named face the answer is for that face only, so when two faces in a picture
   have the same name you can correct the wrong one. Outside **Edit faces**, a person's name opens
   their page instead.
3. Drag the box to move it, or drag one of the round handles on its edges and corners to resize it.
   The bar reads **Adjust the box, change who it is, remove it, or merge it into another**. A box drawn
   by hand (dashed) keeps its new place as soon as you let go. A box
   recognition found (solid) waits for **Done**: a found face whose box you move or resize no longer
   helps recognition.
4. Under the box, or above it for a box along the bottom of the picture, a small toolbar offers:
   - for a found face you have moved or resized, a green ✓ (**Done**,
     <kbd>Enter</kbd>) to save it, and × (**Cancel**, <kbd>Esc</kbd>) to drop the change;
   - a red bin (**Remove**), then **Remove?**, to take the face away. On the keyboard,
     <kbd>Delete</kbd>, then <kbd>Delete</kbd> or <kbd>Enter</kbd>;
   - past a divider, the person's name, or **Unidentified** (tooltip **Change who this is**), to say
     who the face is, in the dialog described below.
5. In the middle of every other box, **Merge into this** (just its icon on a small box; pointing at
   it lights its box) makes the two boxes one: the box it is in stays, and the one you selected goes.
   See [Merge two boxes of the same face](#merge-two-boxes-of-the-same-face).

For a box you have just drawn, name the person in **Who is this?**, or say they are someone already in
the archive. **Someone new** keeps the box with an unidentified person of its own, to name later.
**Cancel**, or closing the dialog any other way, removes the box again. **Edit faces** stays on, so you can draw
the next one when the dialog closes. A found face whose box you move or resize
keeps its person, but becomes a tag and no longer helps recognition.

**Edit faces** stays on as you step to the next or previous photo with the arrows or <kbd>←</kbd> and
<kbd>→</kbd>, so you can go through an album fixing faces; the keys wait while a box is selected,
until you let it go: **Done** or **Cancel** when they show, and otherwise <kbd>Esc</kbd> or a
click beside it on the picture. It ends on a video, and on a photo you may not change. To
leave **Edit faces**, choose it again on the toolbar, press × in the bar under the picture, press
<kbd>e</kbd>, or press <kbd>Esc</kbd> (with a box selected, the first <kbd>Esc</kbd> lets the box go).

#### Merge two boxes of the same face

A photo from an import can carry its own boxes, drawn by whoever named the people in it, beside the
boxes recognition found. When the two are close, recognition gives its box the name on the import's
and you see one face. When they differ too much, often an import's loose box around recognition's
tight one, you see two boxes on one face, and the name on only one of them.

To make them one, in **Edit faces** click the box that should go (for a box around another, click
near its edge), then **Merge into this** in the middle of the box that should stay. Usually that is
recognition's box, drawn solid: it is the one that helps recognise the person in other pictures.

The box that stays takes the name of the one that goes when it has none, or when its name was only
recognition's guess and the other's was given by a person or carried by the import. Otherwise it
keeps its own; choose its name afterwards to change it. An unidentified person left with no face is
removed.

#### Who is this?

**Who is this?** is the one dialog for who a face is, whether you open it from the face's name on
the picture, its row in the details panel, or a box in **Edit faces**. Under the title it says who
the face is now: **Now marked as Helen Okafor**, **Not marked as anyone**, or the unidentified
person's placeholder name and how many faces they have, such as **Unknown 8F3C81 · 6 faces**.

When the face is one of an unidentified person's several, a switch at the top says what your answer
is for: **All 6 faces of Unknown 8F3C81**, or **This face only**. It starts on all of them when you
open the dialog from the face's name or row, and on this face only from a box selected in **Edit
faces**, which is for correcting one box. For all of them, a name names the person, and someone who already has a
name takes in every face, as in their [review](people.md#look-at-everything-before-you-decide).

Below the face is a **Their name** box, and under a line, **Named lately, or in this album**: the
faces of who it may be, all of them, a few of the people you named last on this device first, then
the people in the album's pictures, the most pictured first, then the rest of the recent ones.
Whoever is already in this photo is left out; in a video they are shown too, since one person can
have several faces there to name. Click a face to add to that person at once; the dialog closes.

- Type a name. As you type, the box lists the people who already have a name, each with their
  picture, and with their full name in brackets when it says more, such as **Ruby Wrenfield (Ruby
  Anne Wrenfield)**; two people of the same name are told apart that way. Clicking one puts their
  name in the box; <kbd>Enter</kbd> or **Add to &lt;name&gt;** then moves the face to them (one
  picked with the arrow keys and <kbd>Enter</kbd> moves at once). A name nobody has yet asks **A new
  person?** first, and then makes the face a new person of that name; the button reads **Name**.
- **Someone new**: the face becomes a new unidentified person, for you to name now or later.
- **Let recognition decide**: the face is matched again against everyone else. The bar then says what happened, such as **Recognition matched the face to Ruby
  Wrenfield.**, **Recognition made the face a new unidentified person.** or **Recognition left the
  face unidentified: too small or unclear to start a new person. It stays in the list to be
  identified.** This choice is not there for a tag, which recognition cannot match.
- **Not a person**: the face is hidden and recognition never puts it on anyone. For a tag the
  button reads **Remove the tag**, and the box is deleted.

**Someone new** and **Let recognition decide** are for one face, so they are left out while the
switch is on all of an unidentified person's faces; **Not a person** is then for the whole person,
and asks first. **See all 6 faces**, at the foot, opens the person's review, with every face and
recording of theirs, to split off the ones that are someone else.

Changes you make to faces are decisions by a person, and later recognition runs leave them alone;
see [People and faces](people.md).

## Restore a faded or damaged photo

A scanned print or slide often shows its age: colours turned red, yellow or pale, specks of dust,
scratches and cracks, film grain, a picture out of focus or blurred by a moving camera. A small print, or a
photo of an early digital camera, is blurry and blocky on a large screen. **Restore…** on the toolbar makes a restored copy of the photo
with the [media service](../ems/index.md). The photo itself is never changed: the copy is kept beside
it as one of its versions.

1. On the toolbar, choose **Restore…**.
2. Tick what to restore:
   - **Faded colours** brings back the colours and contrast of a print or slide whose dyes have
     faded. It is ticked to begin with for a scan, a file from a staging category that holds scans.
     A black-and-white print toned brown comes out grey.
   - **Dust and scratches** finds specks, scratches and cracks and paints them over from what is
     around them. **Dark marks too** also looks for damage darker than the picture, such as black
     specks on a print. **Quick fill** suits dust and thin scratches; **Careful fill** takes longer
     and suits creases, tears and torn corners.
   - **Blur** sharpens a photo that is **Out of focus** or blurred by **Camera shake**, the camera
     moving as it was taken. It brings back detail the blur softened: shake is mended well, a
     slightly soft photo a little, and detail lost in a photo far out of focus does not come back.
   - **Grain and noise** smooths film grain and the scanner's noise, by as much as the slider says.
     Grain is part of a photograph: at half strength about half of it is left.
   - **Colour a black-and-white photo** gives it colours. A model guesses them from what the photo
     shows, so they are likely ones, not the ones that were there: a dress it makes blue may have been
     green. Nothing is redrawn: the light and detail of the photo, its faces too, stay its own.
     A print toned brown is coloured the same way.
   - **Enlarge a small picture** makes the copy **Twice** or **Four times as wide and high**, for a
     small print or an early digital photo on a large screen. A model firms up the edges and clears
     the blocks and coloured specks JPEG left, and smooths skin and fine texture a little with them.
     A picture that was never a JPEG, such as a clean PNG or TIFF, gains little from it.
     It brings back no detail the photo does not hold: a face a few dozen pixels across stays soft, and
     the smallest faces are guesses. It is offered for a photo of at most 2048 pixels on its longer side.
3. Choose **Restore**. The dialog waits while the media service works: seconds for a small photo, a
   minute or two for a large scan.

The restored copy then opens beside the original. Finding dust and scratches is a guess, and it
sometimes takes a detail of the picture for damage: a button, a highlight in an eye, a thin line.
Turn on **Show what was taken for damage** to see, in red over the original, everything that was
painted over, and compare the two before you keep the copy.

When it took the wrong things, or missed some, correct its marks and fill again:

1. Choose **Correct the marks**. The original opens with the marks over it in red.
2. With **Erase**, brush the marks off what is not damage; with **Paint**, brush over damage that
   was missed. **Size** sets the brush, and the arrow takes back the last stroke. To reach dust a
   pixel or two across, zoom in: the wheel, two fingers or the buttons in the corner zoom, and a
   drag with the right mouse button or two fingers moves the picture. Zoomed in, the part in view
   sharpens to the photo's own resolution a moment after it holds still, and the marks are shown
   exactly as they are kept.
3. Choose **Fill again**. A new copy is made with the same steps and fill, filling exactly
   what is marked now, and it takes the place of the copy you corrected. **Back** returns to the
   comparison without filling.

- **Keep** closes the comparison and leaves the copy among the photo's versions, named
  `restored-1.png` (`.tif` for a TIFF), then `restored-2.png`, and so on.
- **Show this copy** makes the copy the picture EiN shows; see below. **Show the original** turns it
  back.
- **Discard** deletes the copy, and shows the original again if the copy was shown.
- **Download** saves the copy.

A copy carries the photo's metadata: when and where it was taken, the camera, its description and
colour profile, and which way up it is shown. It also says it was restored: its XMP history names
each step, with the program that made it and when, and its IPTC digital source type says
_composite with trained algorithmic media_ when the careful fill painted it or a model coloured or enlarged it, and _algorithmically
enhanced_ otherwise.

In the details panel, **Versions** lists each restored copy with what was done to it, and
**Compare** opens the comparison again.

### Show the restored copy

A kept copy stays among the photo's versions, and the photo goes on showing the original. To see the
copy instead, choose **Show this copy** under it in **Versions**, or in the comparison. The copy is
then the picture in **Media**, in albums, search results and the viewer, and as an album's cover.
Under the photo's name the details panel says "Shown as its restored copy", with **Show the
original** one click away. Only one copy is shown at a time, and only someone who may change the
photo can choose it. An enlarged copy shows its larger size in the viewer.

Everything else still comes from the original: the faces found in it, the text read from it, what
it looks like for **Similar** and search, its duplicates, and the file you download by its name.
Correcting the marks of a shown copy shows the new copy in its place. Other people's browsers may
show the original for up to an hour after the switch, until their copy of the picture expires.

Restoring needs the media service with its restoration models, and someone who may change the
photo. Running out of time or a picture the media service cannot read ends with a message, and no
copy is kept.

### Find the scans worth restoring

EiN looks at every scan as it arrives, a file from a staging category that holds scans, and notes
how faded, dusty, scratched, out of focus and shaken it is. The details panel says what it found
under **Damage**: for example "Faded colours, dust", or "None found". The Media page lists the
scans found **Faded**, **Dusty**, **Scratched**, **Out of focus** or with **Camera shake**; see
[Find damaged scans](media.md#find-damaged-scans).

- **Faded** is a print or slide whose colours **Faded colours** would change a lot. A photo whose
  colours are meant to be strong or dark, a sunset or a room lit by candles, can be found faded too.
- **Dusty** and **Scratched** are specks and long thin marks on the smooth parts of the picture,
  such as a sky or a wall, where they show most. Marks among leaves, grass or a crowd are not
  counted, since the picture's own thin light details look like them there.
- **Out of focus** is a picture with no sharp part anywhere. A portrait with a soft background, or
  a soft subject such as a face or a cup of coffee, has a sharp part somewhere and is not found.
- **Camera shake** is a picture whose edges are blurred one way and sharp the other, as a camera
  that moved leaves them.

It only notes: nothing is restored until you ask. Scans already in the archive are looked at by the
media pass that runs every hour, and a scan's colours are looked at again after the media service
measures them another way.

### Restore many photos at once

Select the photos on the Media page, for example everything **Damage** found **Faded**, and choose
**Restore…** in the selection bar. Tick what to restore as for one photo: with **Faded** chosen,
**Faded colours** is ticked, with **Dusty** or **Scratched** **Dust and scratches**, with **Out of
focus** or **Camera shake** **Blur**, set to the same. Choose
**Restore** and EiN restores them in the background, one after another, while you go on with
something else: a few seconds each for a small scan, a minute or more for a large one.

Each photo gets its restored copy among its versions, as one restored on its own does, to compare
and keep or discard. Until its turn comes, its details panel says "Queued, waiting its turn" under
**Restoring**. A photo the media service could not restore says why there instead, and is not tried
again until you ask once more. Files of the selection that cannot be restored, such as videos or
HEIF photos, are left out, and the dialog says how many.

## Restore an old film or tape

A digitised VHS tape is noisy, and an 8 mm film is grainy and jumps in the projector's gate. So does
any video filmed by hand. **Restore…** on a video makes a copy of it with less of both, made by the
[media service](../ems/index.md). The video itself is never changed.

1. Open the video and, on the toolbar, choose **Restore…**.
2. Tick what to restore:
   - **Grain and noise** smooths a tape's noise and a film's grain, by as much as the slider says. It
     is ticked to begin with, at half strength. The stronger it is, the more of the fine detail goes
     with the noise: hair, grass and the weave of cloth.
   - **Shaky picture** holds the picture still. It follows what the camera meant to do, a pan or a
     walk, and takes out the jumps on top of it. The picture is enlarged by up to a tenth to hide its
     moving edges, so a little is lost at the sides; the black edges and torn bottom line of many
     tapes go with it. A camera that swings further than that is only calmed.
3. Choose **Restore**. The copy is made in the background, in from a minute for a short clip to
   about as long as the video plays for a long one, so you can go on with something else. Until it is
   ready, the details panel says "Queued, waiting its turn" under **Restoring**.

A tape's picture is drawn in two halves, a fiftieth or sixtieth of a second apart, which show as
combs along moving edges on a computer. The copy has whole pictures, whatever you ticked, also where
EiN's own playable version still shows combs ([Tapes that show combs](file-types.md#tapes-that-show-combs)).

The copy is then under **Versions** in the details panel. Choose **Compare** to play it beside the
original, both at the same moment; the sound is the original's. **Show this copy** makes it the video
EiN plays, with the original kept; **Discard** deletes the copy, and **Keep** leaves it among the
versions. Faces, subtitles and chapters stay the original's.

To restore several, select them on the Media page and choose **Restore…** in the selection bar. A
selection that holds photos too restores the photos and leaves the videos out, so select the videos
alone.

## Remove a blemish

A spot, a stain or a tear on any photo can be painted over and filled from what is around it, with
the careful fill **Restore…** uses for creases and tears.

1. On the toolbar, choose **Remove a blemish…**.
2. With **Paint**, brush over the blemish; **Erase** takes paint away again, **Size** sets the
   brush and the arrow takes back the last stroke. The picture zooms and moves as it does while
   correcting the marks.
3. Choose **Fill**. The copy then opens beside the original, as a restored copy does, to keep or
   discard, and its marks can be corrected and filled again the same way.

## Read the text in a picture

EiN reads the text in photos: letters, postcards, signs, printed pages, and handwriting in English,
Swedish and Finnish. The media service does the reading in the background. A picture still in your
staging area is read once it is filed into an album.

![The viewer on a handwritten postcard from 1968, with the text read from it laid over a darkened copy in a typewriter face: Dear Joan, the cottage is ours! The boys are in the river all day and Helen has read every book in the house. Arthur is on the roof with a bucket of tar, singing. Back on the 30th. Love, Peggy](../../assets/shots/postcard.webp "Show text lays the words read from Peggy's postcard over the picture. The pencil at its top right opens the text for correcting.")

- **Show text**, in the bar under the picture, or <kbd>t</kbd>, darkens the picture and lays the
  text over it in a typewriter face. Long text scrolls. The button is there only when text was read.
- **Hide text**, or <kbd>t</kbd> again, takes it away.
- The text is hidden until you first show it. After that the viewer keeps your choice, shown or
  hidden, from picture to picture and the next time you open it on this device, so you can page
  through a scanned letter. It is hidden during a slideshow.

The text is also under **Text in image** in the [Details section](#the-details-section), and
search finds pictures by it; see [Search and the finder](search.md).

### Correct the text, or add it by hand

1. On the [toolbar](#change-a-file-from-the-toolbar), choose **Edit text**, or **Add text** when nothing was read. With the text
   shown, the pencil at its top right does the same.
2. The dialog **Text in the picture** opens: the picture on the left (above, on a narrow screen), which you can zoom to read
   closely, and a text box on the right.
3. Type or correct the text. <kbd>Shift</kbd>+<kbd>Enter</kbd> starts a new line.
4. Press **Save**, or <kbd>Enter</kbd>. Saving empty text removes it.

What you write replaces what was read. It is offered on photos you may change. Saving does not wait
for the media service: when it is away, the text is saved at once and search finds it once the
service is back.

### Read the text again in another language

When the reading came out wrong because EiN took the text for another language, choose the language
yourself:

1. Unfold **Details** near the bottom of the details panel: click its icon.
2. In **Text language**, choose the language. The menu starts at **Automatic**, which shows what was
   detected, such as **Automatic: English (93%)**, and offers Swedish, Finnish, English, Danish,
   Norwegian, German and French.

EiN reads the picture again in that language, and the text follows after a while. Choose
**Automatic** to let EiN tell the language again. Readers who may not change the file see the
language without the menu.

## Play a video

A video starts playing when it opens. If your browser blocks that, press play.

On a computer, click the picture to pause or play, and double-click it to go fullscreen. A large
play button sits in the middle while the video is paused. The controls fade while the video plays
and come back when you move the mouse.

| Control                                | Key                                                          | What it does                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Play / Pause                           | <kbd>Space</kbd> or <kbd>k</kbd>                             | Plays or pauses.                                                                                                       |
| **Back 10 s**                          | <kbd>j</kbd>                                                 | Goes back ten seconds.                                                                                                 |
| **Forward 10 s**                       | <kbd>l</kbd>                                                 | Goes forward ten seconds.                                                                                              |
| **Previous chapter**, **Next chapter** | <kbd>Shift</kbd>+<kbd>←</kbd>, <kbd>Shift</kbd>+<kbd>→</kbd> | Jumps between chapters, when the video has them.                                                                       |
| **Mute** / **Unmute**                  | <kbd>m</kbd>                                                 | Turns the sound off or on. The slider beside it sets the volume, where the browser lets a page do that.                |
| The clock                              |                                                              | Where you are and how long the video is, such as `0:42 / 2:11`, and **Chapter 2 of 5** when it has chapters.           |
| **Subtitles** (CC)                     | <kbd>c</kbd>                                                 | Shows or hides subtitles, when the video has a transcript. The tooltip names the language: **Subtitles: English (c)**. |
| **Picture-in-picture**                 | <kbd>p</kbd>                                                 | Plays the video in a small window that stays on top, where the browser offers it.                                      |
| **Fullscreen**                         |                                                              | Gives the player alone the whole screen, with its controls and subtitles.                                              |

The volume you set is remembered in this browser for the next video or recording. There is no
control for the playback speed.

On a phone, tap the picture to show or hide the controls. Three buttons sit over the middle of the
picture: back ten seconds, play or pause, and forward ten seconds, or previous and next chapter
when the video has chapters. **More** (⋮) on the bar holds **Picture-in-picture**, where the
browser offers it. There is no mute button: use the phone's own volume buttons. **Fullscreen** is
not on the player's bar but on the viewer's, under the picture; in fullscreen the player's bar has
**Exit fullscreen**. On an iPhone, **Fullscreen** opens Safari's own player, which shows the
subtitles when they are on. Elsewhere, a wide video put fullscreen turns the screen sideways where
the browser allows it.

While a TV near you plays a recording or a video sent with the cast icon, the cast icon is blue,
and the player plays in step with
the TV without sound, its controls playing, pausing and moving the TV's; the subtitles button shows
or hides them on the TV too. In Chrome, while it is connected to a TV, the file you open or move on to goes to the TV. See
[On a TV where your phone is](../dashboard/screens.md#on-a-tv-where-your-phone-is).

### The timeline and chapters

Click or drag on the timeline to jump. Pointing at it shows the time there and, once the media
service has made the video's storyboard, a small frame from that moment.

The media service finds the cuts in a video and makes each scene a chapter. A video whose file
names the camera or phone that recorded it is taken to be one take, so there only a clear cut makes
a chapter, not a lamp switched on, the exposure changing or a dark moment. Chapters show as pieces
of the timeline with gaps between them; a video with too many to fit gets a small tick at each start
instead. Pointing at the timeline shows the chapter too, such as `1:24 · Chapter 3`. **Previous
chapter** more than two seconds into a chapter goes back to its start, and otherwise to the chapter
before.

Who may change the video can correct its chapters. **Edit chapters** on the player's bar (on a
phone, in **More**) opens a row of buttons over the timeline:

- **Start a chapter here** (**Chapter** on a phone) makes a cut where the video is now.
- The arrows move the start of the chapter you are in half a second earlier or later.
- The bin removes that start, so the chapter joins the one before it.
- The tick closes the editing.

A mark over the timeline shows where each chapter starts: drag it to move the start, with the
picture following, or click it to go there. Chapters set this way stay as you left them when the
video is looked at again. From a terminal,
[`file-set-chapters`](../media/commands.md#file-set-chapters) does the same.

Move to the timeline with <kbd>Tab</kbd> to use the keyboard on it: <kbd>←</kbd> and
<kbd>→</kbd> go back and forward five seconds, <kbd>Page Down</kbd> and <kbd>Page Up</kbd> go to the
previous and next chapter (or a tenth of the video, without chapters), and <kbd>Home</kbd> and
<kbd>End</kbd> go to the start and the end.

### Subtitles

A video or recording with a transcript has the CC button. Subtitles start on; once you turn them
off, they stay off for the next video or recording in this browser, until you turn them on again.
When two or more people speak, each line starts with the
speaker's name, in a colour of their own. A voice nobody has named is called **Speaker 1**,
**Speaker 2** and so on.

### Faces in a video

The face boxes follow the faces as the video plays, and **Pin faces** works as it does on a photo.
In the details panel, point at a person or an unnamed face and press **Show at 0:42** in the card
above it. Just above the button the card says when they are on screen, for example **On screen
0:00–0:39, 0:42–1:28**.
The video pauses on the frame where the face is seen most clearly and keeps a box on the face from
there. While it does, a lit button at the end of the row reads **Stop following Ruby Wrenfield**:
press it, or **Stop following** in the card, to let go. On a phone the button is always in the row.

## Listen to a recording

![The viewer on a recording called Voice 001.m4a: a waveform with the playhead line a third of the way in; under it pause, buttons to go back and forward ten seconds, the volume, the clock 0:42 / 2:11, and the subtitle and fullscreen buttons; and the details panel with the speaker chips Speaker 1 · 0:15 and Speaker 2 · 1:36 above the transcript, the current line in bold](../../assets/shots/recording.webp "A recording plays against a picture of its sound. The transcript beside it follows along, and clicking a line jumps there.")

A recording starts playing when it opens. Its picture is the waveform of the sound, and the waveform
is the timeline: the part already played is brighter, a line marks where you are, and a click or a
drag on it jumps there. A large play button sits on it while the recording is paused. Under it are
play or pause (**Play (Space)**, **Pause (Space)**), **Back 10 s** and **Forward 10 s**, mute and
the volume slider (not on a phone), and the clock; at the right end **Subtitles** (CC) when it has a
transcript, **Picture-in-picture** where the browser offers it, and **Fullscreen**. With subtitles
on, the line being said shows between the waveform and the buttons.

<kbd>Space</kbd> or <kbd>k</kbd> plays and pauses, and <kbd>j</kbd>, <kbd>l</kbd>, <kbd>m</kbd>,
<kbd>c</kbd> and <kbd>p</kbd> work as on a video. Move to the waveform with <kbd>Tab</kbd> to use
the same keys as on a video's timeline.

## Read along with a transcript

The media service writes down what is said in videos and recordings, and works out who speaks when.
The transcript appears near the top of the details panel, under the file.

- Each line starts with its time. The line being said is in bold and is kept in view as it plays.
- Click a line to jump to that moment.
- Where the voice changes, the line carries the speaker's name.

Above the lines is a chip for each voice, such as **Speaker 1 · 1:38**: who it is and how long they
speak in the file. A voice heard for only a few seconds, such as a child answering or someone off
camera, gets a chip of its own too.

- The small play button on a chip (**Hear Speaker 1**) jumps to the start of that voice's longest turn.
- Click a chip to say who it is. On a named voice it opens **Open this person** and **This voice is
  wrong**, which asks whose voice it is, as in [A person who is heard](#a-person-who-is-heard); if you
  may not change the file, it opens the person's page. An unnamed one opens the
  review, where you name them or say they are someone already in the archive. A voice that belongs
  to nobody yet becomes an unidentified person of its own first; this needs permission to change
  the file.

A transcript can also read **No speech was detected.**, or **Transcript unavailable.** when it could
not be loaded.

### Correct the subtitles

The transcript is written by a machine, and it mishears: a name, a word in a dialect, a line it
invents over a quiet stretch, or one it never heard. You can correct it on a video or a recording
you may change.

1. On the toolbar, choose **Edit subtitles**, or **Add
   subtitles** when there are none.
2. The dialog **Subtitles** opens where the viewer was playing, and pauses it: the video (or the
   recording's waveform) on the left, above a timeline that shows where every line lies, and the
   lines on the right (below, on a narrow screen). The line being said is drawn over the picture as
   it reads now, with your changes, and tinted in the list.
3. Correct a line by typing in it. Each line has its start and end, which you can type
   (`1:23.4`, or seconds such as `83.4`), and a play button that plays just that line and stops.
4. The line you are in has buttons to start or end it at the playhead, split it at the cursor, join
   it with the next line, and delete it. **Add line** puts a new line at the playhead.
5. Say who speaks a line with the name beside its times; see
   [Who says a line](#who-says-a-line).
6. Press **Save**, or <kbd>Ctrl</kbd>+<kbd>Enter</kbd>. An empty line is left out. A line that ends
   before it starts is marked in red and must be fixed first.

The keys work while you type in a line, so you can listen and write at once:

| Key                                                           | What it does                                                                |
| ------------------------------------------------------------- | --------------------------------------------------------------------------- |
| <kbd>Ctrl</kbd>+<kbd>Space</kbd>, <kbd>Alt</kbd>+<kbd>K</kbd> | Play or pause. Outside a text box <kbd>Space</kbd> and <kbd>k</kbd> do too. |
| <kbd>Alt</kbd>+<kbd>J</kbd> / <kbd>Alt</kbd>+<kbd>L</kbd>     | Back or forward two seconds.                                                |
| <kbd>Alt</kbd>+<kbd>P</kbd>                                   | Play the line, from its start to its end.                                   |
| <kbd>Alt</kbd>+<kbd>I</kbd> / <kbd>Alt</kbd>+<kbd>O</kbd>     | The line starts, or ends, at the playhead.                                  |
| <kbd>Alt</kbd>+<kbd>N</kbd>                                   | A new line at the playhead.                                                 |
| <kbd>Alt</kbd>+<kbd>S</kbd>                                   | Split the line at the cursor.                                               |
| <kbd>Alt</kbd>+<kbd>W</kbd>                                   | Who says the line.                                                          |
| <kbd>Alt</kbd>+<kbd>↑</kbd> / <kbd>Alt</kbd>+<kbd>↓</kbd>     | The line before, or after.                                                  |

Closing with changes not saved asks first. What you save is what the subtitles, the transcript in
the details panel and search show from then on, and EiN keeps it: the file is not transcribed
again, not even when the media service's transcription improves.
Saving does not wait for the media service: when it is away, the lines are saved at once and search
finds the new words once the service is back.

For a recording or video you reach from a search for words that are said in it, the viewer opens at
the moment they are said.

### Who says a line

EiN hears who speaks when, and gives each line the voice heard most during it. When that is the wrong
one, or nobody, say who it is in the **Subtitles** dialog. The name shows where the speaker changes,
and always on the line you are in, where one nobody is heard in has **Add speaker**.

1. Click the name, or press <kbd>Alt</kbd>+<kbd>W</kbd>. The list shows the voices **In this
   recording**, then the other **People** who have a name.
2. Pick one, or type to find them and press <kbd>Enter</kbd>. A name nobody has is offered under
   **Someone new**, and becomes a person when you save. **No speaker** takes the name off the line.
3. Press **Save**.

The line is theirs from then on: in the subtitles, in the transcript, and in how long each voice
speaks. It stays that way when EiN finds the voices anew or decides again who they are. Someone who
was not among the voices gets a chip of their own above the transcript, and the recording is in
**Heard in** on their page. A voice that has lost all its lines is gone from the recording.

To leave a line to EiN again, open the list and choose **As heard**. It shows who that is once you have
saved.

> [!TIP]
> When a voice is the wrong person all through the recording, correct the voice instead: click its chip
> above the transcript and choose [**This voice is wrong**](#a-person-who-is-heard).

## Read a document

A document opens in the viewer to be read:

- a **PDF** in your browser's own PDF reader, with its pages, zoom, search and printing;
- a **Word** (`.docx` or `.doc`), **OpenDocument** or **RTF** file the same way, as the PDF EiN made
  of it;
- a **plain text** file, a Markdown note or an HTML page as its text. A long one shows its first
  256 KB; **Download** has the rest.

While the PDF reader has the keyboard, the arrow keys move through the document; click the bar under
it to move between files with them again. On a phone, where a browser often cannot show a PDF inside
a page, the viewer shows the first page and **Open the document**, which opens the PDF on its own.
In a slideshow a document shows its first page.

A document whose PDF EiN has not made yet, or one it cannot open, shows its first page or an icon
and says so. Use **Download** in the More menu to open it on your device.

## Watch a slideshow

1. Open the picture to start from, in the album or list you want to show.
2. Press **Start slideshow** (the play button in the bar). On a phone it is in ⋮. It is greyed out
   when the list holds only one file.
3. The browser goes fullscreen, if it allows that; if not, the slideshow runs in the window. The
   close button, the arrows, the details panel and the face boxes go away, and the bar lies over the
   bottom of the picture. Pinned face names stay on and follow the picture.
4. Each photo stays on screen for **Seconds per slide**, 3 unless you change it, and fades into the
   next. With **Ken Burns effect** on, as it is unless you turn it off, each photo slowly pans and
   zooms. Videos and recordings play to their end before the next file. One that will not play is
   skipped after one slide's time.

The slideshow follows the list's order and goes round from the last file to the first, until you
stop it. There is no shuffle. <kbd>←</kbd> and <kbd>→</kbd> still step back and forward.
<kbd>Space</kbd> pauses it: the bar says **Paused**, a photo stays, and a video or recording stops
where it is, and one you step to waits to be played; <kbd>Space</kbd> again goes on. While it runs,
the screen is kept from going to sleep.

To stop the slideshow, press **Stop slideshow** in the bar, click the picture, press <kbd>Esc</kbd>,
or leave fullscreen.

### Start a slideshow from a link

Add `slideshow` to the address of a page that lists pictures, and the slideshow starts as the page
opens, from its first file. Open the album, the search on the **Media** page, a person's or a
place's pictures or your **Favourites**, and add `?slideshow` to the end of the address in the
browser, or `&slideshow` when it already has a `?` in it: `/media?q=sailboat&slideshow` shows every
picture of a sailboat. Such an address can be kept as a bookmark, or sent to someone who may see
the pictures.

On a page with a file already open in the viewer, the slideshow starts from that file. The browser
asks for a click before it goes fullscreen, so a slideshow started from a link runs in the window.
Once it runs, `slideshow` leaves the address: stopping it is final, and going back or reloading the
page does not start it again.

`slideshow=screen` runs it for a screen that nobody touches, such as a TV in the hall. The bar
keeps the counter, the date and the place, but leaves out **Stop slideshow** and the pointer, and
the slideshow does not ask for fullscreen.

For a screen, the slideshow page shows the slideshow alone, over the whole window, with nothing of
the page that lists the pictures: `/slideshow` with what to show as a search's address has it,
`under` an album, the words and the filters. `/slideshow?under=/archive/albums/Summer&slideshow=screen`
shows an album from its newest picture, with `&order=oldest` from its oldest, and
`/slideshow?q=sailboat&slideshow=screen` every picture of a sailboat. The cast icon of an album
and of the **Media** page gives a screen this page. A TV that plays video but runs no browser of its own
shows it as live video the media service makes of the page, with its sound, started in the
terminal with `page-stream start '/slideshow?q=sailboat&slideshow=screen'`; see
[A dashboard on a TV](../dashboard/screens.md#on-a-tv).

To change the timing or turn the pan and zoom off, open your picture at the top right, choose
**Profile**, then the **Preferences** tab, and look under **Playback**:

| Setting               | What it does                                       | Default |
| --------------------- | -------------------------------------------------- | ------- |
| **Seconds per slide** | How long each photo is shown in a slideshow.       | `3`     |
| **Ken Burns effect**  | Slowly pan and zoom each photo during a slideshow. | on      |

They are yours alone and do not change anyone else's slideshows. See
[Your profile, favourites and trash](../guide/profile.md), and in the settings reference
[`CFG_USER_SLIDESHOW_SECONDS`](../reference/settings.md#cfg_user_slideshow_seconds) and
[`CFG_USER_KEN_BURNS`](../reference/settings.md#cfg_user_ken_burns).

## Mark a favourite

Press the heart in the bar, or <kbd>s</kbd>; on a phone choose **Favourite** in ⋮. The heart turns
red. Press it again (**Unfavourite**) to take the picture out of your favourites.

Your favourites are your own: open your picture at the top right and choose **Favourites** to see
them all, by day. To heart many pictures at once, select them in the grid and use **Favourite** in
the selection bar. Visitors who are not signed in have no favourites and see no heart. See
[Your profile, favourites and trash](../guide/profile.md).

## What you see depends on who you are

| You are                              | What differs                                                                                                                                                                                                                                    |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Signed in, and may change the file   | Everything on this page.                                                                                                                                                                                                                        |
| Signed in, and may only see the file | No **Show toolbar** and no toolbar; **Add to album** is in a grid's selection bar. You read comments but cannot write them, and see the text language without the menu. No **Edit text**, **Edit subtitles**, **Edit faces**, rotate or mirror. |
| A visitor who is not signed in       | No heart, no toolbar and no sharing chip. **Path** is plain text.                                                                                                                                                                               |
| Someone who opened a share link      | The pictures without the details panel; its handle and <kbd>i</kbd> are not there.                                                                                                                                                              |

[Access](../guide/access.md) explains who can see what.

## When something is not as expected

**A picture you added a moment ago has no thumbnail, faces, text or transcript yet.**
The media service works through added files in the background, and the viewer fills in as each step
finishes. Until it is done, an administrator sees the **Status** read **Catching up**. Text in
pictures waits until the file leaves staging. See [Getting your photos in](importing.md).

**"This rendition could not be played. It may still be transcoding."**
The version of the video or recording that the browser plays has not been made yet, or failed. Wait
a while and open it again.

**"This browser or device cannot play AV1, the format this video is in."**
EiN makes its playable videos in the AV1 format, and this browser or device cannot decode it. Use a
current browser on another device, or **Download** the original.

**"This file cannot be played"**, with "The original is damaged, so no preview or playable version
could be made from it."
The uploaded file itself cannot be read; the reason is under the message. **Download** it to check
the file on your own device.

**A document says "EiN cannot show this document here".**
A Word, OpenDocument or RTF file is shown as the PDF EiN makes of it, and that PDF is not made yet,
or the file cannot be opened. Wait a while and open it again, or use **Download** in the More menu to
open the file on your device. Its text can still be found with search; see
[Supported files](file-types.md).

**There is no Show text under the picture.**
No text was read from this picture, or it is a video or a recording. Add the text yourself with
**Add text** on the toolbar, if you may change the file.

**Start slideshow is greyed out.**
The list holds only one file. Open the viewer from an album or a longer list.

**The date or the place is wrong.**
See [Dates and places of pictures](dates-places.md).

## From the shell

What the viewer shows and changes can also be done in [EiN's terminal](../shell/terminal.md):

| Command                                                                                       | What it does                                                       |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [`media-details`](commands.md#media-details) `<file>`                                         | Everything the details panel shows about a file.                   |
| [`file-set-description`](commands.md#file-set-description) `--text '…' <file>`                | Sets or clears the description.                                    |
| [`file-set-text`](../media/commands.md#file-set-text) `--text '…' <file>`                     | Writes the text in a picture by hand.                              |
| [`file-set-text-language`](../media/commands.md#file-set-text-language) `<file> <code\|auto>` | Reads the text again in a language.                                |
| [`file-set-transcript`](../media/commands.md#file-set-transcript) `<file> < subtitles.vtt`    | Writes what is said in a video or recording, as WebVTT, by hand.   |
| [`file-set-speaker`](commands.md#file-set-speaker) `<file> 12.3-15.2=<person>`                | Says who speaks from one second to another.                        |
| [`file-set-orientation`](commands.md#file-set-orientation) `--rotate cw <file>`               | Turns a file; `ccw` and `180` too, and `--toggle-mirror` flips it. |
| [`star`](../reference/commands-core.md#star) `<path>`, `star -d <path>`                       | Marks a favourite, or takes it away.                               |

```bash
# in EiN's terminal
media-details /archive/albums/Cornwall_1968/img20120303_133900582.jpg
file-set-text-language /archive/albums/Cornwall_1968/img20120303_133900582.jpg en
```

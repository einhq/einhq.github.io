# Supported files

EiN keeps any file you give it. What it works out from a file depends on what kind of file it is:
a photo gets thumbnails, faces and a date, a video also gets a version your browser can play, and a
document has its text read for search. This page is for everyone who brings files into EiN. It
lists the formats EiN recognises, what it makes from each, and what happens to the rest.

## What EiN does with each kind of file

| Kind                            | Formats                                                    | What EiN works out                                                                                                  |
| ------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [Photos](#photos)               | JPEG, HEIC, PNG, TIFF, WebP, AVIF, GIF, BMP, camera RAW    | date, place, camera, thumbnails, faces, text in the picture, what it shows, look-alikes                             |
| [Videos](#videos)               | MP4, MOV, M4V, MTS and M2TS, MPG, AVI, MKV, WebM, 3GP, FLV | date, place, camera, a playable version, a preview clip, chapters, faces, what is said and who says it, look-alikes |
| [Recordings](#recordings)       | M4A, MP3, WAV, FLAC, Ogg and Opus, AMR                     | date, a playable version, a picture of the sound, what is said and who says it, the same recording twice            |
| [Documents](#documents)         | PDF, Word, OpenDocument, RTF and plain text                | a picture of the first page, a version to read in the viewer, the text for search; the text of scanned pages too    |
| [Sidecar files](#sidecar-files) | Google Takeout JSON, XMP                                   | nothing of their own: they give their picture its date, place and caption                                           |
| [GPS tracks](#gps-tracks)       | GPX                                                        | the route, added to the track of the device it was recorded on                                                      |
| [Family trees](#family-trees)   | GEDCOM                                                     | the people, their relations, events and homes, found among the archive's people or added                            |
| [Zip files](#zip-files)         | ZIP                                                        | in staging, expanded into the files it holds                                                                        |
| [Everything else](#other-files) | any file                                                   | kept as it is, and nothing more                                                                                     |

The work happens in the background after a file arrives, and each part shows up when it is done;
[Getting your photos in](importing.md#why-new-pictures-have-no-thumbnails-yet) explains the order.
A file you upload into staging is read once it arrives, but the text in pictures and documents is
read only when you file it into an album.

## How EiN tells what a file is

EiN looks at the first bytes of a file, not at its name. A JPEG photo named `IMG_0412.png` is
still a JPEG photo, and a file with no extension at all is recognised the same way. It makes no
difference whether the file came in with an upload into staging or into an album, by dropping it
on a page, or over [SFTP](../shell/ssh-sftp.md). A program that copies a file over SFTP under a
temporary name, such as `IMG_0412.jpg.filepart`, and renames it when it is done gets the type the
final name gives, and the file is prepared under that name.

The name decides in three cases, because the bytes say too little:

- **Camera RAW files.** Most RAW formats look like a TIFF picture from their first bytes, so EiN
  goes by the extension, such as `.NEF` or `.CR3`. Capital or small letters do not matter.
- **Sidecar files.** A text file ending in `.json` is JSON data, and one ending in `.xmp` is an XMP
  sidecar, not a document to read.
- **Office files.** Word, Excel and PowerPoint files, OpenDocument files and EPUB books begin like
  any zip file, and the old Word, Excel and PowerPoint formats (`.doc`, `.xls`, `.ppt`) all begin
  alike, so EiN goes by the extension, such as `.docx` or `.odt`.

Once the media service has read a photo, video or recording, the type it reports is the one EiN
keeps. To see what EiN made of a file, run `mime` in the terminal; see
[In the terminal](#in-the-terminal).

## Photos

EiN recognises JPEG, HEIC and HEIF (what iPhones take), PNG, TIFF, WebP, AVIF, GIF and BMP, and the
camera RAW formats below.

For each photo, EiN:

- reads its date, its GPS position and the camera or phone that took it; see
  [Dates and places of pictures](dates-places.md) and [Cameras](cameras.md);
- makes thumbnails and screen-sized copies in the AVIF format: a square of 320 pixels, and copies
  that fit inside 512, 800, 1,600 and 2,560 pixels. These copies are never larger than the photo,
  so a small one gets only the sizes up to its own;
- finds the faces in it ([People and faces](people.md));
- reads any text in it, printed or handwritten, so that search finds it
  ([Read the text in a picture](viewer.md#read-the-text-in-a-picture));
- works out what it shows, so that you can search for "a dog on a beach";
- takes a fingerprint, which finds copies, look-alikes and bursts ([Duplicates](duplicates.md)).

An animated GIF, PNG or WebP plays in the viewer. Everywhere else it shows as a still picture, with a
play symbol on its tile, and its length when the file says it.

That still picture is the first frame, and of a TIFF with several pages the first page. Up to version 0.6.15 the
media service took the last one, which in many animations is only the parts that changed. EiN makes those
pictures again by itself [after the update](../admin/updating.md#repairs-after-an-update).

![The viewer on a handwritten postcard from 1968, with the text read from it laid over a darkened copy: Dear Joan, the cottage is ours, signed Love, Peggy](../../assets/shots/postcard.webp "Text in a photo is read, handwriting included, and search finds the picture by it.")

### Camera RAW

EiN takes the RAW files of these cameras:

| Extension              | Camera                                     |
| ---------------------- | ------------------------------------------ |
| `.cr2`, `.cr3`, `.crw` | Canon                                      |
| `.nef`, `.nrw`         | Nikon                                      |
| `.arw`, `.sr2`         | Sony                                       |
| `.raf`                 | Fujifilm                                   |
| `.orf`                 | Olympus                                    |
| `.rw2`, `.raw`         | Panasonic                                  |
| `.pef`                 | Pentax                                     |
| `.dng`                 | Adobe DNG, used by many cameras and phones |
| `.x3f`                 | Sigma                                      |
| `.mrw`                 | Minolta                                    |
| `.dcr`, `.kdc`         | Kodak                                      |
| `.3fr`                 | Hasselblad                                 |
| `.iiq`                 | Phase One                                  |
| `.erf`                 | Epson                                      |
| `.srw`                 | Samsung                                    |
| `.rwl`                 | Leica                                      |

A RAW file gets everything a JPEG gets. EiN develops it for the thumbnails; a RAW file whose sensor
data cannot be read is shown from the JPEG preview the camera put inside it. Faces and text are read
from that preview too.

When the camera saved a JPEG beside the RAW, under the same name (`IMG_1234.CR2` and
`IMG_1234.JPG`), EiN files the RAW under the JPEG two minutes after it arrives, which leaves the
JPEG time to arrive too. The RAW is then a version of that JPEG:

- the album, search and the timeline show the JPEG alone;
- the viewer lists the RAW under **Versions** in the [details panel](viewer.md#the-details-panel),
  where its name downloads it;
- the faces found on the RAW are deleted, since the JPEG has the same ones. A person who was only
  in those faces, and has no name, goes with them.

EiN also knows a picture you developed from the RAW and saved under another name. It goes by the
moment the two were taken: the same second, the same fraction of it and the same camera. The second
alone is not enough, since a burst has several shots in one. This works whichever file comes first,
once both are read, and in [staging](staging.md) as well as in an album. Some cameras write no
fraction of a second; their RAW files are matched by name only.

A RAW stays a picture of its own when:

- no picture has its name or its moment;
- two pictures of its name are in the folder (a JPEG and a HEIC, say), and EiN cannot tell which it
  belongs to;
- it is in an album, and its picture is still in staging or in another album. When you put the picture
  in the RAW's album, the RAW goes under it.

A RAW that was there before EiN did this is filed with
[**Hide RAW files**](albums.md#hide-raw-files) in its album's menu, or with
[`raw --sort`](commands.md#raw). A RAW that arrives again after it was filed, as an import run a second
time can bring it, takes the place of the version already under its JPEG when the two hold the
same bytes; when they differ it stays where it is, and the sort says the version already exists.

A RAW is never a [look-alike](duplicates.md) of a picture. It is that picture's negative, so EiN does
not ask you to choose between the two, and never suggests removing one because of the other.

## Videos

EiN recognises MP4, MOV (what iPhones and many cameras record), M4V, MTS and M2TS (AVCHD
camcorders), MPG, AVI, MKV, WebM, 3GP and FLV.

For each video, EiN:

- reads its date, its GPS position and the camera or phone that recorded it;
- makes a still for its tile and the poster shown before it plays, from a second in. When that
  frame shows nothing, such as black, white or a tape's blue screen, the still comes from further
  into the video;
- makes a version your browser plays, at most 1920 × 1080 pixels, in the AV1 format inside an MP4
  file, with the sound at 128 kbit/s;
- draws whole pictures where the video holds half ones: a tape's picture, and that of many
  camcorders, comes in two halves a fiftieth or sixtieth of a second apart, which a computer would
  show as combs along everything that moves ([Tapes that show combs](#tapes-that-show-combs));
- makes a silent clip of up to 20 seconds that plays when you point at the tile, starting where
  the still was taken. A video shorter than 2 seconds gets none: its still already shows it all;
- makes the small pictures you see when you move along the timeline, and finds where one shot cuts
  to the next, which become its chapters ([Play a video](viewer.md#play-a-video));
- finds the faces in it, and works out what it shows;
- writes down what is said in it and recognises who says it, so that search finds the words and the
  viewer can show subtitles;
- takes a fingerprint, which finds copies and look-alikes.

The viewer plays the AV1 version, not the original. A browser or device that cannot play AV1 says
so; the original can still be downloaded. If a video is too long or too heavy for the media service
to convert within its limits, which can happen on a machine without a graphics card, it gets no
playable version. Use **Download** to watch it on your own device.

### Tapes that show combs

EiN from before December 2026 made its versions of tapes and of interlaced camcorder recordings with the
combs left in. [After the update](../admin/updating.md#repairs-after-an-update) it reads each video once and
has their stills, clips and playable versions made again by itself, in the background, in about the time it
takes to make them for newly added videos. Each old one plays until the new one takes its place. Nothing
else is made again, and the originals are never changed. `renditions-deinterlace` in EiN's terminal says how
many are left.

A tape that some other program has already turned into an ordinary video file with the combs in the
picture still shows them: the file does not say that they are there.
[**Restore…**](viewer.md#restore-an-old-film-or-tape) makes a copy without them.

### Tapes with no faces found

A media service older than version 0.6.12 may have seen only one picture, often a black one, of a tape or an
interlaced camcorder recording. EiN then found nobody in it, or in a few cases faces that are not in it, and
seldom tied its voices to a face. Once the media service is new enough, EiN has their faces looked for again
by itself [after the update](../admin/updating.md#repairs-after-an-update). They are found in the background, after
those of newly added videos, which can take hours for a shelf of tapes, and new pictures and videos get their
people first meanwhile. Then EiN works out again who is seen speaking. `video-faces-repair` in EiN's terminal says
how many are left.
A face somebody named keeps its name. New faces are recognised like any others, and those that match nobody become
[unidentified people](people.md).

## Recordings

EiN recognises M4A (what phone voice memos are), MP3, WAV, FLAC, Ogg and Opus, and AMR. M4B
audiobooks count as recordings too. So does an MP4, MOV, MKV, WebM or 3GP file that holds sound and no picture,
which is what some phones save a voice memo or a recorded call as, whatever its name ends in.

For each recording, EiN:

- reads its date, where the file has one;
- makes a version your browser plays: AAC at no more than 128 kbit/s and 44.1 kHz, in an `.m4a`
  file;
- draws a picture of the sound, its waveform, which is the recording's tile and what you see while
  it plays;
- writes down what is said in it and recognises who says it
  ([Listen to a recording](viewer.md#listen-to-a-recording));
- takes a fingerprint of the sound, which finds the same recording twice. A recording shorter than
  about 2.5 seconds gets none.

![The viewer on a recording called Voice 001.m4a: a waveform with the playhead a third of the way in, the play controls under it, and the transcript beside it under chips for two speakers, the current line in bold](../../assets/shots/recording.webp "A recording's tile and player show a picture of its sound, and the transcript beside it is searchable.")

### Voice memos shown as videos

An older version of EiN took a voice memo in such a file for a video, which had no picture on its tile and did not
play. EiN makes them recordings by itself [after the update](../admin/updating.md#repairs-after-an-update), and
their waveforms and playable versions follow in the background. `sound-repair` in EiN's terminal says how many are left.

## Documents

EiN reads the text of PDF files, Word (`.docx` and old `.doc`), RTF and OpenDocument (`.odt`) files
and plain text files, so that search finds a document by what it
is about: a search for `Christmas letter` finds the family newsletter of 2019. See
[Search and the finder](search.md#find-photos-videos-recordings-and-documents).

- **PDF.** EiN reads the text the PDF holds. A page with almost no text, such as a scanned letter,
  is read as a picture instead, handwriting included. At most 40 pages of one PDF are read this
  way; the pages after that keep only the text they hold.
- **Plain text.** Any file that is text, whatever its name: `.txt`, a Markdown note, an HTML page.
  An SVG drawing is text too, so EiN treats it as a document, not as a picture.
- **Word, RTF and OpenDocument.** A `.docx`, `.doc`, `.rtf` or `.odt` file. An old Word or RTF file
  is read from a PDF made of it, as the viewer's is, and a page of it that is only a picture is read
  as a scanned PDF page is.

A document's text is read once the file is in an album or elsewhere in the library, not while it
waits in staging. Files in folders whose name starts with a dot, such as the trash, are not read.

EiN also draws the first page of a PDF, Word (`.docx` and old `.doc`), OpenDocument, RTF or plain
text file, which is its tile in an album and on the Media page, and makes a PDF of a Word,
OpenDocument or RTF file once, which the viewer shows. The viewer shows a PDF as it is and plain text
as text ([Read a document](viewer.md#read-a-document)). A document EiN cannot open keeps a plain
tile; use **Download** to open it on your device.

The **Documents** choice on the [Media page](media.md#show-one-kind-of-file) also lists Markdown and
HTML files, which the viewer shows as text.

## Sidecar files

A sidecar is a small file beside a picture that says things about it:

- the JSON file Google Photos writes beside every photo and video of a Takeout, such as
  `IMG_0001.jpg.supplemental-metadata.json`;
- the XMP file a photo editor or a scanning tool writes, `IMG_0001.jpg.xmp` or `IMG_0001.xmp`.

A sidecar is not a picture or a document of its own. In staging, EiN pairs it with its picture and
moves it under it, and the picture takes its date, its place where the file has no GPS position,
and its caption. [A Google Takeout export](importing.md#a-google-takeout-export) shows what each
part of a Takeout becomes. A sidecar that matches no picture stays where it is, among the
category's **Other files**.

An XMP file can also say which files the picture was made from, as a scanning tool does for the
lossless master it made a picture from and the master's infrared scan
(`xmpMM:DerivedFrom` and `xmpMM:Ingredients`). Each of those files that lies beside the picture
becomes a version of it, as a [camera RAW](#camera-raw) becomes one of its JPEG: it leaves the
folder and the album, and the viewer lists it under **Versions**, where its name downloads it. A
file named this way that is uploaded after the picture is filed when it arrives. Only files in the
same folder count, by their names; a name with a folder in it is passed over.

## GPS tracks

A GPX file is a route recorded by a GPS tracker, a watch or a tracking app. In staging it is not a
picture: EiN gives it to the device the file names, whose track takes its points, and the file moves
to the track's `routes` folder, where the track links it. On a device's **Trips** tab you can upload
GPX files to it directly. See [GPX files in staging](tracks.md#gpx-files-in-staging) and
[Upload a GPX file to a device](tracks.md#upload-a-gpx-file-to-a-device).

## Family trees

A GEDCOM file (`.ged`) is a family tree as genealogy programs export it, in any of the character
sets they write: UTF-8, UTF-16, ANSEL or ANSI. In staging it is not a document: it waits for you to
look over its family tree beside the archive's, and then EiN finds each of its people among the
archive's people or makes them a page, adds the parents and partners, the
events, the homes and the notes it gives, and keeps the file in `/archive/sources/genealogy/`, where every person it describes links it. Its
text is not made searchable. See
[Bring in a family tree from a GEDCOM file](family.md#bring-in-a-family-tree-from-a-gedcom-file).

## Zip files

A zip file that you upload or copy anywhere into a staging category is expanded once its upload has
ended: what it holds goes into the folder the zip lies in, and the zip is removed. Outside staging,
for example uploaded into an album, a zip stays a zip.
[Zips and Google Takeout exports](importing.md#zips-and-google-takeout-exports) has the details.

Only zip files are expanded. A `.tar`, `.7z` or `.rar` archive is kept as it is, and so is an
[office file](#how-ein-tells-what-a-file-is) such as a `.docx`, `.xlsx` or `.odt`, though it is a
zip inside.

## Other files

Any other file is kept as it came, with its name and size, and nothing is made from it. In staging
it counts among the category's **Other files**, and the **Nodes** view of the **Files** tab lists
it, where you can move or discard it ([Sorting in staging](staging.md#files-folders-and-moving)).
It does not appear on the Media page, in albums' grids or in search by content. You reach it over
[SFTP](../shell/ssh-sftp.md) or in the [terminal](../shell/terminal.md), and an administrator also
on the **Nodes** page.

Some media formats are among these, because EiN does not recognise them from their first bytes:

| Format                        | Usual extension |
| ----------------------------- | --------------- |
| Windows Media video and audio | `.wmv`, `.wma`  |
| AIFF audio                    | `.aif`, `.aiff` |
| AAC audio outside an M4A file | `.aac`          |
| JPEG XL                       | `.jxl`          |

To have EiN work with such a file, convert it on your own computer first: a video to MP4, a sound to
M4A, FLAC or WAV, a JPEG XL picture to JPEG or PNG. A JPEG XL master that a picture's XMP file names
as what it was made from becomes a version of that picture instead ([Sidecar files](#sidecar-files)).

## Your originals stay as they are

EiN never changes the bytes of the file you uploaded. Thumbnails, playable versions, transcripts,
read text and everything else it works out are kept beside the file. When you correct a date,
turn a picture or write its text by hand, EiN changes what it keeps, not the file. **Download** in
the viewer, and the file name at the top of its details panel, always give you the original.

## When a file does not show up as expected

| What you see                                                                        | Why                                                                                                                 | What to do                                                                                                     |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| A new picture shows a plain tile with a picture icon                                | Its thumbnails are not made yet.                                                                                    | Wait. A large import keeps the media service busy for a long while.                                            |
| A file you uploaded into staging is counted under **Other files**                   | EiN did not recognise it as a picture, video or recording: a document, a sidecar, or a format from the table above. | Look at it in the **Nodes** view of the **Files** tab. Convert an unrecognised media file and upload it again. |
| A video or recording says "This file cannot be played"                              | The file is damaged: nothing can read it. The reason is under the message.                                          | **Download** it and check it on your own device.                                                               |
| A video says "This browser or device cannot play AV1, the format this video is in." | The browser cannot play the format EiN makes playable videos in.                                                    | Use a current browser, or **Download** the original.                                                           |
| A document is not found by its words                                                | It is still in staging, or it is a format whose text EiN does not read.                                             | File it into an album. Save an RTF or `.doc` file as PDF or `.docx`.                                           |
| A RAW file is shown as an ordinary picture with no RAW detail                       | Its sensor data could not be read, so it is shown from the preview inside it.                                       | Nothing is lost: the original is kept, and **Download** gives it to you.                                       |

[Viewing photos, videos and recordings](viewer.md#when-something-is-not-as-expected) covers the
viewer's other messages.

## In the terminal

`mime` shows the type EiN stored for a file, the type its name suggests, and the type its first
bytes say, and whether it counts as camera RAW:

```bash
# in EiN's terminal
mime "/archive/albums/Christmas in Wellington/IMG_0412.HEIC"
```

```text
stored:  image/heic
ext:     image/heic
content: image/heic
raw:     no
```

A file whose `stored` line says `application/octet-stream` was not recognised; one that says
`application/zip` is kept as a zip.

Two commands do a file's reading again, for a file you may change:

| Command                    | What it does                                                                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `exif-extract -f <file>`   | Reads a photo's, video's or recording's metadata again, and dates and places it again from what it read. A file marked as unreadable is tried again. |
| `index-document -f <file>` | Reads a document's text again.                                                                                                                       |

Every command and its options are in the
[Media module's command reference](../media/commands.md#exif-extract) and the
[core command reference](../reference/commands-core.md#mime).

## Related pages

- [Getting your photos in](importing.md): every way to bring files into EiN, and what happens next.
- [Sorting in staging](staging.md): where uploaded files wait until you file them.
- [Viewing photos, videos and recordings](viewer.md): how each kind of file is shown and played.
- [Search and the finder](search.md): finding files by what they show, say and contain.
- [Duplicates](duplicates.md): copies and look-alikes, and which format is kept.
- [Files and storage](../concepts/files.md): how EiN stores files and what it keeps beside them.
- [The media service](../ems/index.md): the part of EiN that does the reading.

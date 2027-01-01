# Duplicates

This page is for anyone sorting new pictures in staging. It covers how EiN tells exact copies,
look-alikes and bursts apart, where it marks them, and how you remove the copies you do not want.
The version you keep is filled in with anything the copies held that it lacks.

Everything here happens in your own staging area, before pictures join the shared library. How
pictures get there is on [Getting your photos in](importing.md), and the rest of staging is on
[Sorting in staging](staging.md).

## Copies, look-alikes and bursts

EiN sorts "the same picture twice" into three kinds and treats each one differently.

![Three columns: an exact copy, two identical pictures found by checksum to be the same bytes and kept once; a look-alike, a picture and a smaller version of it found by fingerprint to be 97% alike and left for you to judge; and a burst, three shots taken seconds apart and folded into a stack of 3, never a duplicate](../diagrams/duplicates.svg "An exact copy is kept once, a look-alike is yours to judge, and a burst is a stack, never a duplicate")

| Kind       | What it is                                                                                                                                                                      | When EiN finds it                                     | What happens                                                                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Exact copy | The same file, byte for byte: the same photo uploaded twice, or a second copy of an export                                                                                      | As the file is read on arrival                        | One copy is kept. The others are not processed, and each one shows its original's picture         |
| Look-alike | The same picture in other bytes: a smaller version a messenger or cloud service saved, a copy compressed again, a re-save in another format, a video or recording encoded again | Once the file is prepared and its fingerprint is made | Listed on a tab of its own, the plainly lesser versions apart from those worth a look. You decide |
| Burst      | Several shots taken a moment apart                                                                                                                                              | When the pictures are grouped                         | Not a duplicate. The shots are folded into a stack, and nothing is removed                        |

EiN compares each new file with the library photos you can open and with the rest of your own
staging area, across all your categories. A copy in someone else's staging area, or in a library
album you cannot open, does not count.

Two pictures are look-alikes only when they are at least 95% alike **and** something says that one
is a version of the other:

- it has fewer pixels, in the same shape;
- it has lost the time it was taken, as pictures sent through a messenger do;
- or both are the same shot: taken in the same second, with the same fraction of it or the same
  file name.

Two photos that your camera took at different moments are therefore never look-alikes, however
alike they look. EiN compares the camera's own clock in each file, also for photos from Google Takeout.

These are not look-alikes either, since each is a picture of its own:

- an **edit**: a crop, a black-and-white copy, or one whose name says it was edited, such as
  `IMG_0001-edited.jpg` from Google Photos;
- an **animation**, such as a GIF that Google Photos made of several of your photos;
- a **camera RAW** and the JPEG made from it. EiN files the RAW under its picture instead
  ([Camera RAW](file-types.md#camera-raw)), so neither is ever suggested for removal because of the other.

A very small copy, such as a thumbnail of 320 pixels, is often less than 95% alike and is then not
found, and neither is a picture turned on its side. A picture that looks like thirty or more other files, such as a dark frame or a test chart,
counts as alike to none of them.

## An exact copy shows its original

When a file arrives that is an exact copy of one you can open, in the library or earlier in your
staging area, EiN does not process it. It makes no previews, finds no faces and adds nothing to
search. Taking in a second copy of a large export therefore costs a moment per file, not minutes.

While it stays a copy:

- the **Duplicates** tab shows it with its original's picture, since the bytes are the same;
- it joins no suggested group in **Sort**;
- the **Media** view of the **Files** tab leaves it out (the **Nodes** view lists every file, copies too);
- it does not count among the files being prepared.

Among identical files in your staging area, the one that arrived first is the original. When you
file an original into the library, its copies still in staging become copies of the library photo.

[Private](../guide/access.md#hide-something-from-your-own-sign-in) media is never the original of a
file that is not private, nor a look-alike of one, since whoever reads the copy would see what it
copies. When an original is made private, its copies take another original or become one, and the
files that looked like it no longer list it, within moments; made not private again, it takes its
place back.

When a copy no longer has an original you can open, EiN processes it where it is, like any new
file. If you discard the original in staging, this happens at once, and the copy is then grouped
like any other file. If the original goes some other way, for example when someone deletes it from the
library, it happens within the hour.

## Where duplicates are marked

Only exact copies are marked: files with the same bytes. Look-alikes are not, since each is a
picture of its own beside the other, where you can see them. They have a
[tab of their own](#the-look-alikes-tab), and the viewer's **Similar** section shows
the pictures that look like one.

### In Sort and on the Files tab

In the **Sort** stream and in the **Media** view of a category's **Files** tab, a picture that has
exact copies carries a badge with a copy icon and how many identical files there are, itself
included: **⧉ 2** for a photo and one copy. A library icon beside the number says that one of them
is already in the library. The copies themselves join no group, so in Sort the badge is how you
see them.

Click the badge to see where the file lies. The dialog, **The same file in two places**, shows the
picture once, and beside each place what becomes of the file there: **Kept here**, **To the trash**,
or **Stays, in another category**. Choose the place to keep it in, then click **Remove 1 copy**. When
the library has the file there is nothing to choose, since the library's is always the one kept.

When you file a group into an album, its pictures go and their copies stay in staging. Each copy
is then a copy of a library photo, listed under **Already in the library** on the **Duplicates**
tab, where removing it first fills in the library photo with what the copy has that it lacks.

### In the viewer

When you open one of your own staged pictures that has exact copies in the [viewer](viewer.md),
its details panel has a **Duplicates** section with the number of other files: a small grid of
them, like **Similar**. Point at one for its name, where it is ("In the album Summer 2024", or
"Staged in phone/2024-06" for a folder of your staging area) and its full path; a library one has
a library icon in its corner. Click one for the same dialog as the badge opens. If you remove the
picture you are viewing, the viewer closes.

### Bursts become stacks

A burst is not a duplicate, so it has no copies to remove. In a suggested group, consecutive photos that look alike
and were taken within seconds of each other are folded behind one tile, which shows a stack icon
and the number of shots. Each album makes its own stacks the same way once the pictures are filed.
The files never move. You can choose the front photo or keep one out of a stack: see
[Albums](albums.md).

How alike and how close in time the shots must be are two settings an administrator can change,
**Stack similarity** ([`CFG_ALBUM_STACK_THRESHOLD`](../reference/settings.md#cfg_album_stack_threshold),
0.75 by default) and **Stack time gap (seconds)**
([`CFG_ALBUM_STACK_MAX_GAP_SECONDS`](../reference/settings.md#cfg_album_stack_max_gap_seconds), 10).

## The Duplicates tab

Open **Staging**, choose a category, and select **Duplicates**, after **Sort**. The number on the tab
is how many exact copies the category holds.

The copies of a photo are the same file, so it makes no difference which of them you keep, and
removing the others loses nothing. What does make a difference is the folder: a photo kept in
`Christmas at Nan's` tells Sort which album it belongs to, and one kept in `Photos from 2019` does not.
The tab therefore has a row for each folder, or set of folders, and one decision covers all the
photos in it, whether they are three or three thousand.

The line at the top says how many copies are left and how much space they take up. Below it are two
lists:

| List                       | What it holds                                                 | What you decide                                     |
| -------------------------- | ------------------------------------------------------------- | --------------------------------------------------- |
| **Already in the library** | Staged files with the same bytes as a photo in the library    | Nothing: the library's photo is always the one kept |
| **Twice in this import**   | Files with the same bytes as another one in your staging area | Which folder to keep each photo in                  |

"This import" means your staging area: a file in another of your categories counts too. A
category's tab lists the files that lie in that category, videos and recordings as well as photos.
Both lists come from what EiN found while the files arrived, so the tab opens at once however large
the category is. In a phone's category EiN removes the copies by itself, so they are listed only for a
short while; see [When a phone sends everything again](../guide/phone.md#when-a-phone-sends-everything-again).

### Photos the library already has

A row is one folder of the category. It says how much of the folder the library has, and in which
albums, for example "60 of its 72 files are in the library: Falmouth 2007 (44), Boston 2011 (16)". Click
an album's name to open it. Click the folder's name to see all it holds, copies too, in the **Nodes**
view of the **Files** tab.

- **Remove 60** moves the copies in that folder to your trash. The 12 files the library lacks stay, for
  you to sort.
- **Remove all**, above the list, does so for every row.

### Photos twice in the import

A row is the photos that lie in the same folders, for example "33 photos in two folders, under the
same names". A Google Photos export looks like this: each photo is in the folder of its year, and
again in the folder of its album.

1. Choose the folder to keep the photos in. Beside each folder is what happens there: **Kept here**, or
   for example **33 to the trash**. "Kept here, so Sort can suggest the album" marks a folder that has a
   name of its own, as an album's folder has.
2. Click the button. It says how many files go, and from where: **Remove 33 from Photos from 2019**.

A folder is already chosen in each row. EiN prefers one with a name of its own to one named by a
camera, a phone or a year, then the one whose file names have no copy mark such as `(1)`, then the
one whose files arrived first. **Remove all**, above the list, takes every row with the folder chosen
in it, so look through the rows first and change those you want otherwise.

Three details:

- When the photos have different names in the folders, each folder says what they are called there, for
  example "named like IMG_0674.JPG".
- Photos that lie twice in one and the same folder leave no folder to choose. The file without a mark
  such as `(1)` in its name is kept, and the button says **Remove the 4 marked copies**. Without such a
  mark, the one that arrived first is kept.
- Nothing is removed here from a folder of another category. When the photos lie in one too, it is the
  one chosen to begin with; choose another folder, and its files stay all the same: "Stays, in another
  category".

Keeping another file than the one that arrived first costs nothing but some work in the background:
EiN then reads that file as it does a new one.

### Leave single photos out

Click the chevron at the end of a row, or the row's pictures, to show all its photos. Click a photo to
leave it out: it is marked **Left out**, and the button counts one less. Click it again to take it in.

### While it runs, and after

What you decide is carried out at once, and you can go on with the next row meanwhile. The row
becomes a line where it stood, so nothing else on the page moves: "33 copies removed, kept in
Christmas at Nan's", with **Undo**. A long removal says how far it has come and has **Stop**, which ends
it after the photos it is removing just then.

You can leave the tab, or the category, while a removal runs. A message at the foot of the screen then
shows how far it is, for example "Removing copies: 36 of 108", with **Stop**. Keep EiN open until it
ends: closing it stops the removal, and the browser asks first.

Each photo is checked again right before its copies are removed. One that has changed is left as it
is, and the line says so.

## The Look-alikes tab

The **Look-alikes** tab, beside **Duplicates**, holds the pictures that are the same as another in other
bytes. Leaving them alone does no harm. The number on the tab is how many of the category's files look
like another one, in the library or in your staging area.

Most of them need no thought: a photo as a messenger sent it on, a quarter of the size of the original. A
few do. The tab keeps the two apart.

### Lesser versions

A lesser version is alike in every way but size: it has fewer pixels than the one kept, or as
many in a file that was compressed harder. They stand in groups, by what they are and where they
lie, for example "10 smaller versions of library photos" in `WhatsApp Images`. The line under it says how
they compare with those that are kept: "At most 36% of the pixels, and no date. Keeps the library's."

**Remove 10** moves the lesser versions to your trash. To see first that they really are the same
pictures:

1. Click the chevron at the end of the group. Every photo is shown by the version that is kept. Point
   at one to see the version that goes, in the same place.
2. Press and hold **Hold to flip all**. All the pictures switch to their other version at once. The same
   picture stands still, and one that is another shot jumps.
3. Click **Keep both** on a picture that is not the same after all. It leaves the group.

Click a picture, or **Look through**, to see them large, one at a time (see
[Look through them one at a time](#look-through-them-one-at-a-time)).

A file counts as a lesser version only when it cannot as well come from another of your photos, and
does not know better when it was taken. All others are for you to judge.

### For you to judge

Each photo here has a card with its versions beside each other. The heading says why it is for you:

| The card says                                                                                     | What it means                                                                                  |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Better than the one in the library**, "The library's has 25% of its pixels."                    | The library has a small copy, and you have found a larger one                                  |
| **A smaller version of one of two photos**, "It could come from either of the two, so both stay." | Two shots of one moment, and a small copy that is as much like one as the other                |
| **Two versions of one photo**, "Only the smaller one knows when it was taken."                    | The larger one has no date, or only one read from its name, and gets none from the smaller one |
| **Two versions of one photo**, "97% alike."                                                       | Neither is plainly the lesser one, as when they have the same size in two formats              |

Under the pictures is only what differs between the versions: where they are, their name, pixels, file size,
length, format, when they were taken and the camera. The better value is green. What is the same in
all of them is in one line below.

The first button is what EiN suggests:

| Button                                                            | What it does                                                                                                                     |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Use this one in Family 2021**                                   | Puts your file in the album in the place of the library's ([below](#use-yours-in-the-album-instead))                             |
| **Remove the smaller one**, **Remove the other one** and the like | Moves the versions marked **Goes** to your trash. The one kept is first [filled in](#what-the-kept-one-gains) with what it lacks |
| **Keep both**, **Keep all three**                                 | Every version stays, and EiN remembers that they are not the same picture ([below](#keep-both))                                  |
| **Remove this one**                                               | On a card where yours is the better one: moves yours to the trash all the same                                                   |

To keep another of your staged files than the one EiN chose, click **Keep this one** under it. The marks
and the buttons follow. Beside a library photo there is no such choice, since nothing you remove here
is the library's.

### Look through them one at a time

**Look through**, on a group or above the cards, shows one photo at a time as large as the screen
allows, with its versions in the same place. Click the picture to switch to the other version. What
differs between them is what changes. Zoom in with the wheel, two fingers or the magnifier: the
versions are zoomed together, so you can compare one detail. Videos and recordings play, and go on
from the same moment when you switch.

Beside the picture is the same comparison as on the card, and the same buttons. An answer is carried
out at once and the next photo comes by itself, until the last one is done. **Skip** leaves a photo for
another time. The arrows at the top lead back to one you have answered, which has **Undo**.

### Use yours in the album instead

Sometimes the library has the small copy, sent by someone, and the original turns up in an old phone.
**Use this one in Family 2021** puts your file in its place:

- Your file moves into the album's folder, under its own name, and is shared as the old one was.
- Everything that led to the old photo leads to yours: the albums that show it and their covers, its
  stack, everyone's favourites, the portraits cut from it and the share links that open it.
- Yours gets what was said of the old one that it lacks, such as its description, people and comments.
- The old photo goes to your trash, together with the other staged versions that look like yours.

**Undo** puts all of it back as it was.

EiN offers this when you may change both the album and the photo. Otherwise the card says "You cannot
put this one in its place in Family 2021." It also declines, changing nothing, when it could not
carry everything over, and the message says why:

- someone has written or corrected the text in the picture, what is said in it, who says it, or its
  chapters;
- a share link that somebody else made opens the old photo in their name, and only they can have it open
  yours;
- the old photo has a place in a second folder too;
- the album is on a storage of its own, apart from your staging area.

Then choose **Keep both**, file yours into the album like any other, and remove the old one there.

### Keep both

Look-alikes can be wrong: when a messenger has removed the time from two photos of the same view,
nothing but their likeness is left to go by. **Keep both**, or **Keep all three** and so on, leaves every file
where it is. EiN remembers it on each staged file and never pairs any two of those files again.

This is not listed on the **Done** tab, as nothing was removed. **Undo** on its line, or <kbd>Z</kbd>, takes it
back while you are there. Later it takes the terminal: `staging separate --mutual --off` and the files.

## Which copy is kept

A library photo is always kept: removing something in staging never removes or changes a library
photo, except to fill it in. Only [using yours instead](#use-yours-in-the-album-instead) replaces one.

Of exact copies within your import, the one in the folder you choose is kept. Of look-alikes, EiN keeps
the better picture, by the first of these rules that tells two apart:

1. More pixels.
2. A better format: HEIC, then TIFF or PNG, then JPEG, then WebP, then GIF.
3. A surer time: typed in by hand, then GPS, then the camera's clock, then a sidecar, then the file
   name.
4. The larger file.
5. A name that is not a copy's, such as one without `(2)`, a trailing `-1` or `copy`.
6. The one that arrived first.

## What the kept one gains

Removing copies or look-alikes merges them into the kept file before they go. The kept file is
**filled in, never overwritten**. From the ones that go it takes, when it has none of its own:

- a description, a place, who took it, a sidecar, and the files kept under it, such as its RAW;
- a time typed in by hand, unless its own says the same more exactly: a camera's 14 June 2019 at 10:12 does
  not give way to a typed June 2019;
- the camera, and the language of the text in it, when someone has said what they are;
- the labels and your star that it lacks, and the people, comments and albums of those that go.

On the **Look-alikes** tab, the line of a group and the card of a photo say what the kept one gets, for example
"The one kept gets its description."

Comments keep their author and time, and from then on whoever may see the kept file may read them,
whatever the copy's access was. One [pinned to an access of its own](../admin/permissions.md#give-one-photo-its-own-access)
is not opened to more people.

The copies then leave your suggested groups. When the kept file is staged in the same category,
it takes a copy's place in its group. The copies go to your trash together, as one entry.

## With the keyboard

On a computer, both tabs can be worked through from the keyboard. <kbd>?</kbd> lists the keys.

| Key                          | On **Duplicates**                                                | On **Look-alikes**                                              |
| ---------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| <kbd>J</kbd> / <kbd>K</kbd>  | Next / previous row                                              | Next / previous group or card                                   |
| <kbd>Enter</kbd>             | Remove the row's copies                                          | Remove the group, or do what the card's first button says       |
| <kbd>1</kbd> to <kbd>5</kbd> | Keep the row's photos in its first folder, its second, and so on |                                                                 |
| <kbd>Space</kbd>             | Show the row's photos, or hide them                              | Show the group's photos, or hide them; look at the card's large |
| <kbd>L</kbd>                 |                                                                  | Look through the group, or the cards from this one on           |
| <kbd>X</kbd>                 |                                                                  | Keep every version of the card's photo                          |
| <kbd>Z</kbd>                 | Undo the last decision                                           | Undo the last decision                                          |

While you look through photos one at a time:

| Key                                            | What it does                     |
| ---------------------------------------------- | -------------------------------- |
| <kbd>Space</kbd> or <kbd>→</kbd>, <kbd>←</kbd> | Show the next / previous version |
| <kbd>Enter</kbd>                               | Do what the first button says    |
| <kbd>U</kbd>                                   | Use yours in the album           |
| <kbd>X</kbd>                                   | Keep every version               |
| <kbd>J</kbd> or <kbd>S</kbd> / <kbd>K</kbd>    | Next / previous photo            |
| <kbd>Z</kbd>                                   | Undo the last answer             |
| <kbd>Esc</kbd>                                 | Back to the list                 |

## Undo a removal

Nothing is deleted outright. Every removal can be taken back:

- with **Undo** on the line that stands where the row, group or card was;
- with **Undo** in the message that follows **Remove all**, for all of its rows, or a removal that ended while you were elsewhere;
- with <kbd>Z</kbd> on the two tabs;
- from the **Done** tab, where each removal is an entry, for example "60 copies removed from Camera", "33 copies
  removed, kept in Christmas at Nan's" or "10 look-alikes of 10 photos removed". A removal of more than 250 photos
  is several. See [Sorting in staging](staging.md#done-what-you-decided-and-undo).

Undo brings the files back where they were, with their places in their groups, and they are
listed as copies again. What the kept file gained stays, since it overwrote nothing. When yours was used in an album
instead, Undo puts the library photo back in every place it had, and yours back in staging.

Each removal is also an entry on your Trash page, named for example "Duplicates from Phone: 3
copies" or "Look-alikes from Phone: 1 look-alike". Undo is the better way back, because it also puts the copies back into their groups.
The Trash page is described on [Your profile, favourites and trash](../guide/profile.md).

## When something looks wrong

| What you see                                                                       | What it means                                                                             | What to do                                                                                                                               |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| "1 photo was left as it is: it changed in the meantime"                            | It was moved, removed or changed after the page read it                                   | Look at what is left in the list, which has been read again                                                                              |
| "… was left as it is: the photo it is a copy of is gone or changed"                | The file it was a copy of is no longer there with the same bytes                          | Nothing to do. EiN checks every finding each hour, and the copy becomes a file like any other                                            |
| "3 files were copies of photos that have moved or gone."                           | The same, found before you removed anything                                               | Click **Look for their originals again** to have it checked now                                                                          |
| "… was left as it is: you may not change the photo kept, which would gain from it" | You may not change the library photo, and a copy holds something it would gain            | Ask someone who may change that photo, or, if what the copy holds does not matter, discard it in the **Nodes** view of the **Files** tab |
| "The one kept would get the others' description, and you may not change it."       | The same, for look-alikes                                                                 | **Keep both**, or ask someone who may change that photo                                                                                  |
| "You cannot put this one in its place in Family 2021."                             | You may not change that album or the photo in it, or the album is on a storage of its own | Ask someone who may change the album. If you may file into it, choose **Keep both** and file yours like any other                        |
| A group of lesser versions holds a picture that is another shot                    | The two are so alike that EiN took them for one                                           | Click **Keep both** on it before you remove the group, or **Undo** afterwards                                                            |
| A folder opened from a row looks empty in the **Media** view                       | It holds only copies, which that view leaves out                                          | Choose **Nodes** at the end of the tab row, which lists every file                                                                       |
| A copy you expected is not listed                                                  | It is in someone else's staging area, in an album you cannot open, or not prepared yet    | Look-alikes appear once the file is prepared; see [Getting your photos in](importing.md)                                                 |

## Copies already in the library

The **Duplicates** and **Look-alikes** tabs compare new files with the library. They do not look for copies among
photos that are already in the library, and EiN has no page that does this for family members.
An administrator can look for them with the **Duplicates** tool on the Nodes page, or with
[`duplicates`](commands.md#duplicates) and
[`merge-duplicates`](commands.md#merge-duplicates) in the shell.

The web uploader sends every file, even one the library already has, and EiN then sets the copy
aside without processing it. You do not need to check for copies before you upload.

## From the shell

Everything the two tabs do is a `staging` subcommand you can run yourself in
[EiN's terminal](../shell/terminal.md):

```bash
# in EiN's terminal
staging duplicates inbox --counts                     # copies and look-alikes in the inbox, by kind
staging duplicates inbox --by folder                  # the copies, by the folders they lie in
staging duplicates inbox --near                       # the look-alikes, each set with its key
staging dedupe inbox --apply --exact --where library --dry-run   # what removing every copy of a library photo would do
staging dedupe inbox <key>… --keep-in <folder>        # keep these photos in that folder
staging dedupe inbox <key>… --from <folder>           # remove only what lies in that folder
staging replace <library photo> <staged file> --dry-run          # put yours in the library photo's place
staging separate --mutual <file> <other>…             # these files are not the same picture
```

A set's key, such as `exact:01J8…`, begins its line in the list of `staging duplicates`.

`staging dedupe` and `staging replace` must be run by the owner of the staging area, since what goes
goes to their trash.
Every flag is in the [`staging` reference](commands.md#staging), and the
administrator's side of staging is on [Staging and importing for administrators](staging-admin.md).

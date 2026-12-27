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

| Kind       | What it is                                                                                                                                                          | When EiN finds it                                     | What happens                                                                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Exact copy | The same file, byte for byte: the same photo uploaded twice, or a second copy of an export                                                                          | As the file is read on arrival                        | One copy is kept. The others are not processed, and each one shows its original's picture                 |
| Look-alike | The same picture in other bytes: a smaller version a phone app or cloud service saved, a re-save in another format, a mild crop, a video or recording encoded again | Once the file is prepared and its fingerprint is made | Marked with how alike the files are, for example "97% alike". EiN suggests the better one, and you decide |
| Burst      | Several shots taken a moment apart                                                                                                                                  | When the pictures are grouped                         | Not a duplicate. The shots are folded into a stack, and nothing is removed                                |

EiN compares each new file with the library photos you can open and with the rest of your own
staging area, across all your categories. A copy in someone else's staging area, or in a library
album you cannot open, does not count.

EiN does not take two shots for one picture when their times tell them apart:

- Two photos whose camera clocks (or GPS times) are a second or more apart are two shots. A copy
  that EiN placed in another time zone than its original is not, since its camera's clock read
  the same.
- Two photos from one camera, of one size and taken in the same second, are two shots when the
  camera recorded different fractions of that second. When it recorded the same fraction, they
  are one picture: an edit keeps the time, so a black-and-white or mirrored copy is a look-alike
  of its photo, even though it looks less alike than a smaller version does. Without a fraction
  to tell, such photos are one picture only if they are as alike as a re-saved copy.

A crop that cuts away most of the picture is not found, and a picture turned on its side often is
not. A picture that looks like thirty or more other files, such as a dark frame or a test chart,
counts as alike to none of them.

## An exact copy shows its original

When a file arrives that is an exact copy of one you can open, in the library or earlier in your
staging area, EiN does not process it. It makes no previews, finds no faces and adds nothing to
search. Taking in a second copy of a large export therefore costs a moment per file, not minutes.

While it stays a copy:

- the **Duplicates** tab shows it with its original's picture and size, since the bytes are the same;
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
[tab of their own](#the-duplicates-and-look-alikes-tabs), and the viewer's **Similar** section shows
the pictures that look like one.

### In Sort and on the Files tab

In the **Sort** stream and in the **Media** view of a category's **Files** tab, a picture that has
exact copies carries a badge with a copy icon and how many identical files there are, itself
included: **⧉ 2** for a photo and one copy. A library icon beside the number says that one of them
is already in the library. The copies themselves join no group, so in Sort the badge is how you
see them. Click the badge to [compare](#compare-side-by-side) the files.

When you file a group into an album, its pictures go and their copies stay in staging. Each copy
is then a copy of a library photo, listed under **Copies of library photos** on the **Duplicates**
tab, where removing it first fills in the library photo with what the copy has that it lacks.

### In the viewer

When you open one of your own staged pictures that has exact copies in the [viewer](viewer.md),
its details panel has a **Duplicates** section with the number of other files: a small grid of
them, like **Similar**. Point at one for its name, where it is ("In the album Summer 2024", or
"Staged in phone/2024-06" for a folder of your staging area) and its full path; a library one has
a library icon in its corner. Click one to compare the files side by side with that one in focus,
and remove one of them there. If you remove the picture you are viewing, the viewer closes.

### Bursts become stacks

A burst is not a duplicate, so it has no set to remove. In a suggested group, consecutive photos that look alike
and were taken within seconds of each other are folded behind one tile, which shows a stack icon
and the number of shots. Each album makes its own stacks the same way once the pictures are filed.
The files never move. You can choose the front photo or keep one out of a stack: see
[Albums](albums.md).

How alike and how close in time the shots must be are two settings an administrator can change,
**Stack similarity** ([`CFG_ALBUM_STACK_THRESHOLD`](../reference/settings.md#cfg_album_stack_threshold),
0.75 by default) and **Stack time gap (seconds)**
([`CFG_ALBUM_STACK_MAX_GAP_SECONDS`](../reference/settings.md#cfg_album_stack_max_gap_seconds), 10).

## The Duplicates and Look-alikes tabs

Open **Staging** and choose a category. Exact copies and look-alikes each have a tab, after
**Sort**, and the number on each counts its own kind:

- **Duplicates** holds exact copies only. Removing one loses nothing, since the same bytes stay.
- **Look-alikes** holds pictures that are the same as another in other bytes. They are yours to
  judge, and leaving them alone does no harm.

Both tabs read what EiN already found while the files arrived, so they open at once however large
the category is. At the top of each, a switch shows two lists, each with its count:

| Tab             | List                          | What it holds                                                                | When it is empty                                             |
| --------------- | ----------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **Duplicates**  | **Copies of library photos**  | Staged photos with the same bytes as a photo in the library                  | "No photo of this category is a copy of one in the library." |
|                 | **Copies within this import** | Staged photos with the same bytes as another staged one, which arrived first | "No photo of this category is a copy of another one here."   |
| **Look-alikes** | **Like library photos**       | Staged photos that are the same picture as a library photo, in other bytes   | "No photo of this category looks like one in the library."   |
|                 | **Alike within this import**  | Staged photos that are the same picture as each other                        | "No two photos of this category look like one picture."      |

"This import" means your staging area: an original in another of your categories counts too. A
category's tabs list the files that lie in that category. Each tab opens on the first list that
has something in it. The lists hold videos and recordings as well as photos.

### Reading a set

Each tab shows one card per **set**: the file kept and the files it would replace. The card
heading says what the set is, for example "2 copies of a library photo", "1 copy of a photo in
this import", "1 photo like a library photo" or "2 photos alike in this import". Beside it, a set
of look-alikes shows how alike they are ("97% alike"), and every set shows how much space removing
the copies frees.

Each file is a tile with a label in its corner:

| Label              | Means                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------- |
| **Keep · library** | The kept file is a library photo                                                                  |
| **Keep**           | The kept file is one of your staged photos                                                        |
| **Drop**           | This file goes to your trash when you remove the set                                              |
| **Elsewhere**      | A file of the set that this removal leaves alone, for example a copy in another category (dimmed) |

Under each tile are its name, where it is ("In the album Summer 2024", or "Staged in
phone/2024-06"; point at it for the full path), its picture size, file size and the time it was
taken. A copy that holds
something the kept file lacks says so, for example "gives description, labels".

Under the tiles, one line names the kept file, why it is kept and what it gains, for example
"Keeps IMG_0001.jpg because it is already in the library · the kept one gains: description, star". Yellow lines warn of anything to look
out for. They are listed under [When something looks wrong](#when-something-looks-wrong).

### Which copy is kept

A library photo is always kept: nothing in staging removes or changes a library photo, except to
fill it in. Between your staged files, EiN keeps these:

- In a set of exact copies, the file that arrived first ("because it arrived in staging first").
- In a set of look-alikes, the better picture, by the first of these rules that tells two apart:

| Rule                                                                                                  | The line says it is kept because…               |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| More pixels                                                                                           | "it has more pixels (4032×3024 over 1600×1200)" |
| A better format: RAW, then HEIC, then TIFF or PNG, then JPEG, then WebP, then GIF                     | "its file format is better"                     |
| A surer time: typed in by hand, then GPS, then the camera's clock, then a sidecar, then the file name | "its date comes from a surer source"            |
| The larger file                                                                                       | "it is the larger file"                         |
| A name that is not a copy's, such as one without `(2)`, a trailing `-1` or `copy`                     | "its name has no copy mark such as “(1)”"       |
| Otherwise, the one that arrived first                                                                 | "it arrived in staging first"                   |

When you pick another one yourself, the line says "because you chose it".

### What the kept one gains

Removing a set merges the copies into the kept file before they go. The kept file is **filled in,
never overwritten**. From the copies it takes a description, a time typed in by hand, a place or a
sidecar when it has none, the labels and your star when it lacks them, and the copies' people,
comments and albums. The line "the kept one gains: …" lists what it will get.

Comments keep their author and time, and from then on whoever may see the kept file may read them,
whatever the copy's access was. One [pinned to an access of its own](../admin/permissions.md#give-one-photo-its-own-access)
is not opened to more people.

The copies then leave your suggested groups. When the kept file is staged in the same category,
it takes a copy's place in its group. The copies go to your trash together, as one entry.

## Remove the copies of one set

1. Open **Staging**, choose the category, and select the **Duplicates** or the **Look-alikes** tab.
2. Choose a list at the top.
3. Look at a set. If you are not sure which file is better, click **Compare**.
4. Click **Remove 1 copy** (on **Duplicates**) or **Remove 1 photo** (on **Look-alikes**). The button
   gives the number of files that go.

The set leaves the list at once, and a message says how many files were removed, for example
"2 removed", with **Undo**. While removals are still running, "◌ 2 applying" shows at the top.

To keep a different staged file, click **Keep this one** under its tile. It is offered in sets
within this import and in sets of look-alikes. EiN keeps that file and removes the other staged
files of the set. A library photo stays whichever file you pick.

On a computer you can work through the list with the keyboard:

| Key                         | What it does                        |
| --------------------------- | ----------------------------------- |
| <kbd>J</kbd> / <kbd>K</kbd> | Mark the next or previous set       |
| <kbd>Enter</kbd>            | Remove what the marked set drops    |
| <kbd>C</kbd>                | Compare the marked set              |
| <kbd>Z</kbd>                | Undo the last removal of this visit |

Clicking a set marks it too. All keys are on [Keyboard shortcuts](../reference/shortcuts.md).

## Compare side by side

**Compare** opens a set's files large, side by side. You can open it from the
**Duplicates** and **Look-alikes** tabs, and for exact copies from a badge in **Sort** or on the
**Files** tab and from the viewer. The dialog is titled
**Copies** or **Look-alikes**. Under the title, the set's likeness, the kept file and why it is
kept appear, for example "97% alike · Keeps IMG_0001.jpg because it has more pixels (4032×3024
over 1600×1200)".

Each file is labelled **Keep · library**, **Keep**, **Drop**, **Library** (a library photo that
stays) or **Stays**. Under each are its name, where it is (its album, or its folder in staging), its
full path, its picture size, file size, the time it was taken, the camera,
and how alike it is. When a file has exact copies of its own, "and 2 byte copies" says so: they
go with it when it is removed. Under the files, "Click the one to keep." Click a file you staged to
keep it instead of the one EiN chose; a library photo cannot be chosen.

| Key                         | What it does                                       |
| --------------------------- | -------------------------------------------------- |
| <kbd>←</kbd> / <kbd>→</kbd> | Move between the files                             |
| <kbd>K</kbd>                | Keep the file in focus instead (staged files only) |
| <kbd>Enter</kbd>            | Remove the others                                  |
| <kbd>X</kbd>                | Not the same picture (look-alikes only)            |
| <kbd>Esc</kbd>              | Close without changing anything                    |

The buttons at the bottom do the same: **Not the same picture** (for look-alikes), **Cancel** and
**Remove the others**. On a phone, tap a file to keep it and use the buttons.

## Say that two look-alikes are not the same picture

Look-alikes can be wrong: two photos of the same view, or two shots of one moment that the camera
did not time apart. Click **Not the same picture** on the set or in **Compare**. The set leaves
the list, and the message "Kept apart: not the same picture" has **Undo**. EiN remembers the
choice on each staged file and never pairs those files again.

This choice is not listed on the **Done** tab, so the message's **Undo** is the only way back in
the Web UI. Exact copies cannot be kept apart, since their bytes are the same.

## Remove a whole list at once

Three of the four lists have a button at the top that resolves every set needing no look:

| List                          | Button                           | What it removes                                                                                                              |
| ----------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Copies of library photos**  | **Remove all N copies…**         | Every copy                                                                                                                   |
| **Copies within this import** | **Remove all N copies…**         | Every copy but the one kept                                                                                                  |
| **Like library photos**       | **Remove all smaller versions…** | Only staged photos that are smaller versions of a library photo, at least 95% alike, and that cannot be two shots of a burst |

**Alike within this import** has no such button: those sets are for you to look at one by one.

1. Choose the list and click its **Remove all** button.
2. Read the dialog, for example **Remove all copies of library photos?** It explains that each
   copy goes to your trash once the kept file is filled in. It also says that a set whose kept
   file is gone, or that you cannot fill in, is left as it is.
3. Click **Remove 120 copies** (or **Remove them** for smaller versions), or **Cancel**.

A bar shows the progress, for example "Removing copies of library photos: 40 so far, 80
left". **Stop** ends the run once the batch being removed is done; the button reads
**Stopping…** until then. Both stay in view on every tab of the category, so you can go on to
another tab while it runs. On another page of EiN, a message at the foot of the screen shows the
progress and has **Stop**, and the bar is back when you return to the category. Keep EiN open until
the run ends: closing it stops the run, and the browser asks first. When the run ends, one message says how many files were removed and
has **Undo** for the whole run. Each set is checked again right before it is removed, so a set that
changed meanwhile is left alone.

## Undo a removal

Nothing is deleted outright. Every removal can be taken back:

- with **Undo** in the message that follows it;
- with <kbd>Z</kbd> on the **Duplicates** and **Look-alikes** tabs or in **Sort**, for removals made during this visit to the category;
- from the **Done** tab, where each removal is one entry, for example "3 copies of 2 photos
  removed" or "1 look-alike of 1 photo removed", with **Undo**. See [Sorting in staging](staging.md).

Undo brings the copies back where they were, with their places in their groups, and they are
listed as copies again. What the kept file gained stays, since it overwrote nothing.

Each removal is also one entry on your Trash page, named for example "Duplicates from Phone: 3
copies" or "Look-alikes from Phone: 1 look-alike". Undo is the better way back, because it also puts the copies back into their groups.
The Trash page is described on [Your profile, favourites and trash](../guide/profile.md).

## When something looks wrong

| What you see                                                        | What it means                                                                                                                                                                                   | What to do                                                                                                                                                                     |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "perhaps two shots of a burst: same size, same camera, same second" | The files may be two shots rather than one picture twice                                                                                                                                        | **Compare** them. If they differ, click **Not the same picture**                                                                                                               |
| "a staged one has more pixels than the library’s"                   | Your new file is larger than the library photo, but the library photo is still the one kept                                                                                                     | To keep both, click **Not the same picture** and file your photo like any other. You can then remove the smaller one from its album yourself, as [Albums](albums.md) describes |
| "files in other folders stay"                                       | A copy lies in another category                                                                                                                                                                 | Remove it from that category's own tab                                                                                                                                         |
| "its original is gone or changed: nothing is dropped"               | The kept file is no longer there with the same bytes. **Remove** is greyed out                                                                                                                  | Nothing to do. EiN checks every finding each hour, and the set changes or goes away                                                                                            |
| "you cannot write the kept one, which would gain from the others"   | You may not change the library photo, and a copy holds something it would gain. **Remove** is greyed out                                                                                        | Ask someone who may change that photo, or, if what the copy holds does not matter, discard it on the **Files** tab (its **Nodes** view lists copies too)                       |
| "it changed: look again"                                            | The set changed after the page read it                                                                                                                                                          | Open the tab again                                                                                                                                                             |
| "look-alikes are for you to look at: Remove all leaves them"        | **Remove all** skips this set                                                                                                                                                                   | Look at it and use **Remove**, **Keep this one** or **Not the same picture**                                                                                                   |
| The message "Left as it is: …" after **Remove**                     | The set changed before the removal ran, so nothing was removed. This also happens after **Keep this one** on the only staged photo beside a library photo, since nothing else is left to remove | Look at the set again. To keep both pictures, use **Not the same picture**                                                                                                     |
| A copy you expected is not listed                                   | It is in someone else's staging area, in an album you cannot open, or not prepared yet                                                                                                          | Look-alikes appear once the file is prepared; see [Getting your photos in](importing.md)                                                                                       |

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
staging duplicates inbox --counts                    # copies and look-alikes in the inbox, by kind
staging duplicates inbox --exact --where library     # the sets of copies of library photos
staging dedupe inbox --apply --exact --where library --dry-run   # what Remove all would do
staging separate <file> <other>                      # these files are not the same picture
```

`staging dedupe` must be run by the owner of the staging area, since the copies go to their trash.
Every flag is in the [`staging` reference](commands.md#staging), and the
administrator's side of staging is on [Staging and importing for administrators](staging-admin.md).

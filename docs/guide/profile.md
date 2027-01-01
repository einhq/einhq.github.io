# Your profile, favourites and trash

This page covers the pages that belong to your account alone: your profile, where you change your
name, your preferences and your password; your favourites, which the
[Archive](../archive/index.md) gathers on a page of their own; and your trash, where what you
delete waits before it is removed for good. It is for everyone who has an account on EiN.

All three open from the account menu, **Favourites** once the Archive is installed. Choose your
picture at the right end of the top bar:

![The account menu open under the picture in the top bar: Favourites, Profile and Trash, then Arrange navigation, Shortcuts with the ? key and About EiN, then Logout](../../assets/shots/account-menu.webp "Favourites, Profile and Trash are the pages of your own account.")

They need you to be signed in. A visitor who opens one of them is asked to sign in first, and lands
on the page afterwards. [Finding your way around](interface.md) describes the rest of the account
menu.

## Open your profile

Choose your picture, then **Profile**. The page's header shows your display name, your username
after an `@`, and the description you gave yourself. With the Archive, its picture is the cover
photo of the person your account is linked to; without one it shows the first letter of your name.

The profile has three tabs: **Account**, **Preferences** and **Security**. The tab you are on is in
the page's address, so `/profile?tab=preferences` opens your preferences and
`/profile?tab=security` the password form directly.

## Change your name and description

1. Choose your picture, then **Profile**. It opens on the **Account** tab.
2. In **Display name**, "Your name as it appears to others", type your name the way you want
   others to see it, for example `Helen Okafor`.
3. In **Description**, "A line about you, shown under your name", type a line about yourself, such
   as `Peggy's daughter, in Wellington`, or leave it empty.
4. Choose **Save changes**. **Saved** appears beside the button.

**Save changes** stays greyed out while **Display name** is empty: every account has a name.
Your picture's tooltip and the profile's header show the new name at once.

Three things about your account are not on this tab:

- **Your username**, the name after the `@`. Nobody can change it once the account exists, an
  administrator included.
- **Your e-mail address.** Only an administrator sets it, in your account under **Settings →
  Users**; see [Accounts and groups](../admin/accounts.md). When your account has one, you can type
  it instead of your username when you sign in. The profile does not show it; `user-info` in the
  terminal does, under [From the terminal](#from-the-terminal).
- **Your picture**, which with the Archive comes from the person your account is linked to, below.

> [!NOTE]
> Your display name, description and e-mail address are not private. Anyone who is signed in can
> read them, for example with `user-info` in the terminal.

### Your picture and the person you are

EiN has no way to upload a picture for an account. Without the Archive, or without a link to a person, your
picture is the initials of your name in a colour of your account's own, drawn by EiN itself. With the
Archive, an administrator can link your account to the person in the archive that you are, whose cover
photo then is your picture: [Your picture and the person you are](../archive/people.md#your-picture-and-the-person-you-are).

## Set your preferences

Choose your picture, then **Profile**, then the **Preferences** tab. It says: "These apply to you
alone. They are stored in your home directory and follow you to the terminal as well." Your
preferences belong to your account, so they follow you to every browser and device you sign in on.

![The Preferences tab of the profile: the text saying they apply to you alone, the Find a setting box, the Overrides only button, the categories Access, Appearance, Language, Maps, Playback and Shell, and under Access the setting Who has access to what you create, set to default with the Default badge](../../assets/shots/preferences.webp "Preferences are grouped in categories; the badge under each says whether the value is the default or your own.")

The tab is laid out like the administrator's settings page:

- **Find a setting** searches names, descriptions, modules and keys, across every category.
- **Categories**, at the left, shows one category at a time. On a phone a **Category** list above
  the settings does the same.
- **Overrides only** shows only the settings you have changed; the button gives their number in
  brackets once there are some.
- A badge under each setting says where its value comes from: **Default** when nobody has changed
  it, **Your setting** when you have, and **From deployment** when the administrator gave everyone a
  starting value when setting up EiN. Your own value wins over the other two. A setting a module
  adds also carries the module's name, such as `archive`.

To change a setting:

1. Change the value in its control: pick from the list, type a number, or flip the switch between
   **On** and **Off**.
2. **Cancel** and **Save change** appear under the control. Choose **Save change**; **Cancel** puts
   the value back as it was.
3. The badge turns to **Your setting**.

To undo your choice later, choose **Restore inherited value** under a setting marked **Your
setting**. It removes your own value, and the setting falls back to the deployment's value or to
the default. If a save fails, the reason shows in a red box under the setting.

### The settings

| Category   | Setting                               | Default   | What it changes                                                                                                                                                                                                                                                                 |
| ---------- | ------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Appearance | **Header entrance**                   | `drawn`   | How the tiles of the coloured band at the top of a page arrive when the page opens; the choices are below. A device set to reduce motion never animates it.                                                                                                                     |
| Appearance | **Header entrance time**              | `450`     | How many milliseconds that entrance takes, from the first tile starting to the last one in place. `0` shows the header as it is, without an entrance.                                                                                                                           |
| Appearance | **Header over a cover**               | `split`   | How the tiles meet a page's cover photo, such as an album's or a person's: `split` gives the left of the header to the tiles, which dissolve into the photo along a slanted edge, the photo starting where they begin to fade; `lines` lays only their outlines over the photo. |
| Language   | **Date and time format**              | empty     | How dates and times are written for you; see below. Empty follows the administrator's **Date and time format**.                                                                                                                                                                 |
| Maps       | **Where maps open**                   | empty     | Where a map opens for you when it has nothing of its own to show, such as the Map page; see below. Empty follows the administrator's **Where maps open**.                                                                                                                       |
| Maps       | **Map style**                         | empty     | The style every map shows you when it names none of its own; the Map page sets it. Empty is the first style, **Map**.                                                                                                                                                           |
| Maps       | **Map layers**                        | empty     | What the Map page draws for you; the Map page sets it. Empty is the layers that start on.                                                                                                                                                                                       |
| Playback   | **Seconds per slide**                 | `3`       | How long each photo is shown in a slideshow.                                                                                                                                                                                                                                    |
| Playback   | **Ken Burns effect**                  | **On**    | Slowly pan and zoom each photo during a slideshow.                                                                                                                                                                                                                              |
| Access     | **Who has access to what you create** | `default` | Where an album you create starts out; see below.                                                                                                                                                                                                                                |
| Shell      | **Shell history length**              | `1000`    | How many commands the terminal remembers between sessions, in `~/.bash_history`.                                                                                                                                                                                                |
| Todo       | **Todo widget**                       | **Off**   | A button floating over every page, which you can drag anywhere, counting and listing the todos about what is on screen; see [The todo widget](../todo/index.md#the-todo-widget).                                                                                                |

EiN itself gives the settings under Access, Appearance, Language, Maps and Shell. The two under Playback come with
the archive module, and only an EiN with the archive has them; the one under Todo comes with the
todo module. [Viewing photos, videos and recordings](../archive/viewer.md) shows a slideshow, and [the settings reference](../reference/settings.md)
lists each with its key, such as
[`CFG_USER_SLIDESHOW_SECONDS`](../reference/settings.md#cfg_user_slideshow_seconds).

The choices for **Header entrance**:

| Choice    | The tiles are                                |
| --------- | -------------------------------------------- |
| `drawn`   | drawn as if by pen, and filled from the left |
| `falling` | falling into place                           |
| `sliding` | sliding in from the right                    |
| `sweep`   | swept in from left to right                  |
| `growing` | growing from the bottom edge                 |
| `ripple`  | rippling out from the title                  |
| `puzzle`  | snapping in like puzzle pieces               |
| `wave`    | crossed by a wave of light                   |

### Date and time format

Every date and time in the Web UI is written as this preference says, whatever language your
browser is set to. Its value is a locale: a language and a country, such as `sv-SE`, and the
country decides the order of the date and whether the clock has 24 hours. On **Preferences** you
pick it by name, such as **British English**, with how it writes today's date beside each, and the
**×** in the field empties it again. A locale the list does not offer is set with `config set`.

| Value   | A time is written     | A date is written |
| ------- | --------------------- | ----------------- |
| `sv-SE` | 2026-11-09 13:26:05   | 9 nov. 2026       |
| `en-SE` | 2026-11-09, 13:26:05  | 9 Nov 2026        |
| `en-GB` | 09/11/2026, 13:26:05  | 9 Nov 2026        |
| `en-US` | 11/9/2026, 1:26:05 PM | Nov 9, 2026       |

Left empty, it follows **Date and time format** under **Settings → System**, which an administrator
sets for everyone and which is `sv-SE` unless changed: Swedish month and weekday names, a 24-hour
clock and the date year first. `en-SE` keeps the Swedish order and clock with English names. A value that is not a locale is refused, for
example `config set: CFG_USER_TIME_LOCALE: expected a locale such as en-SE or sv-SE, got 'english'`.
Its key is `CFG_USER_TIME_LOCALE`, so a line in your `~/.config` sets it too, as below:

```bash
export CFG_USER_TIME_LOCALE='en-GB'
```

### Where maps open

A map that has nothing of its own to show opens here: the Map page opened from the sidebar, and the
map you pick a new location's place on. A map of a location, an album or a track opens on what it
shows, whatever this says. On **Preferences** it is a small map: drag it and zoom it with its **+**
and **−** buttons until the red mark is on the place and as much is in view as you want, or click
the place, then **Save change**. The field above it holds the same as text, a latitude, a longitude
and a zoom from 2 (the whole world) to 18 (a house), which you can type in instead, and its **×**
empties it again.

Left empty, it follows **Where maps open** under **Settings → System → Maps**, which an
administrator sets for everyone and which is London, `51.5074, -0.1278, 11`, unless changed. A value
that is not a position is refused, for example
`config set: CFG_USER_MAP_CENTER: expected a latitude, a longitude and a zoom such as 51.5074, -0.1278, 11, got 'London'`.
Its key is `CFG_USER_MAP_CENTER`, so a line in your `~/.config` sets it too:

```bash
export CFG_USER_MAP_CENTER='59.3293, 18.0686, 11'
```

### Map style and map layers

The [Map page](../archive/places.md#choose-the-style-and-the-layers) keeps what you choose under its
**Map style and layers** button here, so it opens the same way next time, on any browser you sign
in on. **Map style** holds the style's id, such as `ui.satellite`, and every map that names no style
of its own opens in it: the viewer's, an album's, a dashboard's Map card that leaves its style to
the viewer. **Map layers** holds the layers' ids separated by commas, such as
`archive.media,archive.tracks`, or `none`; only the Map page reads it. Empty, the Map page draws the
layers that start on. Their keys are `CFG_USER_MAP_STYLE` and `CFG_USER_MAP_LAYERS`:

```bash
export CFG_USER_MAP_STYLE='ui.dark-map'
```

### Who has access to what you create

This preference decides how an album you create starts out: one made with **Create → Album**, with
**New album “…”…** in **Add to an album**, or with **Create album** in staging. The **Access** tab of the dialog that makes the
album starts from it, and you can choose otherwise there. It does not change albums
that exist already; to change who sees one of those, use the **Access** tab under its **Edit**. Albums come with the
Archive; without it, nothing you create follows this preference.

| Choice     | A new album starts out                                                                                                                                                        |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `default`  | As the administrator's default sharing says, under **Settings → Permissions**. Unless the administrator has chosen a group there, only you see the album until you share it.  |
| `private`  | Seen only by you, and yours even where the administrator chose another owner.                                                                                                 |
| `shared`   | Seen by the members of the default group the administrator chose. Unless the administrator has chosen one, it is your own primary group, which usually has nobody else in it. |
| `everyone` | Seen by everyone with an account, even where the administrator's default group is a smaller one, or none is chosen.                                                           |

None of them shows an album to visitors who are not signed in, unless you keep `default` and the
administrator's default sharing lets everyone else view; otherwise you grant that yourself on its
**Access** tab. An administrator can see every album, whatever you choose.
[Access](access.md) explains the default sharing and the **Access** dialog.

### When a change takes effect

| Setting                               | Takes effect                                                                                                                            |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Appearance and Playback               | At once, in the browser tab where you saved it. Other open tabs, and your other devices, when their page loads again.                   |
| **Date and time format**              | In the browser tab where you saved it, on the next page you open. Other open tabs, and your other devices, when their page loads again. |
| **Where maps open**                   | In the browser tab where you saved it, on the next map you open. Other open tabs, and your other devices, when their page loads again.  |
| **Who has access to what you create** | At once, for the next album you create.                                                                                                 |
| **Shell history length**              | In the next terminal you open.                                                                                                          |

### Your preferences in the terminal

EiN keeps your preferences in the file `.config` in your home folder, `/home/<your username>/.config`,
which only you can read. Every shell you open reads it, in the web terminal and over SSH, so a
preference is also a variable there:

```bash
# in EiN's terminal
echo $CFG_USER_SLIDESHOW_SECONDS
```

```text
5
```

It prints an empty line for a setting you have never changed: defaults are not written into the
file. A terminal that is open when you save a change reads it before its next command; only a
command that was already running keeps the old value.

The `config` command lists and changes your preferences:

```bash
# in EiN's terminal
config list --scope user                  # your preferences, and where each value comes from
config set CFG_USER_SLIDESHOW_SECONDS 5   # the same as Save change
config unset CFG_USER_SLIDESHOW_SECONDS   # the same as Restore inherited value
```

`config list --scope user` prints each setting and its value, followed by `(user)` for your own
value or `(environment)` for the deployment's; a default has no mark:

```text
CFG_USER_HEADER_ENTRANCE	drawn
CFG_USER_HEADER_ENTRANCE_TIME	450
CFG_USER_HEADER_COVER	split
CFG_USER_TIME_LOCALE	
CFG_USER_KEN_BURNS	true
CFG_USER_SLIDESHOW_SECONDS	5 (user)
CFG_USER_DEFAULT_ACCESS	default
HISTSIZE	1000
```

`config set` answers `CFG_USER_SLIDESHOW_SECONDS = 5`, and `config unset` answers
`CFG_USER_SLIDESHOW_SECONDS reset to 3 (default)`. A value of the wrong kind is refused, for example
`config set: CFG_USER_SLIDESHOW_SECONDS: expected a number, got 'five'`.

The file holds one line per setting, such as `export CFG_USER_SLIDESHOW_SECONDS='5'`, and you can
edit it with `edit ~/.config`; nothing then checks the values you type. [Configuration](../admin/configuration.md)
explains how settings work for the whole installation, and [Configuration files](../reference/config-files.md)
lists the files.

## Change your password

![The Security tab of the profile: the fields Current password, New password and Confirm new password, each with an eye button, and the Update password button greyed out](../../assets/shots/security.webp "Update password stays greyed out until all three fields are filled in and the two new ones match.")

1. Choose your picture, then **Profile**, then the **Security** tab.
2. In **Current password**, type the password you sign in with.
3. In **New password**, type the new one.
4. In **Confirm new password**, type the new one again. If the two differ, the field says "Does not
   match the new password".
5. Choose **Update password**. It can be chosen once all three fields are filled in and the two new
   ones match. **Password updated** appears beside it, and the fields empty.

The eye at the right of each field shows what you typed. EiN has no rules for passwords: it takes
any password that is not empty, so how strong yours is is up to you.

The new password is the one you sign in with from then on, in the browser, over SSH and SFTP and
over [WebDAV](webdav.md), where a program that signs in with it needs it at its next request. A key you
added for SSH keeps working (see [SSH and SFTP](../shell/ssh-sftp.md)), and so do the
[phones and apps](#phones-and-apps) that have a password of their own.

Changing your password signs your account out everywhere else: other browsers, terminals, SSH
connections and the app are signed out and have to sign in again. Where you changed it stays signed
in. So if you change it because someone else may know it, whatever they signed in with ends with it;
look over your SSH keys and your [phones and apps](#phones-and-apps) too, which a password change
keeps.

If the password is not changed, the reason shows in a red box above the fields:

| Message                                                   | What it means                                                        | What to do                                                     |
| --------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------- |
| `user passwd: authentication failed`                      | **Current password** is not your password.                           | Type it again. If you have forgotten it, see the next section. |
| `user passwd: no existing password found, contact admin`  | Your account has no password to check against.                       | Ask an administrator for a sign-in link.                       |
| `user passwd: too many failed sign-ins; try again in 8 s` | **Current password** was wrong several times, as a sign-in would be. | Wait the time it says and type it again.                       |

### If you have forgotten your password

EiN sends no e-mail, so there is no "forgot password" button. Ask an administrator for a sign-in
link: they make one in your account under **Settings → Users** and send it to you however they
like. Open it, choose a new password, and you are signed in; [Sign in with a link](interface.md#sign-in-with-a-link)
shows the steps. Your old password stops working once you have chosen the new one.

An administrator can also set a new password for you in the same place, with **Set password**. Sign
in with the one they give you, then change it on the **Security** tab to one that only you know.

An account that an administrator made without a password, and an account marked as needing one
(`mustResetPassword`), cannot sign in at all until a password is set, by an administrator or with a
sign-in link. [Accounts and groups](../admin/accounts.md) covers this from the administrator's side.

## Phones and apps

Under **Phones and apps**, the **Security** tab lists the phones and apps that reach your files with a
password of their own: each phone you let in with [Nextcloud's app](phone.md#with-the-nextcloud-app), and
each program you made a password for. An entry says when it was last used and from which address, and for
a phone where its photos go.

An app password opens your files over [WebDAV](webdav.md) and to Nextcloud's apps, as you and with what
you may see and change. It does not sign in to the Web UI, a terminal or SSH.

**Make one** for a program that asks for a username and password, such as FolderSync:

1. Under **New app password**, type what you call the program, and choose **Make**.
2. Copy the password that appears into the program, with your username. It is shown only this once:
   EiN keeps nothing it could show again. If you lose it, remove it and make another.

**Remove** one to stop that phone or program at its next request. What it has sent stays. A lost phone,
or a program you no longer use, needs nothing more.

Changing your own password leaves these working. If you change it because someone else may have known
it, look through the list too, and remove what you do not recognise.

In the terminal, `app-password` lists yours, `app-password --new FolderSync` makes one and
`app-password --remove <id>` removes one.

## Favourites

Your favourites are the pictures you have marked with a heart, from any album, gathered on one page.
Only someone signed in has favourites; visitors have none. The heart, the Favourites page and its
row in the account menu come with the [Archive](../archive/index.md); in any EiN, `star` in the
terminal marks a node as a favourite (see [From the terminal](#from-the-terminal)).

A favourite is a link to the picture where it lives, kept in the folder `stars` in your home
folder. Hearting a picture never copies or moves it, and taking it out of your favourites never
deletes it. [Links](../concepts/links.md) explains how one picture can be in many places.

### Heart a picture

- **In the viewer**, press the heart in the bar under the picture, whose tooltip says **Favourite
  (s)**, or press <kbd>s</kbd>. The heart fills in. On a phone it is **Favourite** in ⋮ at the top
  right.
- **In a grid**, such as an album or the **Media** page, select pictures and choose **Favourite** in
  the selection bar. EiN says, for example, **12 files added to favourites**, with **Undo**.

A small heart on a tile marks a picture in your favourites. A picture marked as a favourite in a
Google Photos export becomes one of your favourites when you import it; see
[Getting your photos in](../archive/importing.md).

### Open your favourites

Choose your picture, then **Favourites**. The page, "The pictures you have hearted", shows them in
day sections, the way an album shows its pictures. Click one to open it in the viewer, which then
steps through your favourites; **Start slideshow** there shows them all.

With nothing hearted yet, the page says **No favourites yet**, "Select pictures and choose
Favourite, or press the heart in the lightbox.", with a button **Open Media**.

### Take a picture out of your favourites

- In the viewer, press the filled heart, **Unfavourite (s)**, or press <kbd>s</kbd> again.
- In a grid, select pictures that are all favourites already. The selection bar's button reads
  **Unfavourite**; choose it, and EiN says, for example, **3 files taken out of favourites**, with
  **Undo**.

## The trash

When you delete something in the Web UI, such as with the Archive a picture, an album or a
person, it goes to your trash first. You can restore it from there for 30 days, unless your
administrator chose another number; the few ways of deleting that skip the trash are listed below.
Only you see your trash, apart from an administrator, who can see everyone's.

### What goes to the trash

Every row but the last three is on the Archive's pages; WebDAV and `trash put` work in any EiN.

| What you do                                                                   | What goes                                                                                                         |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Delete** in the selection bar                                               | The selected pictures that live where you are; see [Albums](../archive/albums.md#delete-or-remove-pictures).      |
| **Move to trash** on the viewer's toolbar                                     | The file shown; see [Viewing photos, videos and recordings](../archive/viewer.md#change-a-file-from-the-toolbar). |
| **Move to trash** under ⋮ on an album, person, location or camera             | That album, person, location or camera, with everything that lives in it.                                         |
| **Delete** in **Edit event**                                                  | That event or note.                                                                                               |
| **Discard** in staging                                                        | The files, kept together as one entry; see [Sorting in staging](../archive/staging.md).                           |
| Removing copies in staging's **Duplicates**                                   | The copies, kept together as one entry; see [Duplicates](../archive/duplicates.md).                               |
| Changing a [document's pages](../documents/index.md#change-a-documents-pages) | The document as it was before the change; documents put together go as one entry.                                 |
| Deleting over [WebDAV](webdav.md)                                             | What the program deletes, each as an entry of its own.                                                            |
| `trash put` in the terminal                                                   | What you name, if you may change it.                                                                              |

Each of these in the browser says what it did in a message at the foot of the screen, with **Undo**. **Undo** is
the quickest way back; the Trash page is for later.

What you delete goes to _your_ trash, also when it belongs to someone else who lets you change it.
If a picture disappears from an album of yours, the person who deleted it has it in their trash.

While something is in the trash, it is gone for everyone: from search, `ls` and every other list,
and with the Archive from albums, the map and the counts of the people in it. It keeps what EiN worked out about it, such as faces
and a transcript, and comes back with all of it when you restore it.

### What is deleted for good at once

> [!WARNING]
> These do not use the trash. What they delete is gone at once, with no **Undo**:
>
> - **Delete** in the **Nodes** explorer, which runs `rm`;
> - `rm` in the terminal;
> - deleting a file over SFTP, which takes its thumbnails and faces with it; see
>   [SSH and SFTP](../shell/ssh-sftp.md);
> - **Delete for good** and **Empty trash** on the Trash page.
>
> To delete something in the terminal that you may want back, use `trash put` instead of `rm`.

### Restore something from the trash

1. Choose your picture, then **Trash**.
2. The list shows what you deleted, newest first. Each row is named by the place it came from, such
   as `/archive/albums/Sailing in the archipelago/IMG_0412.jpg`. Things deleted together, such as a
   group discarded in staging, are one row with a name and a count, such as
   `Discarded from Inbox: “Boat trip” · 86 items`.
3. Select a row. The pane beside the list, or under it on a phone, shows its name, **From** where it
   came, when it was **Deleted**, and a preview. Hold <kbd>Ctrl</kbd> (<kbd>⌘</kbd> on a Mac) while
   you click to add a row to the selection, or <kbd>Shift</kbd> to select a range. On a phone, press
   and hold a row, then tap the others.
4. Choose **Restore**, or **Restore 3** with three rows selected. EiN says **Restored to** and the
   path, or how many it restored.

A restored thing goes back where it came from, and the links to it work again: a restored picture is
back in the albums it was added to, and in your favourites if it was one. If something else has
taken its name there in the meantime, it comes back beside it with a number, such as
`IMG_0412 (2).jpg`. If its album or folder has another name since, it goes back into it there. If the
folder is gone, EiN says so and leaves it in the trash; restore the folder first.

A row that holds several things opens with <kbd>Enter</kbd>, or the arrow at its left. In a row of
things deleted together, you can select one of them and restore it alone. Something inside a
deleted album or folder cannot come back without the rest: the pane says "Inside what was deleted;
restoring puts back all of it."

**Restore all**, in the bar at the top of the page, puts back everything in the trash at once,
without asking.

### Delete something for good

1. On the Trash page, select one or more rows.
2. Choose **Delete for good**, or press <kbd>Delete</kbd>.
3. The dialog **Delete for good?** says, for a single item: "This item and everything derived from it is
   removed for good. This cannot be undone." Choose **Delete for good**, or **Cancel**.

**Empty trash**, in the bar at the top, does the same for everything in the trash, and its dialog's
button reads **Empty trash**. "Everything derived from it" is what EiN made from a file: its
thumbnails, faces, transcript and the rest.

Something in the trash still takes up its space on disk, so removing it for good frees that space.

### How long things stay in the trash

Things stay for the number of days set by **Days in the trash**,
[`CFG_TRASH_RETENTION_DAYS`](../reference/settings.md#cfg_trash_retention_days): 30 unless the
administrator changed it, under **Settings → System**, in the category **Trash**. An empty Trash
page gives the number: **The trash is empty**, "What you delete waits here for 30 days, in case you
want it back."

The days count from when you deleted it; for things deleted together, from the last time something
was added to that row. EiN clears out what is older when it starts and every 12 hours after that,
so something can stay up to half a day past its time. Once it is cleared, nothing in EiN brings it
back but restoring a backup of the whole EiN, as it was then; see [Your data: backup, moving and removing](../admin/data.md).

### The trash in the terminal

The [`trash`](../reference/commands-core.md#trash) command works on the same trash as the page:

```bash
# in EiN's terminal
trash put "/archive/albums/Sailing in the archipelago/IMG_0412.jpg"
trash list
trash restore 01J9Z8Q4R7XKD3V5B2N6M0PA1C
trash empty --older-than 7
```

`trash list` prints one line per row: its id, when it was deleted and where it came from.

```text
01J9Z8Q4R7XKD3V5B2N6M0PA1C  2026-10-22T09:14:03.120Z  /archive/albums/Sailing in the archipelago/IMG_0412.jpg
```

`trash restore` takes that id and answers `Restored` and the path. `trash empty --older-than 7`
removes for good what was deleted more than 7 days ago; `trash empty` with no id and no
`--older-than` empties your whole trash, for good.

## From the terminal

Besides `config` and `trash` above, these commands do in the terminal what this page does in the
browser:

| Command                                                                                          | What it does                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`user-info`](../reference/commands-core.md#user-info) `<username>`                              | Shows an account's display name, numbers, e-mail address and description.                                                                                                                                                                                                                                           |
| [`user-update`](../reference/commands-core.md#user-update) `<username> --name=… --description=…` | Changes your display name and description, as **Save changes** does.                                                                                                                                                                                                                                                |
| [`user-passwd`](../reference/commands-core.md#user-passwd) `<username> --old-password=…`         | Changes your password; it asks for the new one with `Password:`. A password typed on the command line can end up in your shell history and shows in `ps` while the command runs, so the **Security** tab is the better way; `-` in place of a password reads it from stdin, a line for each, the current one first. |
| [`star`](../reference/commands-core.md#star) `<path>`, `star -d <path>`, `star list`             | Marks a node, such as a picture, as a favourite, takes the mark away, or lists your favourites.                                                                                                                                                                                                                     |

```bash
# in EiN's terminal
user-info helen
user-update helen --name='Helen Okafor' --description="Peggy's daughter, in Wellington"
star "/archive/albums/Sailing in the archipelago/IMG_0412.jpg"
```

```text
User: Helen Okafor
UID: 1003
GID: 1003
E-mail: helen@example.com
Description: Peggy's daughter, in Wellington
User 'helen' updated
Starred /archive/albums/Sailing in the archipelago/IMG_0412.jpg
```

## When something goes differently

| What you see                                                        | Why                                                                                                 | What to do                                                                                                             |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| There is no **Me** in the account menu, and your picture is letters | The Archive is not installed, or your account is not linked to a person in the archive.             | Ask an administrator to link it, as under [Your picture and the person you are](#your-picture-and-the-person-you-are). |
| **Update password** stays greyed out                                | A field is empty, or the two new passwords differ.                                                  | Fill in all three, and type the new password the same way twice.                                                       |
| A preference you saved does not show in another tab                 | That tab loaded your preferences before you saved.                                                  | Reload the tab.                                                                                                        |
| `echo $CFG_USER_…` prints an empty line                             | You never changed that setting: defaults are not written into the file.                             | `config list --scope user` shows every value, defaults included.                                                       |
| There is no heart in the viewer and no **Favourite** button         | You are not signed in. The viewer and the button come with the Archive.                             | Sign in.                                                                                                               |
| Something you deleted is not in your trash                          | Someone else deleted it, and it is in their trash; or it was deleted for good; or its days ran out. | Ask the person who deleted it. Nothing brings back what was deleted for good.                                          |
| Restoring fails with a message that ends in `is gone`               | The folder or album it came from is no longer there.                                                | Restore that album or folder first, if it is in the trash, then restore the picture.                                   |

## Related pages

- [Finding your way around](interface.md): the account menu, signing in and out, and admin mode.
- [Access](access.md): who sees what you create, the **Access** dialog and share links.
- [Viewing photos, videos and recordings](../archive/viewer.md): the heart and slideshows in the viewer.
- [Albums](../archive/albums.md): **Delete** and **Remove**, and moving an album to the trash.
- [Configuration](../admin/configuration.md): how settings work for the whole installation.
- [Settings](../reference/settings.md): every setting with its key and default.
- [Accounts and groups](../admin/accounts.md): passwords, e-mail addresses and accounts, for
  administrators.

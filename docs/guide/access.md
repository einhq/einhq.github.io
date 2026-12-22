# Access

Whoever may change something in EiN decides who else sees it. This page is for everyone who shares
what they keep in EiN: the **Access** dialog, the chip that says how visible something is, links for
people without an account, keeping a few photos private in a shared album, how new albums start
out, and why you may not see everything that is there.

The **Access** dialog is EiN's own and works on any node. Most of what people share are albums,
which come with the [Archive](../archive/index.md), so the examples here are albums, and the parts
that only albums have say so.

## Who can see an album

An album, and everything in it, can be seen by:

- **its owner**, usually whoever made it, who can always see and change it;
- **the people and groups it is shared with**, each with **Can view** or **Can edit**;
- **everyone with an account**, when it is shared with them, as most albums are;
- **visitors who are not signed in**, only when the administrator lets visitors browse and the
  album is shared with them;
- **anyone with its link**, a link you send to someone without an account.

On a standard installation a new album starts out seen by everyone with an account and changed only
by you. [How new albums start out](#how-new-albums-start-out) has the details.

> [!NOTE]
> The administrator sees and can change everything, private albums included, once they show
> hidden things with their password. "Private" keeps an album from the rest of the family, not from
> the administrator.

You do not need to know how this is stored. The **Access** dialog says it in words, and
[Permissions in depth](../admin/permissions.md) has the exact rules underneath.

## Open the Access dialog

**Access** is offered only on things you may change:

- **Anything in the tree**: open **Nodes**, pick the node and choose the **Access** tab. **Nodes**
  is under **System** in an administrator's sidebar; anyone signed in can open it at
  `/system/nodes`.

With the Archive installed, its pages offer **Access** as well:

- **An album**: **Access** in the album's header. On a phone the header's buttons are under **⋮**.
- **A person, a location or a camera**: **Access** in its header. Sharing a person shares their page,
  not the photos they are in.
- **One photo, video or recording**: open it in the viewer and choose **Access** on its toolbar
  (see [Viewing photos, videos and recordings](../archive/viewer.md#change-a-file-from-the-toolbar)).
- **Several photos of an album**: select them and choose **Access** in the selection bar; see
  [Keep some photos private in a shared album](#keep-some-photos-private-in-a-shared-album).

The chip under an album's title, and the one in the viewer's details panel, both the Archive's,
open the same dialog; see [The visibility chip](#the-visibility-chip). Opened by someone who may
only look, the dialog shows who has access without letting them change it, and says "Only Helen
Okafor and people who can edit it can change who it is shared with."

![The Access dialog of the album "Sailing in the archipelago": Who can see it with the Hidden switch and the Default and Private buttons; People with access with the Add people or groups box over the owner, Everyone with an account at Can view and Visitors who are not signed in at No access; Share with a link with a Create link button; Close and Save at the foot](../../assets/shots/share.webp "One dialog decides who sees an album and who may change it, and makes the link for someone without an account.")

The dialog is headed with what it is about, such as **Access to “Christmas at the cottage”**, and has
up to four parts: **Who can see it**, **People with access**, **Share with a link** (albums only)
and **With their own access** (when some photos have access of their own).

## Share an album with people

1. Open the album and choose **Access**.
2. Under **People with access**, click **Add people or groups** and type a name. The list offers
   **Everyone with an account** first, then groups, such as **Family (group)**, then people, such as
   **Jon Wrenfield (jon)**. Choose one. The new row starts at **Can view**.
3. To let someone change the album too, open the menu at the right of their row and choose
   **Can edit**.
4. To take someone away, open the same menu and choose **Remove access**.
5. Choose **Save**.

Nothing changes until you choose **Save**. Until then the button at the left says **Cancel**, and
closing the dialog drops your changes. Once nothing is left to save it says **Close**.

### Who can see it, and the two presets

The top of the dialog says in a sentence who can see the album, with the
[visibility chip](#the-visibility-chip) beside the heading. The sentence follows your changes before
you save, so you can see what a change will do.

Two buttons fill the list for you:

| Button      | What it sets                                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------------ |
| **Default** | The administrator's default sharing: its group, with what it gives the owner and the group. Nobody else is listed. |
| **Private** | Nobody but the owner: every person, group and visitor row is taken away.                                           |

The button that matches the list is highlighted. A preset only fills the list; **Save** applies
it.

**Default** is the sharing your administrator chose for what is created as shared, under
**Settings → Permissions → Access**; resting the pointer on it says whom it shares with. On a
standard installation that is everyone with an account, who can view it. Where the administrator
also named an owner, **Default** gives the album to that person, and the dialog shows them as its
owner before you save; you then keep only the access the default sharing gives you. It is not
**Who has access to what you create** on your profile, which is yours alone.

**Private** does not touch a share link. An album with a link stays **Public** to anyone holding
the link until you choose **Delete link** under **Share with a link**.

On a photo that has its own access there is a third button, **Same access as the album**. It gives the
photo the album's access, and lets the album's later changes reach it again. See
[Give photos the album's access again](#give-photos-the-albums-access-again).

### People with access

The list starts with the owner, marked **Owner** (and "(you)" when it is you). Then comes everyone
the album is shared with, each row with a picture, a name and a line under it:

| Row                          | The line under it | Who it is                                                 |
| ---------------------------- | ----------------- | --------------------------------------------------------- |
| **Everyone with an account** | The Users group   | Everyone who signs in, including accounts made later.     |
| A group, such as **Family**  | Group · 6 people  | The members of the group, as the administrator set it up. |
| A person                     | Their username    | That account only.                                        |

When the list is empty, it says "Nobody else has access."

Each row's menu sets what they may do:

| Level             | What the menu says                           | What it allows                                                                                                            |
| ----------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Can view**      | See it and download it                       | Open the album and its pictures, and download them.                                                                       |
| **Can edit**      | Also add to it, change it and delete from it | Everything above, and add pictures, change them, delete from the album, and change who it is shared with, links included. |
| **Remove access** |                                              | Takes the row away when you save.                                                                                         |

Give **Can edit** only to people you trust with the album: they can share it further or make it
private. They cannot take it from you: what the owner may do with it stays the owner's to change.

Groups are made by the administrator, under **Settings → Groups** (see
[Accounts and groups](../admin/accounts.md)). To share with part of the family only, ask for a
group such as `family`, then share with the group rather than with each person. An administrator
can rest the pointer on a group's row to see who is in it, its admins marked **Admin**.

A group can have **admins**, members who edit whatever the group may view. Sharing an album with
**Family** at **Can view** then lets everyone in the family see it and the family's admins change
it too, without a second row for them; taking someone's admin role away takes that with it. The
group's row says so under its name, such as "Its admin Helen can edit", as soon as you add the group
or set it to **Can view**, before you save; past three names it counts the rest. An
album the administrator owns is the exception: a group's admins never edit it through the role. A
group's admins also add and remove its members, under **Settings → Groups**. The administrator
names them; see
[A group's admins](../admin/accounts.md#a-groups-admins).

### Visitors who are not signed in

**Visitors who are not signed in** is a row of its own, under the others. It is there when the
administrator lets visitors browse EiN without an account, and then says "Anyone who opens EiN,
without an account". Its menu has only **Can view** and **No access**: visitors never change
anything.

When visitors may not browse, the row is shown only on something already shared with them, and
says "This EiN asks visitors to sign in, so they see it only once it lets them browse." To let one
person without an account see an album, send them a link instead.

### What Save does

**Save** applies the list to the album and to everything in it, in one go. Two kinds of things
inside are left as they are:

- photos that have their own access (see
  [Keep some photos private in a shared album](#keep-some-photos-private-in-a-shared-album));
- what you may not change, or may not even see.

The dialog says what happened under the list: "Saved.", followed by "2 items inside have their own
access." or "3 items inside were left as they were: you cannot change them." where that applies.

Pictures uploaded into the album later get the album's sharing, its link included. A picture
added to the album from another album keeps the sharing of the album it lives in: sharing this
album does not change it, and someone who may see this album but not the other one cannot open
it.

## The visibility chip

With the Archive installed, under an album's title, and in the viewer's details panel for a single
file, a small coloured chip
says who can see it. Resting the pointer on it shows the sentence from the table, and
clicking it opens a list of who, and what each may do, with a link to the Access dialog.

![A decision flow for the chip: if a share link opens it, or visitors may see it and visitors may browse, the chip is Public in green; otherwise, if everyone with an account can see it, the chip is All logged-in users in grey; otherwise, if some people or groups can, the chip names them in orange; otherwise it is Private in red, seen only by its owner](../diagrams/visibility.svg "The chip answers one question at a glance: who besides you can see this.")

| Chip                                           | When                                                                                                                                                        | What it says                                                          |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **Public**, green, with a globe                | A share link opens it, or it is shared with visitors and visitors may browse.                                                                               | "Anyone with its link, or any visitor, can see it without signing in" |
| **All logged-in users**, grey, with people     | Everyone with an account can see it.                                                                                                                        | "Every account can see it, and nobody who is not signed in"           |
| **The groups' names**, orange, with people     | Some groups or people besides the owner can see it, but not everyone with an account.                                                                       | "Only some of the people with an account can see it"                  |
| **Private**, red, with a lock                  | Nobody but its owner.                                                                                                                                       | "Only its owner can see it"                                           |
| **Hidden**, purple, with an eye struck through | It is [hidden](#hide-something-from-your-own-sign-in), and you show hidden things now. It shows beside the other chips, as it is apart from who may see it. | "Seen only while hidden things are shown, by whoever may see it"      |

The orange chip says the first two names, a group or a person, and how many more there are, for
example _Wrenfield family, Cousins +1_; beside a photo it says one name and the count. The
list it opens has them all. A group is named only when it is not the group its owner's new things
start in, so an album shared only within the owner's own group has no chip. Only the groups you belong to are named to you: the others are counted in the number after the names, or, when none is yours, as _2 other groups_. Administrators see every name. Visitors and people who
opened a link never see the chip: they are not told who else can see something.

## Share an album with a link

A link lets someone without an account see one album, without signing in. The dialog makes links
for what a module offers them for: albums, which come with the Archive, and dashboards, whose
**display links** show them on a screen that never signs in; see
[Show a dashboard on a screen](../dashboard/screens.md).

1. Open the album and choose **Access**.
2. Under **Share with a link**, next to "Send a link to someone without an account", choose
   **Create link**. The link is made at once; it does not wait for **Save**.
3. Click the address, your EiN's address followed by `/s/` and a code, or the copy button at its
   right. EiN says "Link copied to clipboard".
4. Paste the link into a message to the person.

The address starts with EiN's public address, when the administrator has given one under
**Settings → Permissions → Visitors** ([`CFG_PUBLIC_URL`](../reference/settings.md#cfg_public_url)),
and otherwise with the address you opened EiN at. Without a public address, open EiN at an address
the person can reach before you copy the link: one with `localhost` in it works only on the machine
EiN runs on, and one such as `http://ein.local:8080` only on your home network. Reaching EiN from
outside the home is the administrator's to set up; see [Ports, HTTPS and remote access](../admin/network.md).

Under the address, the link's row says when it stops working and how often it has been opened:

- **When it stops working.** A new link works for 30 days: "Expires in 30 days, on 24 Nov". Click
  that text for the **Works for** menu: **1 day**, **1 week**, **30 days**, **3 months**,
  **1 year** or **No end date**, counted from now. The change is made at once. A link without an end
  says "Never expires", and one in its last day "Expires within a day".
- **How often it was opened.** "Not opened yet", "Opened once, last today", "Opened 4 times, last
  yesterday", "Opened 9 times, last 3 days ago", or a date. The count covers everyone who has the
  link; it does not say who opened it.
- **Delete link** turns the link off at once, for everyone who has it.

The album gets one link in the dialog, so everyone you send it to uses the same address. While the
album has a link its chip says **Public**.

The link opens the album and everything in it that you may change, except photos that have their
own access: then the dialog adds "The link does not open what has its own access, listed below."
Pictures uploaded into the album later are opened by the link too.

Someone who may only look at the album sees that it has a link, when it expires and how often it
was opened, but not the address. Without a link, they see "No link opens this album."

### What the person you send it to sees

1. The link opens a page that says "Opening what was shared with you…".
2. Then the album's page opens, without signing in.

They see that album and what is in it, and no other page of EiN: there is no sidebar and no search
box, and the EiN mark at the top leads back to the album. Any other page asks them to sign in. In
the viewer they see the pictures without the details panel, and can save each one with
**Download** in the viewer's [More menu](../archive/viewer.md#the-more-menu).

A few things to know about links:

- **A browser holds one link at a time.** Opening a link to another album leaves the first one.
  To go back, open the first link again.
- **Someone signed in stays themselves.** If the person has an account and is signed in, the album
  opens as their own account sees it.
- **Where visitors may browse**, someone who opened a link still sees only what the link opens, not
  what is shared with visitors.

When a link has expired or been deleted, or the address is mistyped, the page says
**This link no longer works**: "It may have expired, or the person who shared it has turned it off.
Ask them to send you a new link." with a **Sign in** button for someone who has an account.

A link made in a terminal can open any node, a plain folder say, which no page of EiN shows. The
page then says **No page here shows this**: "The link opens “\<name\>”, which EiN has no page to
show." with the same **Sign in** button.

### When a link expires

An expired link opens nothing. The dialog shows it marked **Expired** until EiN clears expired
links, which it does every hour by default. While it is still listed, choose a new time in its
**Works for** menu to make the same address work again, or choose **Delete link** and then
**Create link** for a new address.

## Keep some photos private in a shared album

With the Archive installed, you can keep a few photos of a shared album to yourself, or show them
to fewer people, without moving them out of the album.

![An album with a day's photos selected and the selection bar at the bottom: 24 selected and its Actions menu open, with Favourite, Download, Add to album, Move to album, Set time, the rotate and mirror actions, Stack, Set as cover, Access, Make private, Hide, Set location, Label and Delete](../../assets/shots/selection.webp "Access in the selection bar gives the chosen photos access of their own, apart from the album's.")

1. In the album, select the photos: tick the round box in a picture's top-left corner,
   <kbd>Ctrl</kbd>-click (<kbd>⌘</kbd>-click on a Mac) to add more, or <kbd>Shift</kbd>-click to add
   a range. On a phone, press and hold a picture. [Albums](../archive/albums.md) has every way to select.
2. Choose **Access** in the selection bar at the bottom. The dialog is headed **Access to 3 photos**,
   with "In “Christmas at the cottage”" under it.
3. Choose **Their own access**: "Only those you choose below. They keep this when the album's
   access changes, and the album's link does not open them."
4. Under **People with access**, the photos start with nobody but their owner ("Each keeps its
   owner, who can always see and change it."). Leave it so to keep them to yourself, or add the
   people or groups who should still see them.
5. Choose **Save**. EiN says "3 photos now have their own access".

Everyone else no longer sees those photos in the album at all, and the album's link does not open
them. When the album's sharing changes later, they keep theirs.

If you may change the album, a pin in the corner of a picture marks one that has its own
access; resting the pointer on it says "Has its own access". A folder inside an album can carry
the pin too. People who may only look at the album do not see it.

**Access** in the selection bar is greyed out when the selection includes a picture that is only
linked into this album from another album. Such a picture has the sharing of the album it lives
in; change it there.

Selecting only photos that already have their own access opens the dialog on
**Their own access**, with the first photo's people, so you can change who sees them.

### Give photos the album's access again

There are three ways:

- **From the selection bar.** Select the photos, choose **Access**, then **Same access as the album**:
  "Whoever can see “Christmas at the cottage” can see them. When the album's access changes, they
  change with it." Choose **Save**. EiN says "3 photos now have the same access as the album".
- **From the album's Access dialog.** **With their own access**, with a count beside it, lists the
  photos that have their own access: "These have their own access: changes to the album's access,
  and its link, do not reach them." Each row shows the photo, its name and **Private**,
  **Different access** or **Open to visitors**. **Same access as the album** on a row puts that photo
  back at once, and **All with the album's access** puts every one of them back, listed or not. The
  first five are listed; **Show all 12** lists the rest. The list stops at 50, and "And 7 more."
  under it counts the others.
- **From the viewer.** Open the photo, choose **Access** on its toolbar, and the dialog says "It
  has its own access: changes to that of the album “Christmas at the cottage” do not reach it." Choose
  **Same access as the album**, then **Save**.

## Hide something from your own sign-in

Everything above shares with more people; nothing takes away what you see of your own. To show
pictures to the family from your own account and leave some out, **hide** them: they stay out of
every sign-in, yours too, until it shows hidden things with its password. Hiding leaves the sharing
as it is: an album shared with a group stays shared with it, and its members see it once they show
hidden things themselves.

**Private** is apart from it: something private is yours alone, and shows to you as usual. Use both
to keep something to yourself and out of sight.

### Hide photos or an album

With the Archive installed:

- **Photos in an album:** select them and choose **Hide** in the selection bar's **Actions**, beside
  **Make private**. When every selected photo is hidden it says **Unhide**.
- **A photo, an album or a folder:** open **Access** and turn on **Hidden** under **Who can see it**
  ("Seen only while hidden things are shown, by whoever may see it, with everything in it."), then
  **Save**. An album or folder is hidden with everything in it.

Only the owner, or the administrator, hides something or shows it again; the switch is there for
them alone. No password is needed. While your sign-in does not show hidden things, what you hid is
gone at once, in search too: the Access dialog closes with "Hidden: it shows again once you show
hidden things.", and a viewer on it closes.

Links to it go with it. Where it is linked rather than kept, under a tag, in another album, as an
album's or a person's cover, or among someone's stars, it is left out of the list and the count for
everyone who does not see it. A link made to it later is hidden in the same way, and showing it again
brings every link back.

What EiN works out for everyone leaves it out as well: an album's stacks, time span, count and cover,
and a duplicate in a staging area, which no longer names it as its original. Nobody is
[recognised](../archive/people.md#how-faces-become-people) elsewhere by a face in it either. A
speaker or screen plays none of it, and a screen's `show` keeps only the line it is on, not what it
showed before.

### See it again

Open the account menu under your picture and choose **Show hidden…**. It asks for your password
again ("Enter your password again to see what is hidden, in every tab of this sign-in, until you
hide it again or sign out."), then loads the page again with what is hidden. While hidden things
show:

- a hidden photo carries an eye with a line through it in its corner; resting the pointer on it says
  "Hidden";
- its Access dialog says **Hidden** beside who may see it, and its switch is on;
- you see it, and change it, like anything of yours;
- `@hidden` in a search box, an album's among them, shows only what is hidden: pick **hidden** from
  what the `@` offers, and it becomes a chip, removed with its **×**. In a terminal it is
  `search --hidden`. While hidden things are hidden it finds nothing.

**Hide hidden** in the same menu hides them again with one click, no password: every tab of this
sign-in loads again at once, a viewer or a running slideshow in another tab included, and nothing on
them is left to say that something is hidden. Signing out hides them too.

Showing hidden things is for your own sign-in. An administrator's is no different: admin mode does
not show them, only the administrator's password does.

To show something again for good, show hidden things, then choose **Unhide** in the selection bar
or turn **Hidden** off in its Access dialog and **Save**.

### Make photos or an album private

- **Photos in an album:** select them and choose **Make private** (the lock) in the selection bar's
  **Actions**.
- **One photo:** open it and choose **Make private** on the viewer's toolbar.
- **A whole album:** choose **Make private…** in the album's menu, beside **Access**.

The dialog, headed **Make 3 photos private**, says: "Only you see them. No link opens them, and
changes to how its album is shared do not reach them." An album made private is changed alone:
nobody else gets to what it holds, which keeps its own access for when the album is shared again.
It stays in your sight; hide it as well to keep it out of your own sign-in. **Make not private**, in
the same places, shares a photo like its album again, and an album the way new albums start out
(see [How new albums start out](#how-new-albums-start-out)).

### From the terminal

```bash
# in EiN's terminal
access-set '/archive/albums/Summer 1987/IMG_0042.jpg' --hide              # hidden, its sharing kept
access-set '/archive/albums/Summer 1987/IMG_0042.jpg' --mode 0700 -b --drop-links --pin   # private
hidden on --session    # asks for your password; every page and terminal of this sign-in
hidden off --session   # hides them again, at once; no password
hidden                 # says whether they show
```

After `hidden on --session`, the page the terminal is in loads again, as after **Show hidden** and
**Hide hidden** in the account menu. Without `--session`, only that terminal shows them.

`--hide` hides it. For private, `--mode 0700` leaves it to you alone, `-b` takes away the people and
groups it was shared with, `--drop-links` its share links, and `--pin` keeps it so when the album's
sharing changes. `--unhide` shows it again; only its owner, or the administrator, hides or shows something,
and showing it again takes seeing it first. A recursive `access-set --mode` or `chmod` keeps what
is hidden below hidden.

`--hide` alone hides something and leaves its sharing as it is: whoever it is shared with still
sees it, but only while they show hidden things themselves. A hidden folder or album hides
everything under it, even what is not hidden itself.

Keep in mind:

- **Nobody sees it without showing hidden things**, its owner, the people it is shared with and an
  administrator in admin mode alike.
- **A photo also kept elsewhere** (a hard link from another album) is hidden there as well once the
  photo itself is hidden, which hiding an album does for everything in it.
- `access-info` on it says `"hidden": true`, and its list of who has access says who sees it once
  they show hidden things.
- **Nothing derived from it gives it away.** Album, label and place counts, album and person covers,
  the timeline, search suggestions and recent searches leave it out for whoever does not see it,
  you too while hidden things are hidden. What you see only by showing them is not kept by the
  browser, in its cache or for reading offline, so once they are hidden nothing of it comes back, by
  its address either. Recent searches are emptied each time you show or hide them.
- **It is never shown on a screen.** A TV, a speaker or a [browser display](../devices/index.md#play-on-a-speaker-or-a-screen),
  and a page shown on a TV, read what you see with hidden things hidden, even while they show:
  whoever is in the room sees what a screen shows. A slideshow given to a screen leaves hidden
  media out.
- **Nobody removes or moves it unseen.** An album or folder that holds something hidden from you now
  is neither deleted, put in the trash nor moved to another folder: EiN says "'/archive/albums/Summer
  1987' holds something hidden", and nothing in it changes. Show hidden things first. Renaming it in
  place is fine.

## Show pictures only as a group sees them

Hiding works for what you remember to hide. To show pictures to others, the safer way round is to
show only what they may see themselves. When you give an album's slideshow, a picture or a video to
a screen, choose one of your groups, such as **Family**, under **Show as** in the
[**Show on**](../devices/index.md#from-the-app) dialog, or in the **Casting** dialog of a
[screen near you](../dashboard/screens.md#on-a-tv-where-your-phone-is). The screen is then given only
what that group may see, and you too: a picture in the album that the family was never given stays
out, private or only forgotten. What is shared with everyone with an account, `users`, stays out as
well, unless that is the group you choose. Nothing is changed by it.

Your own groups are offered, but not the administrators', a group that opens a
feature rather than naming people (`ssh`, `sudo`, one a module is kept to) or your account's own
group. The choice is kept in this browser for your account until you choose **Me: all I may see**
again.

In the terminal, `show-as` runs a command as one of your groups sees things:

```bash
# in EiN's terminal
show-as family ls /archive/albums/Summer-2025      # what the family sees of the album
show-as family 'find /archive/albums/Summer-2025 -type f | sort > /dev/living-room-tv/show'
show-as family stream-page '/slideshow?under=/archive/albums/Summer-2025&slideshow=screen'
```

A command run so reads only what the group alone may read and you may too, and writes nothing but
the `show` and other controls of a speaker or screen you may use, which is then given what the
group may see. A group you are not in is refused, as in `show-as: you are not in the group
'friends'`, and so is `admin`. Nothing hidden is shown as a group, even while you show hidden
things.

### Show your own screen as a group sees it

To hold up a laptop or a tablet for others to see, make the whole sign-in show things as one of
your groups: **Show as Family…** in the account menu (**Show as a group…** when you have more than
one), then **Show as**. Every tab of the sign-in loads again and shows only what the group may see,
and you too: the albums, the search, the map, a slideshow and the terminal alike. The header says
**Showing as Family** while it lasts.

To see everything again, choose **Showing as Family** in the header, or **Stop showing as Family…**
in the account menu, and enter your password: whoever the screen was handed to does not get the
rest by stopping it.

While it lasts the sign-in changes nothing, and offers nothing that would: **Create**, **Upload**,
**Staging**, the chat, the hearts and the **New** buttons are gone, the lightbox and the
**Access** dialog show without their editing, and your profile's forms are greyed out. Your settings
still apply (your language, map and navigation). Anything refused all the same, from the terminal
say, says the sign-in is shown as a group and how to stop. It writes only to a screen or
speaker you may use. Hidden things cannot be shown, nor admin mode chosen, until you stop; admin
mode that was on ends, and **Administer…** turns it on again afterwards. Pages kept on this device to read without a
connection are kept apart, so nothing you saw before shows. From the terminal:

```bash
# in EiN's terminal
show-as --session family               # every page and terminal of this sign-in
show-as --session                      # which group it shows things as, if any
show-as --off --session                # asks for your password; shows everything again
```

## How new albums start out

Albums come with the Archive. **Create → Album** asks only for a name and a description. The new
album gets the sharing your new albums start with, which comes from two places, both EiN's own
settings.

**The administrator's default access**, under **Settings → Permissions → Access**, sets who may
see and change anything created as shared, which group it is shared with, and, if they choose, an
account that owns it instead of its creator. On a standard installation the group is `users`, so
a new album is seen by everyone with an account and changed only by you. See
[Permissions in depth](../admin/permissions.md).

**Your own preference** narrows or widens that. Choose your picture at the right of the top bar,
then **Profile**, the **Preferences** tab, and **Who has access to what you create**:

| Choice     | A new album starts out                                                                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `default`  | As the administrator set it. This is the choice until you change it.                                                                                               |
| `private`  | Seen by you alone, and yours even where the administrator chose another owner. Its chip says **Private**.                                                          |
| `shared`   | Seen by the administrator's default group. On a standard installation that is everyone with an account; with a narrower group, such as `family`, only its members. |
| `everyone` | Seen by the default group and by everyone with an account. It never includes visitors who are not signed in.                                                       |

Change the choice and **Save change** appears under it. [Your profile, favourites and trash](profile.md) has more on preferences.

The preference applies to albums you create with **Create → Album**, and to new albums you make
when you file pictures from your staging area with **Create album**. Pictures filed there into an
existing album take that album's sharing; see
[Sorting in staging](../archive/staging.md#file-a-group). Anything else you create, such as a person or a
location, or a picture you upload into an album, takes the sharing of where it is created.

Changing the preference changes no album you already have. To change one, use its **Access**
dialog.

## What you cannot see

EiN leaves out what you may not open. A folder, file or album that is private to someone else is not
listed to you at all: not in search, not in `ls` or `find` in the terminal, and with the Archive not
on **Albums**, in **News** or on the map. Here EiN differs from the files on a computer, where you
see every name in a folder you can open, only not what is inside. So two people can see the same
album differently, and an album can look emptier to you than to its owner. The administrator sees
all of it.

What is hidden is still there, and that explains some surprises:

- **Counts are your own.** The number on an album's card counts only the pictures you can see, so
  it can differ from person to person.
- **Changing an album's access leaves what you cannot see as it is.** The Access dialog says
  "3 items inside were left as they were: you cannot change them."; in the terminal, `access-set`
  and `chmod -r` say "1 child the caller may not read left unchanged".
- **Moving or renaming an album or folder takes everything in it along**, including what you
  cannot see. So does moving it to the trash.
- **A folder can look empty and not be.** In the terminal, `rmdir` answers "Directory not empty"
  and `rm` "Node not empty" for a folder whose only contents are hidden from you.
- **A name can be taken by something you cannot see.** Moving something to that name fails with
  "Access denied for operation 'w'".
- **Copying a folder fails if it holds anything you cannot read**, with "Access denied for
  operation 'r'" naming the folder, rather than making a copy that is missing it.
- **Deleting a folder you may change with `rm -r` deletes everything in it**, including what you
  cannot see, as on a computer, where deleting needs only the right to change the folder.

If something behaves as though it holds more than you see, ask its owner or the administrator.

## When something goes differently

**There is no Access button.** You may not change the album, person or file. Ask its owner to give
you **Can edit**, or to share it for you.

**Someone you did not give Can edit changes the album.** They are an admin of a group the album is
shared with; for the administrator, `access-info` names them with `via: group-admin` and the group. Share it with a group
they are no admin of, or ask the administrator to change the group's admins.

**You cannot see a photo of your own, nor change it back.** You hid it, and hidden things are
hidden. Choose **Show hidden…** in the account menu: see [See it again](#see-it-again).

**Someone you shared with cannot see the album.** If you shared it with a group they joined
recently, they sign out and in again: group changes apply at the next sign-in. If they see the
album but miss some pictures, those have their own access (the pin), or live in another album
that is not shared with them.

**Access in the selection bar is greyed out.** The selection includes a picture linked in from
another album. Select only pictures that live in this album, or change the other album's sharing.

**There is no Share with a link part.** Links are made for albums only, not for a person, a
location, a camera, a device or a single photo.

**The person you sent a link to sees "This link no longer works".** The link expired or was
deleted, or the address was cut short when it was pasted. Look in the album's Access dialog: create
a link, or give the expired one a new time, and send it again.

**The link does not load for them at all.** The address points somewhere they cannot reach, such
as `localhost` or your home network. Open EiN at an address they can reach and copy the link
again, or ask the administrator to set EiN's public address.

**The person with the link sees the album as their own account sees it.** They were signed in when
they opened the link, and then their own access counts. If they sign out and open the link again,
it opens the album for them.

**EiN says "The browser would not copy the link: it is selected for you to copy."** Browsers allow
copying only on some pages, such as those over HTTPS. The address is selected: press
<kbd>Ctrl</kbd>+<kbd>C</kbd> (<kbd>⌘</kbd>+<kbd>C</kbd> on a Mac).

**The album still says Public after you chose Private.** It has a link. Choose **Delete link**
under **Share with a link**.

**There is no Visitors who are not signed in row.** Visitors may not browse this EiN. The
administrator turns that on; see [Accounts and groups](../admin/accounts.md). To show one album to
someone without an account, send a link instead.

**New albums start out private, or shared more widely, than you expected.** Check **Who has access to
what you create** under **Profile → Preferences**, and ask the administrator what the default
sharing is.

## From the terminal

The same can be done in EiN's terminal:

```bash
# in EiN's terminal
access-info '/archive/albums/Christmas at the cottage'         # who has access, and through what:
                                                              # owner, group, group-admin, …
share-link create '/archive/albums/Christmas at the cottage'  # a link for 30 days
share-link list                                               # the links you made
share-link remove 3f9a0c1d2e4b5a69                            # turn one off, by its id
album create '/archive/albums/Christmas 1998' --name 'Christmas 1998' --access private
```

`share-link create` prints the end of the address, what it opens and until when; put your EiN's
address in front of it:

```text
/s/q7Rk2mWx9TbN4vLc8HsJ3d  opens /archive/albums/Christmas at the cottage until 2026-11-24T10:12:00.000Z
```

The `share-` commands are EiN's own and work on any node; `album` comes with the Archive. The
reference has every option: [`access-info`](../reference/commands-core.md#access-info),
[`share-link`](../reference/commands-core.md#share-link),
[`access-set`](../reference/commands-core.md#access-set) and
[`album`](../archive/commands.md#album). [Permissions in depth](../admin/permissions.md)
explains `chmod`, `chown` and `acl`, which the dialog sets for you.

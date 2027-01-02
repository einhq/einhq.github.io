# People and faces

EiN finds the faces in your photos and videos and the voices in your recordings, and groups the ones that belong to the same person. This page is for everyone in the family who names those people, corrects what recognition got wrong, and browses a person's pictures.

## How faces become people

You do not have to tag anyone for recognition to start. Every photo, and frames sampled through every video, is searched for faces as it arrives, and every face that is found goes through the same three-way decision:

1. **It joins a person** when it looks enough like faces of that person in other photos, and the comparison clearly favours that one person over everyone else: most of the likeness the face finds must be theirs. That person may be named or still unidentified. Faces you named count for more in that comparison than faces recognition placed itself, so one wrong guess does not pull in the next, and a face joins someone with a name only when it looks like one of the faces you said are them, and a face less than 40 px across joins nobody, since it is too small to tell anyone by. Faces change with the years, a child's fastest, so the time between the photos matters: in photos taken at most two years apart a slightly fainter likeness is enough, and faces from long ago count for less. Photos without a date are compared without it.
2. **It starts an unidentified person** when it matches nobody, but is clear and large enough to be worth treating as someone new. That person gets a placeholder name such as `Unknown 4XK9QM` and waits on the [Unidentified](#name-the-people-recognition-found) tab of the People page for someone to say who it is.
3. **It stays unknown** when it is too small or too unsure to join or start anyone. In the viewer its box reads **Unidentified**, and it is listed with the faces nobody has named, where you can say who it is or that it is not a person. One under 40 px across, or so blurred or turned away that the detector is less than 85 % sure of it, is shown only while you [edit the faces](#name-a-face-in-the-viewer) of the picture, until somebody is named on it.

A face in full profile, turned more than 80° from the camera, is found and named as any other, and it joins a person it clearly looks like. It never decides who another face is, and it starts nobody by itself: seen from the side, people look too much like each other. An earlier version left these faces out, so after the update EiN looks through your older photos for them once, [by itself](../admin/updating.md) some thousands each hour while the media service has nothing else to do. In a large archive that takes days. Your names and boxes stay as they are, and a profile you have already drawn a box around gets no second one.

The next photo of the same stranger finds the first one, sees that it already belongs to an unidentified person, and joins that person instead of starting another. So when you name an unidentified person you name every face in the group at once, and new pictures of them join the named person by themselves from then on.

A face is decided once, when it is found, so faces found before you had named many of a person stay unidentified though they would be matched today. The faces an earlier version missed though somebody they match had a name are put right by themselves [after the update](../admin/updating.md#repairs-after-an-update). For the others, [`face-rematch`](commands.md#face-rematch) in the [shell](../shell/terminal.md) decides them again, by the face settings as they are now: it says how many would join somebody with a name, and `face-rematch --apply` puts them there. What you decided yourself stays.

The same goes for the unidentified people an earlier version started from a blur, a hand or an ornament: EiN takes them away by itself after the update, and leaves their faces unknown, where they may still join somebody. After you raise the setting yourself, [`person-prune`](commands.md#person-prune) says how many unidentified people have no face the detector is at least 95% sure of, the [setting](#when-something-goes-differently) for starting a person, and `person-prune --apply` takes them away. Nobody with a name goes, nor anyone with a voice, with a face you placed yourself, or with a face in a trash or, unless hidden things show, in a hidden photo.

Two faces in the same photo are never made the same person automatically, and nobody is recognised in a photo taken before they were born: once a person has a birth date, a look-alike in an older photo, such as an older brother or sister, is somebody else. Voices work the same way across recordings and the sound of videos: a voice that matches nobody starts an unidentified person when it speaks for at least 10 seconds in all in one recording, and two voices in one recording are never made the same person. In a video, a face seen speaking in step with a voice counts as evidence of who is speaking.

A face in a photo or video that is [hidden](../guide/access.md#hide-something-from-your-own-sign-in) decides nothing outside it: no other face, a camera's included, is recognised by it, and it starts no unidentified person. It can still join someone recognised from other photos, which only those who see the hidden photo see, and you can name it yourself while hidden things show. Once the photo is shown again, its faces count like any others, and one that matched nobody can start an unidentified person. The voices in a hidden recording or video are treated the same way.

![A detected face with three outcomes: it joins a person it clearly matches, named or not, when it is at least 40 px across; it starts an unidentified person when it matches nobody but is clear and at least 48 px across; or it stays unknown, marked Unidentified; below them the actions a person can take: Name or Add to someone, Split off as someone new or Move to…, and Not a person or Not a face](../diagrams/faces.svg "Recognition decides on its own, and anything a person decides afterwards is kept.")

The work is done by the [media service](../ems/index.md) on your own machine; no photo, face or voice is sent anywhere to be analysed. Without the media service no faces are found, and they are found once it runs again. After a large import it takes a while for every picture to be looked at; the **Status** reads **Catching up** until it is done (see [Health and status](../admin/monitoring.md)).

Faces are found in the pictures waiting in your [staging area](staging.md) too, before you file them into albums.

## Faces a camera sees

With the [Devices](../devices/index.md) module's cameras, the media service watches every
camera as it sends its picture, and the faces it sees go through the same decision as a photo's.
Within a second or so of someone coming into view, the face is compared with every face that
belongs to someone, and the camera's **Faces** log says who it is, or `unknown`; an
[automation](../automation/automations.md) of the [Automation](../automation/index.md) module can take that, such as an unknown face at the front door
at night. Once the person has gone, the clearest picture of their face is filed under the camera,
on its page in [Cameras](cameras.md#a-security-camera), where it joins a person, starts an
unidentified one, or stays unknown, as any photo's face does, beside a video clip of the visit. So someone the camera keeps seeing is
named once, on the Unidentified tab of the People page, and known from then on.

Every face every camera sees is looked at; there is no camera left out and nobody who is not
looked for. The pictures stay on your machine, as everything the media service does.

When an update of the media service brings other face models, EiN looks for the faces in every picture and video again by itself, after the new pictures waiting for theirs. Who they are is worked out in the same order: the faces and voices of new files first. Each face it finds again keeps the person it had, and a face a person named that the new models no longer find stays as a box with its name. Until a picture has had its turn, its faces keep their names but are not compared with any others, since two models' fingerprints of a face cannot be compared.

Voices are the same: when an update of the media service brings other models for who speaks when, EiN finds the voices in every recording again by itself, after the new recordings waiting for theirs. A voice someone named, or took off a person, passes that on to the new voice it shares the most speech with, and recognition decides the others again. One the new models hear nobody in, or hear together with a voice named for someone else, stays as a voice of its own with its name and the times it spoke, as a face does. A line of a transcript you [gave somebody](viewer.md#who-says-a-line) stays theirs.

## The People page

Open **People** in the sidebar, under **Browse**. It has the three tabs that [every page of things](../guide/interface.md#start-cards-and-list) has, and a fourth, **Unidentified**, for the people nobody has named yet.

![The People page on its Start tab: a header with "19 people · 469 unidentified", the Start, Cards, List and Unidentified tabs, a filter box and the "Family first" sort, above shelves of portraits, each with a name, a relation and years](../../assets/shots/people.webp "Your own family first, then whose birthday comes next; the Unidentified tab has the people still waiting for a name.")

**Start** has these shelves, each when there is someone for it:

| Shelf                                                               | Who is on it                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Your family**                                                     | You and your closest family: your partner, children and their partners, parents, siblings, grandchildren and their partners, and grandparents, then your siblings' partners, children and grandchildren, with the partners of those. It is there when your account is linked to a person who is in the archive |
| **Birthdays coming up**                                             | Those with a birthday in the next 45 days, the nearest first, with the day and what they turn: the living up to 100 years old who are in your family or have a portrait                                                                                                                                        |
| **Most pictured**                                                   | The 16 people in the most pictures                                                                                                                                                                                                                                                                             |
| **Born before 1940**, **Born 1940 to 1969** and **Born since 1970** | The others with a portrait, the eldest first                                                                                                                                                                                                                                                                   |

**Cards** has a card for everyone with a portrait: **Your family** first and then **Everyone else** by name, and under them, by name, those **Without a portrait**. **List** has everyone by name.

- Each card shows the person's portrait, their name, what they are to you when they are close family, and when they lived, or their full name when that is not known. As the pointer crosses the portrait it goes through their life, from the first picture of them to the last, with the year of each. What they are to you is written in the **Archive language** ([`CFG_LANGUAGE`](../reference/settings.md#cfg_language)): in Swedish a grandmother is _mormor_ or _farmor_, and a niece _brorsdotter_ or _systerdotter_. Click a card to open the [person's page](#a-persons-page).
- The header counts the named people and those nobody has named yet (**19 people · 469 unidentified**). The filter box (**Filter people…**) matches the name, the full name and the birth name as you type, so someone who took another surname at marriage is found by the one they were born with too.
- **Unidentified** has the people recognition found but nobody has named yet. The tab is there only when there are some.
- **Sort** orders the cards and the list: **Family first** (the default), **Name (A-Z)** and **Name (Z-A)**. Without a family to put first, it is by name. Your choice is remembered in this browser. A name that starts with `?`, a placeholder for someone known only from a family record, sorts after the real names.

When nobody has been named yet, the page says **No people yet** and "Face recognition finds people in the pictures; name them under Unidentified, or add someone here." with a **New person** button.

You can also find a person from the search box in the top bar, or with `@` and their name on the Search, Media, Year and Map pages; see [Search and the finder](search.md).

## Name the people recognition found

Open the **Unidentified** tab on the People page, or the address `/people?tab=unidentified`.

![The People page on its Unidentified tab: the header "19 people · 469 unidentified" with "Most found" and "Any count", and cards that each show one large face, up to three small ones, a badge such as "6 FACES" and a "Who is this?" box](../../assets/shots/people-unknown.webp "Each card is one person recognition put together; typing a name in its box names every face in it.")

Its cards are the faces and voices recognized as the same person, when nobody has said who they are. **N unidentified** under the page's title says how many there are in all, and goes down as you name them.

- **Sort** offers **Most found** (the default) and **Newest**.
- **Found** shows only people found at least so many times: **Any count**, **2+ times**, **5+ times**, **10+ times** or **50+ times**. A face and a recording the voice is heard in count one time each.
- Each card shows one large glimpse and up to three small ones: the best faces first, then round play buttons that play the voice's longest turn. A voice heard in a video shows the video in its button: the moment the person speaks, those moments one after another while the pointer rests on it, and what is on screen as you listen. The badges say **N faces** and **heard in N** (recordings). A face or recording on a file in a trash is left out of both, and of the glimpses, until the file is restored, and so is one on a file you cannot see, such as [private media](../guide/access.md#hide-something-from-your-own-sign-in) while its group is off. A person with nothing left that you see has no card.
- **Load more (N of M)** at the foot fetches the next cards.

Both choices are kept in the address, so a link opens the same view.

To name someone from their card:

1. Click in the card's **Who is this?** box and type the name, for example `Ruby Wrenfield`. Once you type, the box lists the matching people who already have a name, the best match first: the name exactly as typed, then names holding every typed word whole, then names where a typed word only starts or is inside a word (`Johan` in `Johansson`). A match in someone's full or birth name comes after the same match in the name they go by. Each is listed with their picture, and with their full name in brackets when it says more, such as **Ruby Wrenfield (Ruby Anne Wrenfield)**, so two people of the same name are told apart.
2. Press <kbd>Enter</kbd>. Clicking one of the listed people only puts their name in the box, so
   nothing is saved until you press <kbd>Enter</kbd>; one picked with the arrow keys and
   <kbd>Enter</kbd> is saved at once. While it is saved, the box shows a spinner and the card fades
   in and out until it leaves the page.

What happens depends on the name:

- **A new name** first asks **A new person?** ("Nobody is called Ruby Wrenfield yet. Make a new person by that name?"); **Make Ruby Wrenfield**, or <kbd>Enter</kbd>, goes on, **Cancel** or <kbd>Esc</kbd> takes you back to the box. Then it names the person. They move to the People page with every face and voice they hold, and a message says **Named Ruby Wrenfield**.
- **The name of someone who already exists** adds the faces and voices to that person instead of making a second one, and the message says **Added to Ruby Wrenfield**. The name must match exactly, apart from capital letters, so pick it from the list rather than typing it differently.

Faces in photos taken before the person you add them to was born stay where they were, since they must be somebody else. A yellow message says so, for example **2 faces stayed: their photos were taken before Ruby Wrenfield was born (2018-04-18)**, and the card stays on the page with those faces; **Added to Ruby Wrenfield** is shown as well only when something else did move. When the birth date or the photos' dates are wrong, press **Move anyway** in the message, or correct the date and add them again. The same goes for **Move to…**, **Someone I know**, and giving a face in the viewer to someone.

> [!TIP]
> Before you name a card you are unsure of, open it. A card shows at most four glimpses; the [review](#look-at-everything-before-you-decide) shows every face and recording, which is where you notice that two people were put together.

When nobody is waiting, the page says "Nobody unidentified. Everyone recognized so far has a name." With a **Found** filter on, it says, for example, "Nobody unidentified found 5 or more times."

## Look at everything before you decide

Click a card, anywhere but its name box and its tick box, to open the review. Its title is the placeholder name, with the **N faces** and **heard in N** badges beside it.

- At the top, the **Who is this?** box ("A new name, or someone you already have") works like the card's. Its button reads **Name**, or **Add to &lt;name&gt;** when the name is someone who already exists. **Not a person** beside it is described in [Say what is not a person](#say-what-is-not-a-person).
- **Faces** shows every face of this person. Click a face to see the photo it came from, large, over the review, with a box around every face in it and that face's box marked; its arrows, or <kbd>←</kbd> and <kbd>→</kbd>, step through the photos of the faces shown. The link beside the dialog's title opens the photo in the lightbox in a new tab. **Load more (N of M)** fetches more when there are many.
- **Voice** ("heard in N recordings") shows a tile for each recording the voice is heard in. The round button plays the voice's longest turn there, with the video's frames in it for a video, and **Open in the lightbox** opens the recording at that moment; the review steps aside while the viewer is open and is back as you left it when you close it. **Pick all** picks every recording.

To pick faces or recordings, tick the box in their corner. Once something is picked, a click on a face picks it too instead of opening its photo; <kbd>Shift</kbd>+click picks a range, and <kbd>Ctrl</kbd>+<kbd>A</kbd> (<kbd>⌘</kbd>+<kbd>A</kbd> on a Mac) picks everything shown. <kbd>Esc</kbd> closes an open photo first, then clears what is picked, then closes the review.

The review has its own address, `/people?tab=unidentified&person=<id>`, so you can send it to a relative who may know who it is.

### Take some faces out (Split off, Move to…)

When the review shows faces of more than one person, pick the ones that do not belong. A bar appears with **N faces picked** and these actions:

| Action                       | Dialog                                                         | What it does                                                                                                                      |
| ---------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Split off as someone new** | **Split off N faces?** → **Split off**                         | The picked faces and recordings become a new unidentified person of their own, for you to name afterwards or add to someone.      |
| **Move to…**                 | **Move N faces to someone?**, then **Who they are** → **Move** | They move to the named person you pick, and count as decided by a human, so no later pass moves them again.                       |
| **Not a person**             | **N faces: not a person?** → **Unassign and lock**             | They lose their identity and are locked, so recognition leaves them alone. Nothing is deleted.                                    |
| **Not a face, delete**       | **Delete N faces?** → **Delete**                               | Their boxes are deleted from the photos, for what is not a face at all. It cannot be undone; the photos themselves are untouched. |
| **Clear**                    |                                                                | Unpicks everything.                                                                                                               |

When you have picked everything the person holds, **Split off as someone new** and **Move to…** are greyed out, with the note "That is everything they have. To give all of it to someone, name them or add them to someone above instead. Not a person removes them." **Not a face, delete** takes faces only: it is greyed out while a recording is picked.

### Group similar faces

Recognition sometimes joins two people through one weak resemblance, and four glimpses on a card will not show it. With three faces or more, the review has an **Adjust group threshold** switch beside **Faces** (and with three recordings or more, one beside **Voice**):

1. Turn on **Adjust group threshold**. EiN compares every face of this person with every other ("Comparing every face against every other"), once.
2. Drag the **How alike** slider. The faces are laid out in groups, **Largest group** first, then **Group 2** and onward, each with its number of faces. The slider starts where the comparison suggests the groups part.
3. Tick a group's box to pick all of it, then use **Split off as someone new**, **Move to…** or **Not a person** as above.

Only the 30 largest groups are shown; the rest are counted under them ("Move the slider left to bring them up here."). A box someone drew by hand has nothing to compare and is in no group.

## Fold several unidentified people into one

Recognition often splits one person into a large group and a few small ones. To join them:

1. On the **Unidentified** tab, tick the box in the corner of each card. Once one is ticked, a plain click on a card ticks it too; <kbd>Ctrl</kbd>+<kbd>A</kbd> ticks every loaded card and <kbd>Esc</kbd> clears.
2. In the bar at the bottom, press **Merge**. It needs two cards or more.
3. The dialog **Merge N into one person?** names the one that survives: the card with the most faces, or the older one when two have as many. "&lt;name&gt; survives with all N faces. It keeps its own entry and stays unidentified — name it afterwards." It lists the others with their faces.
4. Press **Merge**. The other entries are removed, and their faces are marked as decided by a human, so no later pass undoes it.
5. Name the person that is left, from its card or its review.

The Web UI merges only unidentified people. To fold one named person into another, for example a second Ruby made by a typo, use `person-merge` in the [terminal](../shell/terminal.md): faces, voices, events, relations, homes, measurements, comments, files and every other link move to the person you keep, and the other is removed. Their cover moves too when the person you keep has none. Links, faces and voices in folders you cannot open follow too: they are counted in the answer, which does not say where they are. What lies in a [trash](../guide/profile.md#the-trash) follows as well, so a photo or folder restored later names the person you kept. `--dry-run` shows what would move without changing anything.

```bash
# in EiN's terminal
person-merge --dry-run /archive/people/Ruby_Wrenfeld /archive/people/Ruby_Wrenfield
person-merge /archive/people/Ruby_Wrenfeld /archive/people/Ruby_Wrenfield
```

A person has one home at each place. When both have lived at the same one and their dates differ, the merge is refused and names it: correct the dates with `person-set-home --update`, or pass `--force` to go by those of the person you keep. The merge is refused in the same way, before anything has moved, when you may not write in the folder something would go to. What you may not read, such as somebody's private comment, moves too, but is not counted. What both measured under the same name, such as `weight`, stays two series: the one that moves becomes `weight-2`.

The last path is the person who stays. Faces in photos taken before that person was born stay on the other, which is then kept; `--before-birth` moves them too. That goes for faces you cannot see as well, and the answer says how many there are. Such a face on a photo in a trash does not keep the other person: without `--before-birth` it is left without a name. `person-check /archive/people` lists the faces already on someone in a photo taken before their birth. See [`person-merge`](commands.md#person-merge) in the command reference.

## Say what is not a person

A poster, a statue, a doll, a pattern in the wallpaper or the back of a head can all be taken for a face. Saying so keeps recognition from trying again:

- **Several cards at once:** tick them on the **Unidentified** tab and press **Not a person** in the bar.
- **One person:** press **Not a person** at the top of their review.

The dialog (**Not a person?**, or **N: not a person?** for several) says what happens: every face and recording they hold loses its identity and is locked, so recognition leaves it alone from now on, and the entry is removed. "The photos and recordings themselves are untouched." Confirm with **Not a person**.

- **Some faces of one person:** pick them in the review and press **Not a person** in the bar under it. The dialog (**N faces: not a person?**) locks only those, and the person keeps the rest. Confirm with **Unassign and lock**.
- **What is not a face at all:** pick it in the review and press **Not a face, delete** in the same bar, then **Delete**. The box is deleted from its photo, as the bin does in the [viewer](viewer.md), and an unidentified person left with nothing goes too. A deleted box is not remembered: if faces are detected in that photo again, it can be found again. **Not a person** keeps it, locked, so that it stays away.

For faces wrongly given to someone who already has a name, use **Not a face** on their [Faces tab](#correct-a-persons-faces).

## Name a face in the viewer

You can also name people while you look at a picture. The [viewer](viewer.md) describes it fully; in short:

- Press <kbd>f</kbd>, or choose **Pin faces** in the **More** (⋮) menu, to show every face box with its name. Hovering a box, or a name in the details panel, lights up the other.
- With the faces pinned, click a named box to open that person's page. Click the name of an unidentified person's box, or their row in the details panel (a crop of their face and their placeholder name), to open [**Who is this?**](viewer.md#who-is-this) over the viewer. Its name box is the review's: type someone who already has a name to add the faces to them, or a new name to name the person. The people you named lately and those in the album are shown under it as faces; clicking one saves at once.
- For a person of several faces, its switch says whether your answer is for **All** their faces or **This face only**. **See all … faces** opens their review. Without the right to change the picture, the click opens the review itself.
- On a computer, **Edit faces** on the toolbar, or <kbd>e</kbd> with the faces shown, lets you press the name on a face, or select its box and press the name there ("Change who this is"). The same **Who is this?** opens, for this face only when it has a name or its box is selected: type someone who already has a name to move the face to them, or a new name to make the face a new person of that name. Beside it are **Someone new** (a new unidentified person, for you to name now or later), for a face recognition found **Let recognition decide** (matched again against everyone except the person it is on now), and **Not a person**.
- In **Edit faces** you can also drag a new box around a face recognition missed. **Who is this?** opens as you let go of the mouse button, for you to name it; **Someone new** keeps it unidentified for now, and **Cancel** removes the box again. A box drawn by hand names the person in that picture, but is not used to recognise them in others. Two boxes on one face, such as an imported one beside recognition's, become one with **Merge into this** in the middle of the box to keep; see [Merge two boxes of the same face](viewer.md#merge-two-boxes-of-the-same-face).

**Edit faces** is offered on a computer, on photos you may change.

## Create a person by hand

Someone who is in no picture yet, a great-grandparent for the family tree for example, can be added by hand:

1. Open **Create** (the plus in the top bar) and choose **Person**, or press **New person** on an empty People page.
2. In **Create Person**, fill in **Name** (required), and whatever else you know: the dialog has the same fields as [**Edit person**](#edit-a-person). The **Access** tab says who will see the person; left alone, they are shared as people usually are.
3. Press **Create**. The new person's page opens.

Look on the People page first, so that you do not add someone who is already there: the dialog does not look for someone of the same name. The [address](#a-persons-address) of the new page is made from the name, and if a person already has that address the dialog shows an error instead; give the new person a name that tells the two apart.

Later faces only join a person through faces that already belong to them, so a person made by hand gets pictures once you give them a face: add an unidentified person to them by typing their name, or move faces to them with **Move to…**, **Someone I know**, or by typing their name for a face in the viewer.

## A person's page

Click a person on the People page, a name in the viewer, or a person in search results.

![Peggy Wrenfield's page: her cover picture, the names "Peggy Wrenfield" and "Margaret Wrenfield", "1934 – 2021 · died aged 86" and "37 photos · 1956–2020", an Edit button, the tabs Timeline, Info, Media, Faces, Heard in, Family and Homes, and the Timeline tab listing her death, a move and albums by year](../../assets/shots/person.webp "The header places a person in time; the tabs hold everything else.")

The header shows:

- their cover picture and name, the full name under it, and "Born as &lt;birth name&gt;" when that is different;
- a life line: "1934 – 2021 · died aged 86" for someone who has died, "Born 1958 · 68" for someone living. A `~` before the age means it is approximate, because the birth date has no day or is uncertain; an uncertain year reads "~1890", "before 1900" or "after 1900" (see [Uncertain dates](#uncertain-dates));
- where they live now, linking to the location, their contact details (not on a phone; the Info tab lists them), and how many photos they are in, over which years ("34 photos · 1968–2025");
- allergies, marked with a warning sign, their labels, and the description.

If you may change the person, the header has **Upload** and **Edit**, and under ⋮ **Add event**, **Split faces…** (administrators only) and **Move to trash**. The **Access** tab of the **Edit** dialog shares the person's page and what hangs off it, not the photos they are in; see [Access](../guide/access.md). **Move to trash** returns you to the People page with "&lt;name&gt; moved to the trash" and **Undo**.

| Tab          | What it shows                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Timeline** | Their life by year, the latest first: birth and death, events with the sources they were read from, moves, partnerships, their children's births, and the albums they appear in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Info**     | Everything recorded about them: **Person** (Name, Full name, Born as, Gender, Born, Died, Age or Age at death, each of their details, such as Occupation, and Photos), **Contact**, **Allergies**, **Homes** with the years, **Family** (each relative by role), **About**, **Comments** (as in the viewer's [details panel](viewer.md#the-details-panel): everyone who sees the person reads them, and if you may change the person you write one and delete your own) and **Sources**, the files that describe them, where **Add** keeps a document of your own with them (see [Keep documents about a person](family.md#keep-documents-about-a-person) and [Bring in a family tree from a GEDCOM file](family.md#bring-in-a-family-tree-from-a-gedcom-file)). |
| **Media**    | Every photo and video they are in, newest first, with the time rail at the side for jumping through the years.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Faces**    | Every face of theirs, as a grid of crops. See [Correct a person's faces](#correct-a-persons-faces).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Heard in** | Every recording they speak in. See [Recordings a person is heard in](#recordings-a-person-is-heard-in).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Family**   | The family tree. See [Family tree, events and homes](family.md).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Homes**    | Where they have lived, with the years. See [Family tree, events and homes](family.md).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Files**    | The files kept with them, as the [Nodes](../concepts/nodes.md) page lists a folder. Shown once there are any. See [Keep files with a person](#keep-files-with-a-person).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

The open tab is kept in the address (`?tab=faces`, `?tab=voices` and so on), so you can link straight to it.

When there is nothing to show, the Timeline says "Nothing recorded for &lt;name&gt; yet. Add an event to record something.", and the Media tab "No photos of &lt;name&gt; yet. They appear here once tagged, or once a detected face is assigned to them."

### Keep files with a person

If you may change the person, drop files or folders from your computer anywhere on their page, or press **Upload** in the header. Folders keep what is in them. The files are kept in `files` under the person, for example `/archive/people/Ruby_Wrenfield/files`, and the page opens its **Files** tab when they have arrived. Whoever may see the person sees them.

On the **Files** tab you open, rename, move and delete them as on the [Nodes](../concepts/nodes.md) page. Files dropped while a folder is open there go into that folder. The tab is gone again when the last file is.

A document that says something about the person, such as a church record an event's source names, or one that is about several people, is better kept as a source: see [Keep documents about a person](family.md#keep-documents-about-a-person).

### Select pictures on the Media tab

On the **Media** tab you can select pictures as in an album. If you may change the person, **Set as cover** in the selection bar makes the one selected picture their cover; **Set time** changes the capture time of pictures you may change (see [Dates and places of pictures](dates-places.md)).

On a phone, the tabs show only their icons, except the one that is open, and the header's buttons fold into ⋮.

![Helen Okafor's page on a phone: her picture across the top, "Born 1958 · 68", Crouch End and "40 photos · 1968–2025", a row with the Timeline tab and six tab icons, and her timeline of albums by year](../../assets/shots/phone-person.webp "On a phone the same page fits one column; the tab icons are in the same order as on a computer.")

## Your picture and the person you are

An account's picture is the person in the archive that it is linked to. Helen Okafor's account, for example, can be
linked to her page among the **People**, and then:

- your picture in the top bar and on your profile is her cover photo;
- the account menu has **Me** above **Favourites**, which opens her page;
- **News** on **Home** shows her picture beside the albums you add;
- her picture is beside your name on the comments you write on a picture;
- an event or note you add to an album starts with her under **Written by**;
- staging uses her homes to tell a trip from days at home when it suggests albums; see
  [Sorting in staging](staging.md).

Without a link, the picture is the initials of the account's name ([Your profile](../guide/profile.md#your-picture-and-the-person-you-are)).

There is no button to link an account to a person. An administrator makes the link in the terminal
with `user set-person`, giving the account and the person. For the account `helen` and the person
whose page is at `/people/Helen_Okafor`:

```bash
# in EiN's terminal, as the administrator
user set-person helen /archive/people/Helen_Okafor
```

Helen sees her picture and **Me** the next time her page loads. Running it again with another
person moves the link; a person can be linked to one account only, and the command refuses one that
another account already has. `user set-person helen --none` takes the link away again; removing a
link never removes the person it points at.

The link is a softlink named `person` in the account's folder under `/etc/users`, so
`ls -l /etc/users/helen/person` shows it, and `JSON_OUTPUT=1 user-list` gives each account's as
`personPath`.

## Correct a person's faces

The **Faces** tab shows every face assigned to the person, as crops in a grid, newest first under a heading for each month. Click a crop to open the photo it came from in the viewer; the arrows step through the photos in the order of the grid. With more than a hundred or so faces from different months, a time slider stands at the side, as on the **Media** tab: drag it to go straight to another month or year. While there are more faces than are loaded, a note says "N of M loaded", and more load as you scroll up or down. Selecting covers the faces loaded, and going to a date that is not loaded starts the list again there.

![Helen Okafor's Faces tab: crops of her face in rows by month, November 2026, December 2025 and June 2023, under her header with Edit and the tabs](../../assets/shots/faces.webp "A wrong face stands out among the right ones; select it and say who it really is.")

Select faces as you select pictures in an album: hover a crop and tick its box, <kbd>Shift</kbd>+click for a range, or long-press on a phone. The selection bar then offers:

- **Download**: the selected crops, as one zip named "&lt;name&gt; faces" when there are several.
- **Set as cover**: makes the one selected crop the person's picture.
- **Not &lt;name&gt;**: takes the faces off this person.
- **Is &lt;name&gt;**: only in the **Doubtful** view, described below.

**Not &lt;name&gt;** opens the dialog **Not &lt;name&gt;?**, with the number of faces under its title and four choices:

| Choice                                   | What happens                                                                                                                                                               |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Let recognition decide** (the default) | Each face is matched again against everyone except this person. It joins whoever it looks like, or becomes a new unidentified person. It is never put back on this person. |
| **Someone I know**                       | The faces move to the person you pick under **Who it is**.                                                                                                                 |
| **One new unidentified person**          | All the faces are the same person, not yet named. Name them later from the unidentified list.                                                                              |
| **Not a face**                           | They lose their identity and are locked, so recognition leaves them alone from now on.                                                                                     |

Press **Move**, or **Unassign and lock** for **Not a face**. After **Let recognition decide**, a short report (**Faces moved**) says where the faces went, for example "2 faces matched to Peggy Wrenfield", "3 faces became unidentified people" or "1 face left unassigned — too small or unclear to start a new person". Press **Done**.

If a face that was the person's cover leaves them, they get a new cover from their remaining faces.

### Doubtful faces

Somebody who is not sure a face is the person can mark it as doubtful in the viewer (see
[People in the picture](viewer.md#people-in-the-picture)), or with the
[`face-doubt`](commands.md#face-doubt) command. The face stays the person's until somebody answers.

When a person has doubtful faces, the Faces tab shows a switch: **All faces** or **Doubtful (N)**, "Faces somebody is not sure of, or that look more like somebody else". Each doubtful crop is badged with who marked it, for example "asked by peggy".

1. Choose **Doubtful (N)**.
2. Select the faces that are someone else and press **Not &lt;name&gt;**.
3. Select the faces that are right and press **Is &lt;name&gt;**. They stay, as a person's decision.

When none are left, the tab says "No doubtful faces of &lt;name&gt; left."

## Recordings a person is heard in

The **Heard in** tab lists, under "Heard in N recordings", a tile for each recording the person speaks in, those they speak most in first. The round button on a tile plays their longest turn in that recording; for a video it shows the video's frames of that turn. Hovering the name shows the recording's date and how long they speak in it ("speaks 1:42 in it"), and **Open in the lightbox** opens the recording at their turn.

To take a recording off the person, tick its tile and press **Not this person (N)**. Their voice in it loses its identity and is locked, so recognition does not give it back. Nothing asks first. To say whose voice it is instead, open the recording and correct it in [the viewer](viewer.md#a-person-who-is-heard).

If the person speaks in no recording, the tab says "Not heard in any recording yet." Naming a voice in a transcript, and seeing who speaks when, is in [the viewer](viewer.md).

## Split a person who is really two

Naming an unidentified person approves every face in it. If it turns out to have held two people, an administrator can take them apart with **Split faces…** under ⋮ on the person's page. The dialog **Split &lt;name&gt;** compares the person's faces with each other, more strictly than recognition did.

1. Drag the **Similarity** slider until the people come apart; the badge says how many groups there are. **One group**, **Split in two**, **Suggested** and **Split off all but the largest** are shortcuts.
2. For each group, choose **Keep**, **Split off** (a new unidentified person; not offered for a group of one face), **Merge into…** (pick a named person) or **Not a person**. Every group starts on **Keep**.
3. Click a face to see the photo it came from, over the dialog, with that face's box marked among the others; its arrows then step through that group, which is the way to check that the same person keeps turning up.
4. Read the summary at the foot, for example "40 faces stay · 1 new unidentified person", and press **Apply to N groups**.

At least one group has to stay: moving all of them is a rename, not a split. Only the 30 largest groups get a card; the smaller ones stay as they are. A box drawn by hand has nothing to compare and stays where it is.

## Edit a person

Press **Edit** on the person's page to open **Edit person**. Its **Access** tab says who sees the person; **Details** has the fields below. Leave an optional field empty to remove it.

| Field                   | What to enter                                                                                                                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Name**                | The name shown everywhere. Required.                                                                                                                                                                                            |
| **Full name**           | Their whole name, shown under the name.                                                                                                                                                                                         |
| **Birth name**          | The name they were born with, shown as "Born as".                                                                                                                                                                               |
| **Gender**              | **Female**, **Male**, **Other** or **Unknown**.                                                                                                                                                                                 |
| **Born**, **Died**      | A year, a month or a day: `1934`, `1934-05` or `1934-05-20`, and beside it **On**, or **About**, **Before** or **After** when the date is uncertain. Without a day, their age is shown as approximate.                          |
| **Contact information** | **Add contact** adds a row with a **Type** (for example "Email, phone, address…") and the **Details**. An e-mail address becomes a link that writes to it, and a phone number one that calls it.                                |
| **Details**             | Facts about them that are not events. **Add detail** adds a row with a **Name** (for example "Occupation, title, religion…") and its **Value**, such as Occupation and Farmer. Each is shown on the Info tab, under **Person**. |
| **Allergies**           | Shown with a warning sign in the header.                                                                                                                                                                                        |
| **Description**         | Free text, with Markdown.                                                                                                                                                                                                       |
| **Labels**              | Words to find the person by. A space starts the next label.                                                                                                                                                                     |

Press **Save**. If something is missing, the dialog says "a name is needed" "each contact needs both a type and details" or "each detail needs both a name and a value". Events, parents, partners, children and homes are not in this dialog; see [Family tree, events and homes](family.md).

### Uncertain dates

Old records often say only roughly when something happened. Beside **Born**, **Died** and an
event's **Date**, choose how sure the date is:

| Choice     | Means                     | Shown as      |
| ---------- | ------------------------- | ------------- |
| **On**     | it happened then          | `1890`        |
| **About**  | around then, give or take | `~1890`       |
| **Before** | at the latest then        | `before 1900` |
| **After**  | at the earliest then      | `after 1900`  |

An uncertain date is placed on the timeline at its year, under "about", "before" or "after", and
the header and the **Info** tab show it as above; a card in the family tree, short of room, writes
`<1900` and `>1900`. It makes no birthday or memorial on the Home page, since the day is not known.
An age worked out from a date **About** a year is shown with a `~`; a birth or death only
**Before** or **After** a year gives no age at all. Typing a new date in **Edit person** keeps the
choice beside it; in the terminal, `person-update --born` alone makes the date exact, and
`--born-qualifier about` (or `before`, `after`) qualifies it.

### A person's address

A person's page, and their folder under `/archive/people`, are named after them: Helen Okafor is
`Helen_Okafor`, and a second person of the same name `Helen_Okafor-2`. When you change the **Name** in
**Edit person**, the address follows, and so does everything that refers to the person: the photos they
are in or took, their relatives, homes, cameras and account. [Addresses](index.md#addresses) has the
whole rule, and how to give someone an address of your own choosing.

## Cover pictures

A named person without a cover gets one by themselves: the crop of one of their own faces. Faces someone named or confirmed come first, then photos where they are the only face, then clear faces looking into the camera, then the largest. A cover you choose yourself, with **Set as cover** on the Faces or Media tab, is never replaced by another pick. A cover is replaced only when it no longer works: the picture is gone, or it is the crop of a face that has since been taken off the person, because their card would then show somebody else.

## What EiN keeps of your decisions

Recognition only decides about faces nobody has decided about. Anything a person says is kept, and no later automatic pass undoes it:

| You                                                           | Afterwards                                                                                    |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Name an unidentified person                                   | Their faces count as named by a human. New faces that look like them join them by themselves. |
| Add someone to an existing person, or **Merge**               | The faces are marked as decided by a human.                                                   |
| **Move to…**, **Someone I know**                              | The faces stay with the person you picked.                                                    |
| **Split off as someone new**, **One new unidentified person** | The faces stay together as the new person.                                                    |
| **Not a person**, **Not a face**, **Not this person**         | The faces and voices are locked without a name.                                               |
| **Let recognition decide**                                    | The faces are never matched back to the person you took them from.                            |
| **Is &lt;name&gt;**, **Yes** to **Is this &lt;name&gt;?**     | The faces are marked as decided by a human, and the doubt goes.                               |
| **Set as cover**                                              | Your cover stays, as long as the picture is there and the face is still theirs.               |

Changing the recognition settings does not touch these decisions either.

## When something goes differently

**No faces are found at all.** Recognition needs the media service. Ask your administrator to check the **Status**; see [The media service](../ems/index.md).

**A face in a photo has no box.** Faces that are very small, blurred or turned far away are not kept. Draw a box around it with **Edit faces** in the viewer, as described in [Name a face in the viewer](#name-a-face-in-the-viewer).

**One person is spread over many unidentified cards.** Tick the cards and [merge them](#fold-several-unidentified-people-into-one), or type the same name into each card's box.

**An unidentified person holds two people.** Open the review and use [Group similar faces](#group-similar-faces). For a named person, an administrator uses [Split faces…](#split-a-person-who-is-really-two).

**A person has someone else's faces.** Open their **Faces** tab, select the wrong ones and press **Not &lt;name&gt;**.

**A person's card shows more pictures than their page.** The card counts faces and voices, so each recording the person is heard in counts too.

**An action fails.** The reason appears in red under the bar or in the dialog. A change you are not allowed to make, to a picture or a person you may only view, is refused; ask whoever owns it, or your administrator.

**Recognition is too eager or too cautious.** An administrator can tune it under **Settings → System**, in the groups **Faces** and **Voices**. Changes apply to faces and voices decided from then on.

| Setting                                                                                  | Default     | What it decides                                                                                                                  |
| ---------------------------------------------------------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Face match threshold**                                                                 | 0.55        | How similar two faces must be before one is attached to a known person. Higher makes fewer wrong matches and more unknown faces. |
| **Face winner margin**                                                                   | 1.2         | How far the leading person must outweigh the runner-up. Higher leaves close calls unknown.                                       |
| **Confidence to start a new person from a face**                                         | 0.95        | How sure the detector must be before a face that matches nobody starts a new person.                                             |
| **Size to start a new person from a face (px)**                                          | 48          | How large such a face must be: its shorter side, in pixels of the displayed photo.                                               |
| **Minimum face confidence**, **Minimum face size (px)**, **Maximum head turn (degrees)** | 0.7, 24, 80 | Which detections are kept as faces at all.                                                                                       |
| **Speech to start a new person (seconds)**                                               | 10          | How long a voice that matches nobody must speak in one recording, in all, before it starts a new person.                         |

Every setting is described in the reference, under [Faces](../reference/settings.md#faces) and [Voices](../reference/settings.md#voices).

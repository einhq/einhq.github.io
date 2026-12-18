# Accounts and groups

This page is for the administrator who gives people accounts in EiN and puts them in groups. It
covers the **Users**, **Groups** and **Permissions** tabs of **Settings**, the built-in accounts
and groups, how to let a second person administer, and the same work in the terminal.

What a group may see and change is decided by the sharing of each folder, and with the Archive of each album, not here.
[Access](../guide/access.md) shows how to share with a group, and
[Permissions in depth](permissions.md) explains owners, groups and modes.

## Where accounts are managed

Choose **Settings** under **System** in the sidebar. The **Users**, **Groups** and **Permissions**
tabs are there only while you act as the administrator; anyone else sees **Modules**, and a
group's admin also **Groups**, with the groups they are an admin of (see
[A group's admins](#a-groups-admins)).

On **Users** and **Groups**, nothing opens over the page. The list is on the left; pick an entry
and its panel opens beside it, where each change is made as you make it. The button beside the
list's filter makes a new entry: **New user** on Users, **New group** on Groups. On a wide screen
the list and the panel fill the window side by side and each scrolls on its own. On a phone or in a
narrow window they take turns: the panel has **All users** or **All groups** above it, and the
browser's Back button returns to the list too.

The open entry is part of the address, such as `/settings?tab=users&user=helen`, so you can
bookmark an account or send the link to another administrator.

## The accounts and groups EiN starts with

EiN makes these at its first start, and none can be deleted. The two accounts are marked
**Administrator** and **Guest** in their panels, and each of the groups **Built in**.

| Account | Title         | What it is                                                                                                                                                                                                                                                                                                                                                |
| ------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `admin` | Administrator | The administrator. It cannot be disabled or deleted. Its first password is the one you chose at the install, or one `setup.sh` made, kept as `INITIAL_ADMIN_PASSWORD` in `~/ein/.env` and printed at the end of each run until you delete that line; [First steps](../start/first-steps.md#sign-in-and-change-the-admin-password) shows how to change it. |
| `guest` | Guest         | Who a visitor browses as when **Visitors may browse** is on. It has no password, cannot be given one, and its groups give it nothing.                                                                                                                                                                                                                     |

| Group   | Title                     | What it is for                                                                                                                                                            |
| ------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `admin` | Administrators            | The `admin` account's own group, as `root`'s is on Linux. Being in it does not make anyone an administrator and gives no write to the system's own folders and settings.  |
| `users` | Users                     | Every account that signs in belongs to it, without being added, unless you take it out. Sharing with `users` shares with everyone who has an account.                     |
| `ssh`   | SSH users                 | Its members may use `ssh`, `scp` and `ssh-copy-id` to reach other machines from EiN. See [Reaching other machines](../shell/remote.md).                                   |
| `sudo`  | Administrators on request | Its members may act as the administrator for one sign-in, after entering their own password again. See [Let a second person administer](#let-a-second-person-administer). |
| `guest` | Guests                    | The `guest` account's own group. What this group may see, visitors may see.                                                                                               |

EiN also makes the group `devices` (**Devices**) at every start when it is missing: its members make,
rename and forget the devices under `/dev` ([Devices and their keys](devices.md)). It is not built
in, and starts empty.

Besides these, every account made on the Users tab or with `user-create` gets a group of its own,
named like the account: Helen Okafor's account `helen` has the group `helen`. These are its
personal group.

## Create an account

1. Open **Settings → Users** and choose the **New user** button beside the filter.
2. Type the person's **Name**, such as Helen Okafor.
3. **E-mail** is optional. With one, the person can sign in with it instead of the username. No
   two accounts can have the same address, and EiN sends no e-mail to it.
4. Check **Username**. It is suggested from the name (`helen`) until you type one. It is lower
   case, holds only letters, digits and `.` `_` `-`, starts with a letter or `_`. It cannot be
   the name of an existing account or group. You can [change it later](#username).
5. Type a **Password** and **Repeat** it, or leave both empty to set the password later. An
   account without a password cannot sign in.
6. Under **Groups**, **Users** is ticked and greyed: everyone who signs in is in it. The groups
   set as the default for new users are ticked already (see
   [What new accounts start with](#what-new-accounts-start-with)). Tick or untick the others.
7. Choose **Create user**.

EiN says "Created helen." and opens the new account. The account has a home folder,
`/home/helen`, which holds the person's own things, such as their preferences and, with the Archive installed, what
they upload to staging, and a personal group `helen`.

While something is missing, **Create user** says why under it: "Choose a username", "Already
taken", "Repeat the password" or "The passwords do not match". If the account was made but its
password could not be set, the account opens with the reason in its **Password** section; set the
password there.

![Settings → Users with the Administrator account open: its Profile, and Groups with Administrators ticked and greyed as its primary group, and Users ticked as a box you may untick](../../assets/shots/settings-users.webp "Each account opens in a panel beside the list, where every change is made in place")

## Change an account

Pick the account in the list. Its panel shows its picture, display name, username and uid, and
badges for its state: **Administrator**, **Guest**, **Disabled**, **Needs a password** or
**Signed in now**. Below are its sections, each saved on its own.

### Profile

**Display name**, **E-mail** and **Description**, saved with **Save profile**. The display name is
how the account is named to others; the person can change their own name and description too, on
their profile (see [Your profile](../guide/profile.md#change-your-name-and-description)). Only an
administrator sets the e-mail address. Empty the field and save to remove it. **Save profile** stays
greyed out while **Display name** is empty: every account has a name.

The account's picture is not set here: with the [Archive](../archive/index.md) installed, it is the
cover photo of the person in the archive that the account is linked to. [Your picture and the person you are](../guide/profile.md#your-picture-and-the-person-you-are)
shows how to make that link in the terminal.

### Username

Type a new username and choose **Rename**. It follows the same rules as a new account's, and no
account or group may have it. From then on the person signs in with it; their password, SSH keys and e-mail address
are as before. Everything they own and made stays theirs, what is shared with them stays shared,
and these take the new name with them:

- their home folder, such as `/home/helen`, with every link in EiN to something in it;
- their personal group, and their place in other groups;
- the settings that name them, such as the default owner.

Renaming signs them out everywhere, so tell them the new name. Addresses kept outside EiN that go
through their home folder, such as an SFTP program's bookmark, need the new name too. The built-in
`admin` and `guest` keep theirs.

### Groups

A box per group: tick to put the person in, untick to take them out. Each box saves as you click
it. **Users** is ticked for everyone who signs in; unticking it takes the account out of what is
shared with everyone with an account, which is what an account for a screen wants (see
[Show a dashboard on a screen](../dashboard/screens.md)). Some boxes are ticked and greyed, with the
reason beside them:

- **primary group**, or **their own group, primary**: the account's primary group, which it
  leaves only when its primary group is changed.

Other people's personal groups are listed only while this account is in one.

**Primary group** is a group the person is always in. It does not decide the group of what they
create: a new file or folder takes the group of the folder it is created in, whoever creates it. It
is used where nothing else names a group, such as what they create as shared when
[`CFG_DEFAULT_ACCESS_GROUP`](../reference/settings.md#cfg_default_access_group) is empty. It starts as
the personal group. You can pick any shared group instead.

> [!NOTE]
> Group changes apply the next time the person signs in. Until then they keep the groups they
> signed in with, and the section says so when they are signed in now. To make a change apply at
> once, sign them out everywhere with **Disable sign-in** and then **Enable sign-in**.

### Password

Type a **New password**, **Repeat** it, and choose **Set password**. **Password set** appears
beside it. Their current password stops working at once, in the browser, over SSH and SFTP and
over WebDAV, and they are signed out wherever they were signed in: browsers, terminals, SSH
connections and the app. Setting your own password signs you out everywhere but where you set it. A
program using [WebDAV](../guide/webdav.md), such as a phone's backup app, sends the password with
every request, so it needs the new one at once.

EiN has no rules for passwords: it takes any password that is not empty. It sends no e-mail, so it
has no "forgot password" of its own, and cannot make someone choose a new password at their next
sign-in. When someone has forgotten theirs, or has never had one, send them a
[sign-in link](#sign-in-link) to choose their own. Or set one here and ask them to change it on
their profile's **Security** tab (see [Change your password](../guide/profile.md#change-your-password)).

An account marked `mustResetPassword` has no usable password. It shows **Needs a password**, and
cannot sign in by any means, an SSH key included, until a password is set, here or with a sign-in
link; setting it clears the mark.

### Sign-in link

A link the person opens to choose their own password. It also shows them their username, which
they may not know, such as an account you made for them, or one brought over from another system.

1. Choose **Make a sign-in link**. The link appears, an address on this EiN that ends in `/invite/`
   and a long code, with when it expires: in 7 days.
2. Click the link to copy it, and send it to the person however you like: a message, a mail of your
   own, a note. EiN sends nothing itself.
3. They open it, see their username, and choose a password, which signs them out wherever the
   account was signed in and signs them in
   ([Sign in with a link](../guide/interface.md#sign-in-with-a-link) shows their side).

The link works once: choosing a password with it spends it, and the section is empty again. Until
then, anyone who has the link can choose the account's password, so send it only to the person.
**Make a new link** replaces it, and the old one stops working; **Turn off** takes it away. A
disabled account gets no link: choose **Enable sign-in** first, and a link made before it was
disabled works again once it is enabled, if it has not expired. In the terminal,
`user-invite <username> --new --days 30` makes one that works longer, up to 90 days.

### Sign-in and removal

**Signed in now** lists where the person is signed in: **In the browser**, **Over SSH** or **In a
terminal**, each with the address it comes from and since when. Earlier sign-ins, failed ones
included, are on the Status page's [Activity tab](monitoring.md#the-activity-tab).

**Disable sign-in** signs them out everywhere at once, ends what they have running, and keeps them
out of the browser, SSH, SFTP and WebDAV alike. Nothing they own is changed, but a home folder with
nothing in it but empty folders, as someone who never used EiN leaves it, is removed: a disabled
account then leaves nothing behind. The button then reads **Enable sign-in**, which lets them sign
in again with their password and makes their home folder again, empty, if it was removed. A disabled account is
hidden from the Users list until you switch on **Show disabled users** at the foot of the list,
which is there only while some account is disabled.

The `admin` account has neither button: "The administrator can't be disabled or deleted." The
`guest` account's panel shows only what it is for.

## Delete an account

1. Open the account and choose **Delete account…** under **Sign-in and removal**.
2. Read what will happen. Deleting the account removes its home folder and everything in it: the
   person's preferences, their staging with the Archive, and anything else they kept there.
3. Pick who takes over everything they own elsewhere, such as folders and files, and with the Archive
   albums and pictures.
   The administrator is picked to start with.
4. Choose **Delete** followed by the username, such as **Delete helen**.

EiN ends the person's sessions, says how many items passed to whom, and returns to the list. Their
personal group goes too, unless someone else is in it; then it stays, and EiN says so.

Their name stays on what they made: their comments and the albums and pictures they added still say
who it was, though there is no account any more and the username is free for someone else. EiN keeps these names in
`/etc/former-users.yaml`, which the administrator can edit; take an entry out to forget a name, and
its number is shown instead.

> [!WARNING]
> There is no undo, and deleted home folders do not go to the trash. If you only want to keep
> someone out, use **Disable sign-in** instead. Only a [backup](data.md#back-up-ein) of the whole
> EiN, taken before, brings it back, and restoring it brings back everything else as it was then
> too; back up before you delete an account whose home folder holds anything you want to keep, such
> as pictures still unsorted in the Archive's staging.

## Create and change groups

A group is a set of accounts to share with. If everyone with an account is family, the built-in
`users` group covers them and you need no other. Make a group when only some accounts should see
something, such as a `family` group when friends also have accounts.

1. Open **Settings → Groups** and choose the **New group** button beside the filter.
2. Type a **Name**, such as `family`. It is how commands and settings name the group, follows the
   same rules as a username. You can change it later in the group's panel.
3. Type a **Title**, such as Family, and a **Description** if you like. The title is what people
   see where things are shared with the group.
4. Tick the **Members**. Each sees everything shared with the group. This is optional; you can add
   anyone later, here or on their own page.
5. Choose **Create group**. EiN says "Created family." and opens it.

The Groups list shows each group's title and name, and up to four of its members' faces with a
count of the rest. `users` reads **Everyone**. Personal groups are hidden until you switch on
**Show personal groups** at the foot of the list, which is there only when there are some.

In a group's panel:

- **Profile** changes its **Title** and **Description**, saved with **Save profile**.
- **Name** changes what commands and settings call the group: type the new one and choose **Rename**.
  Its shared home moves with it, its members stay, and what is shared with it stays shared.
  Built-in groups keep their names, and a personal group is renamed with its account.
- **Members** has a box per account: tick to add, untick to remove. Whoever you tick sees everything
  shared with the group, from their next sign-in. Beside each member is **Member** or **Admin**,
  a menu that changes it (see [A group's admins](#a-groups-admins)); `admin` and `guest` have
  neither. Someone whose primary group it is stays ticked and greyed, and cannot be an admin; the
  panel links to their page, where their primary group is changed.
  An account that no longer exists but is still linked shows as **no longer an account**, ready to
  untick. In `users` every account is ticked without being added; unticking one takes it out of
  what is shared with everyone with an account.
- Built-in groups say what they are for at the top, and "Built-in groups can't be deleted."
- **Shared home** gives the group a folder of its own; see below. Built-in groups other than
  `users` and personal groups have no such section.

![Settings → Groups with Administrators open: the built-in groups in the list, the Built in badge, the group's Profile and its Members](../../assets/shots/settings-groups.webp "Built-in groups say what they are for; the Users group shows Everyone instead of faces")

### A group's shared home

A group can have a shared home, `/groups/<group>`: a folder its members share and nobody else
sees, where they keep what the group has in common and where modules keep the group's things.
`users` has one from the start, `/groups/users`, so everyone with an account shares one folder.

To give a group a home, open it and switch on **Shared home**. The switch then shows where the
folder is, such as `/groups/family`. Everything put in it, however deep, belongs to the group:
every member can read, change and remove it, and anyone who leaves the group stops seeing it.

Switching **Shared home** off moves the folder, with everything in it, to your trash, from where
**Restore** brings it back. `users` stays without one once you have switched its home off. A group
a module is [kept to](modules.md#keep-a-module-to-some-groups) gets a new home the next time the
module is set up, since its home holds the module's sidebar entries.

### Delete a group

1. Open the group and choose **Delete group…** under **Delete**.
2. Pick the group that takes over what this one owns. **Administrators** is picked to start with.
3. Choose **Delete** followed by the group's name, such as **Delete family**.

A group with a shared home says so in the confirmation: its home goes to your trash.

Nobody loses their account. Accounts whose primary group it was go back to their own groups, and
grants that named the group on folders, or on albums with the Archive, are dropped, so its members lose what they could
see only through it.

### A group's admins

A member of a group is a **member** or an **admin**. Admins see what the group sees, like any
member, and also:

- **edit what is shared with the group**: wherever the group may view something, through the
  folder's own group or an entry naming it, its admins may change it as if it were shared with
  **Can edit**. Nothing is added to the albums: taking the role away takes the editing with it.
- **add and remove the group's members and name its admins**, without being an administrator. A
  group's admin never takes the role from the group's last admin, their own included, and never
  puts `guest` in the group; you can.

So one `family` group is enough where you would otherwise make a second group, such as
`family-editors`, and add it to every album to let a few people edit.

What the administrator owns is never edited through the role: the system's folders, a group's
membership among them, and anything you keep as `admin`. To let a group's admins edit an album you
own, give it to one of them (`chown`, or **Owner** on its permissions).

Some groups' membership stays yours whoever their admins are: `admin`, `users`, `guest`, `ssh`,
`sudo`, `devices`, and every group a module is [kept to](modules.md#keep-a-module-to-some-groups).
Their admins edit what is shared with them, but only you change who is in them. Only you name an
admin of `users`, who then edits everything shared with every account; nobody is an admin of
`admin` or `guest`.

Name an admin in **Settings → Groups**: open the group and choose **Admin** in the menu beside the
member, or **Member** to take the role away. A user's own page marks the groups they are an admin of
under **Groups**. The terminal does the same:

```bash
# in EiN's terminal, as the administrator or one of the group's admins
group-add-member family helen --admin   # in the group, as an admin; on a member, makes them one
group-set-role family helen member      # still in the group, no longer an admin
group-set-role family peggy admin
group-members family                    # each member, with member or admin
group-info family                       # its admins, and whether you may change who is in it
```

Like the groups themselves, the editing the role gives applies the next time the person signs in.
Changing who is in the group, and naming admins, stop at once when the role is taken away.

A group's admin who is no administrator finds their groups under **Settings → Groups** too, once
they sign in after being named: the tab lists only the groups they are an admin of, and a group's
panel shows its members alone, with **You are its admin**. They tick and untick members and set
**Member** or **Admin** as you do. The last admin is greyed, marked **the last admin**. In a group
whose membership stays yours, the boxes are greyed and the panel says so.

### Private groups

A **private group** is off in every sign-in until one of its members turns it on with their
password. What its members give to it stays out of sight while it is off, their own sight
included: someone showing pictures to the family from their own account turns it off, or never
turns it on, and what they made private does not show. [Access](../guide/access.md#hide-something-from-your-own-sign-in)
shows how a member hides something in one.

Make one for each person who wants it, named after them, such as `helen-private`, with that person
as its only member. On their account in **Settings → Users**, under **Groups**, **Make a private
group** does both in one click, for an account in no private group yet. **New group** in
**Settings → Groups** has **Off at sign-in** for any other, and a group's page has a **Private**
section whose switch turns it on or off. The list marks each private group **Off at sign-in**, and
an account's **Groups** list says "off at sign-in" beside it.

From the terminal:

```bash
# in EiN's terminal, as the administrator
group-create helen-private --private
group-add-member helen-private helen
group-update family --private        # an existing group; --no-private makes it ordinary again
```

A group made private leaves its members' sign-ins at once, open ones included; made ordinary again,
it is on in them at once. A share link that shows things as one of them, and a page shown on a
screen, never have a private group on: a group made private leaves them too. A group made at boot, `devices`, a group a module is
[kept to](modules.md#keep-a-module-to-some-groups) and anyone's primary group cannot be private:
each would take something its members are given out of every sign-in. `group-info`,
`group-list` and `user-groups` mark private groups.

A member turns theirs on with **Show helen-private…** in the account menu under their picture, which
asks for their password again, as [admin mode](#let-a-second-person-administer) does, and turns it
off with **Hide helen-private**, which does not. In a terminal it is `group-use`:

```bash
# in EiN's terminal, as a member
group-use                              # your private groups, each on or off
group-use helen-private                # on in this terminal, after your password
group-use --session helen-private      # on in this sign-in: every page and terminal of it
group-use --off --session helen-private
```

Run in a page's terminal, `--session` loads that page again once it is done, as the account menu
does, and turning a group off loads the browser's other tabs again too.

It stays on until it is turned off, which needs no password, the person signs out, or they leave
the group. Off is at once, and ends what was started with it on: off in one terminal, the commands
running there with it are stopped, jobs in the background included; off for the sign-in, every
page and terminal of it stops seeing what the group holds, the commands its terminals run with the
group are stopped, and a download, a video playing or a live connection to a stream or socket that
only the group let it read is cut off. Signing the browser out cuts those off too. A group's admins who are its
members keep their role in it while it is on. The [access log](monitoring.md#the-activity-tab) records each time a
private group is turned on, and each failed try.

What a private group cannot do:

- An administrator, admin mode included, sees everything, private media too.
- Work EiN does for someone in the background, such as sorting their inbox, sees what they see with
  their private groups off.

## What new accounts start with

The **Permissions** tab has three cards. Each says in a sentence what its saved values come to, and
each setting on it is saved on its own with **Save change**, as on the **System** tab. A value
changed here is marked **Set here**, and **Restore inherited value** clears it again.

| Card          | Setting                                                                                       | What it decides                                                                                                                                                           | Default                      |
| ------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| **New users** | **Groups** ([`CFG_DEFAULT_USER_GROUPS`](../reference/settings.md#cfg_default_user_groups))    | The groups ticked on the New user form, besides the account's own. Empty means none.                                                                                      | `users`                      |
| **Visitors**  | **Visitors may browse** ([`CFG_GUEST_BROWSING`](../reference/settings.md#cfg_guest_browsing)) | Whether someone who has not signed in browses as `guest`, seeing what is shared with visitors, instead of being asked to sign in.                                         | off                          |
| **Visitors**  | **Public address** ([`CFG_PUBLIC_URL`](../reference/settings.md#cfg_public_url))              | The address people outside reach EiN at, such as `https://ein.example.org`. A share link is made with it, so one copied on the home network opens elsewhere too.          | the address EiN is opened at |
| **Access**    | **Owner**, **Group**, **Permissions**                                                         | Who owns anything created as shared, such as a new album with the Archive, which group it is shared with, and what the owner, the group and everyone else may do with it. | creator, `users`, `0750`     |

How long a sign-in lasts is set on **Settings → System → Sign-in**, under **Set up**:
[Configuration](configuration.md#set-up-one-thing-at-a-time) lists it.

Leave **Visitors may browse** off for a family's own archive. With it off, someone who is not
signed in can only sign in or open a share link. [Access](../guide/access.md#visitors-who-are-not-signed-in)
explains what visitors see when it is on.

The **Access** card's settings are
[`CFG_DEFAULT_ACCESS_OWNER`](../reference/settings.md#cfg_default_access_owner),
[`CFG_DEFAULT_ACCESS_GROUP`](../reference/settings.md#cfg_default_access_group) and
[`CFG_DEFAULT_ACCESS_MODE`](../reference/settings.md#cfg_default_access_mode). They apply to what is
created after you change them; [First steps](../start/first-steps.md#decide-who-sees-what) suggests
values for common households, and [How new albums start out](../guide/access.md#how-new-albums-start-out)
shows how each person can narrow them.

![The Permissions tab: the New users, Visitors and Access cards, each with a sentence saying what its values come to](../../assets/shots/settings-permissions.webp "Each card says in plain words what new accounts, visitors and new albums get")

## Let a second person administer

Being in the `admin` group does not make anyone an administrator. To let someone you trust act as
the administrator, or to keep an everyday account for yourself, put that account in **Administrators
on request** (`sudo`):

1. Open their account in **Settings → Users**.
2. Under **Groups**, tick **Administrators on request**.
3. Ask them to reload the page. Membership of `sudo` counts at once, without signing in again.

They then have **Administer…** in the account menu under their picture. It asks for their own
password again: "Enter your password again to act as the administrator until you sign out or leave
admin mode." After **Administer**, the page reloads with the administrator's tabs and pages, an
orange ring and a shield on their picture, and **Leave admin mode** in the account menu in place of
**Administer…**. A wrong password answers "That is not your password."

In a terminal, `admin` does the same for that terminal alone, and `admin --off` ends it.
`user-elevate --session` acts for the whole sign-in, every page and terminal of it; run in a page's
terminal, it loads that page again, as **Administer** does.

Taking someone out of `sudo` ends their admin mode at once, in every page and terminal. Such a
person can also set a new password for `admin` if it is lost, so keep at least one account you
trust in `sudo`.

## Signing in and why it fails

People sign in with their username or their e-mail address, in the browser under **Username or
e-mail**, over SSH and SFTP (see [SSH and SFTP](../shell/ssh-sftp.md)), and over WebDAV (see
[WebDAV](../guide/webdav.md)). Their groups are read at that moment; a WebDAV program's are read
again within the hour.

A wrong password, an unknown username and an account without a password all fail the same way, so
the answer does not tell anyone which accounts exist. Only with the right password does EiN say
that an account is disabled.

After five failed attempts from one address, that address is held back for a while that doubles
with each further failure, up to 15 minutes, and the answer says how many seconds to wait. Failed
attempts at one account only slow it down; they never lock its owner out. Failures are forgotten
an hour after the last one.

## From the terminal

Every change on these tabs is a command, and the tabs run the same commands. They are for the
administrator, apart from reading lists, changing your own name and password, and what a group's
admins do in their group.

```bash
# in EiN's terminal, as the administrator
user-create helen --title='Helen Okafor' --email=helen@example.com --groups=users,family
user-passwd helen                    # asks for the new password after Password:
user-invite helen --new              # a sign-in link, /invite/<code>, for 7 days; --days 1 to 90
user-invite helen                    # show it again; --off takes it away
user-update helen --name='Helen Okafor' --description='Scans the family letters'
user-set-primary-group helen family
user-set-person helen /archive/people/helen-okafor   # with the Archive: her picture and Me; --none unlinks
user-rename peggy peggy.wren         # signs her out; her home becomes /home/peggy.wren
user-disable helen                   # signs her out everywhere and keeps her out
user-enable helen
user-delete helen --to=admin         # what she owned passes to admin
user-delete helen --unused           # only when nothing but her account names her; says what does

group-create family --title=Family --home   # --home: with a shared home, /groups/family
group-home family                    # give an existing group its shared home
group-home family --off              # move it to your trash
group-add-member family helen
group-add-member family helen --admin  # as an admin: see A group's admins
group-set-role family helen member     # or admin
group-remove-member family helen
group-remove-member users kitchen    # out of what is shared with every account, the accounts, logs and
                                     # System page included; add-member puts it back
group-update family --description='The Wrenfield household'
group-rename friends neighbours      # its home, if it has one, becomes /groups/neighbours
group-delete family --to=users       # --force when it is someone's primary group,
                                     # --remove-home when it has a shared home
```

A password on the command line shows in `ps` while the command runs, to you and to the
administrator, and can end up in the shell history. Give `-` in its place and the command reads it
from stdin instead, a line for each: `login helen -`, `user-elevate --password=-`,
`user-passwd helen --old-password=- --new-password=-` (the current password on the first line),
`user-invite-accept <code> --password=-`. The browser's pages sign in and set passwords this way.

To see who there is and who is signed in:

```bash
# in EiN's terminal
user-list                # every account, with uid and title; --inactive for the disabled ones
user-list --former       # deleted accounts whose names are kept for what they made
user-info helen
user-groups helen        # her groups, whether she is a member or an admin of each, and which are private
group-members family     # who is in it, each a member or an admin; for its members too
group-list --members     # every group, and who is linked into it
who                      # who is signed in, from where, and what they run
```

`user-create` without `--groups` uses [`CFG_DEFAULT_USER_GROUPS`](../reference/settings.md#cfg_default_user_groups);
`--groups=` with nothing after it adds the account to no group but its own. Without `--uid` or
`--gid`, `user-create` and `group-create` take a number no account or group has had, a deleted one
included, so a new account never shows as the maker of what a deleted one made. `user-delete` and
`group-delete` without `--to` hand what was owned to `admin`. `user-delete --unused` hands nothing
over: it deletes the account only when its home holds nothing but folders and nothing else in EiN
names it — nothing it owns, made or changed, no access given to it, nothing it did in the audit
trail, no sign-in in the access log, no share link showing things as it — and otherwise says which
of these there are, so an account someone never used can go without anything passing to anyone.
[Commands by task](../shell/commands.md) and the [core command reference](../reference/commands-core.md#user-create)
list every option.

## When something goes differently

| What you see                                                                         | What it means                                                                                                     | What to do                                                                         |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **Needs a password** on an account                                                   | It has no password, or is marked `mustResetPassword` until it is given one.                                       | Send a **Sign-in link**, or set one under **Password**.                            |
| Someone does not see a folder or album shared with a group you just put them in      | Group changes apply at the next sign-in.                                                                          | Ask them to sign out and in, or choose **Disable sign-in** and **Enable sign-in**. |
| **Create user** says "Already taken"                                                 | An account or a group has that name. Each account's personal group is named like it.                              | Choose another username.                                                           |
| "Another account has this address" under **E-mail**                                  | Two accounts cannot share an address.                                                                             | Use another address, or remove it from the other account.                          |
| `user create: '<name>' is the name of a built-in group`                              | The names `users`, `ssh` and `sudo` belong to built-in groups.                                                    | Choose another username.                                                           |
| `user update: a display name cannot be empty`                                        | Every account has a name.                                                                                         | Give `--name` a name, or leave it out to keep the one it has.                      |
| `group delete: cannot delete the built-in group '<name>'`                            | Built-in groups stay.                                                                                             | Nothing to do.                                                                     |
| `user passwd: the guest account cannot have a password`                              | `guest` never signs in.                                                                                           | Turn **Visitors may browse** on or off instead.                                    |
| `<name>: permission denied: only an administrator may run it`                        | The command is the administrator's.                                                                               | Choose **Administer…**, or type `admin` in that terminal, if you are in `sudo`.    |
| The `admin` password is lost                                                         | Nothing else keeps it.                                                                                            | A member of `sudo` sets a new one with `user-passwd admin`.                        |
| `only the administrator or an admin of '<group>' changes who is in it`               | You are not an admin of that group, or were until just now.                                                       | Ask one of its admins (`group-info <group>` names them) or the administrator.      |
| `who is in '<group>' is the administrator's to change, its admins' too`              | The group is built in, `devices`, or one a module is kept to.                                                     | Ask the administrator.                                                             |
| `'<name>' is the last admin of '<group>'`                                            | A group's admins never leave it without one.                                                                      | Name another admin first, or ask the administrator.                                |
| `group use: <name> is not in the group '<group>'`                                    | Only a private group's members turn it on.                                                                        | Ask the administrator to add them.                                                 |
| `group use: '<group>' is not a private group: it is on whenever its members sign in` | Ordinary groups are always on.                                                                                    | Nothing to do.                                                                     |
| `'<group>' cannot be private: …`                                                     | It is built in, `devices`, a group a module is kept to, or someone's primary group.                               | Make a group of its own for what should be private.                                |
| A group's admin cannot change an album shared with the group                         | The administrator owns it, or the group may not even view it, or they have not signed in again since being named. | Give the album to someone else, share it with the group, or sign in again.         |

## Related pages

- [First steps](../start/first-steps.md): accounts for a family, in order
- [Access](../guide/access.md): sharing albums with groups, people and links
- [Permissions in depth](permissions.md): owners, groups, modes and grants
- [Your profile, favourites and trash](../guide/profile.md): what each person changes themselves
- [SSH and SFTP](../shell/ssh-sftp.md): signing in from other machines with a password or key
- [Configuration](configuration.md): every other system setting

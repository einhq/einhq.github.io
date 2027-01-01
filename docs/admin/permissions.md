# Permissions in depth

Every node in EiN has an owner, a group, mode bits and, when it needs one, an access list. This
page is for administrators, and for anyone who wants to see what the **Access** dialog writes: how
EiN decides who may read, change and pass through a node, what a new node starts with, and how to
read and change it all from the terminal.

The **Access** dialog sets all of this without numbers, and [Access](../guide/access.md) explains
it for everyone in the family. Accounts and groups themselves are made on
[Accounts and groups](accounts.md).

The examples use albums such as `/archive/albums/Summer 1987`, which exist with the
[Archive](../archive/index.md) installed. The commands and rules are core's, and work the same on
any node, such as a folder under `/home`.

## The four parts of a node's access

Like a file on Linux, every node carries:

| Part        | What it is                                                                                  | Shown as               |
| ----------- | ------------------------------------------------------------------------------------------- | ---------------------- |
| Owner       | One account, by its uid. Usually whoever created the node.                                  | `helen`                |
| Group       | One group, by its gid. Usually the group of the folder it was created in.                   | `users`                |
| Mode        | Read, write and execute, once for the owner, once for the group and once for everyone else. | `rwxr-x---`, or `0750` |
| Access list | Further users and groups, each with its own read, write and execute. Optional.              | `group:family:rwx`     |

What the three letters allow on a node:

| Bit         | On a node                                                | On a folder, album or anything with children  |
| ----------- | -------------------------------------------------------- | --------------------------------------------- |
| `r` read    | See its bytes and attributes.                            | See what it holds; listing takes `r` and `x`. |
| `w` write   | Change it, its attributes, its mode and its access list. | Add to it and remove from it (with `x`).      |
| `x` execute | —                                                        | Pass through it to what lies below.           |

Any node can hold children here, so the folder column applies to folders and files alike, and with
the Archive to albums, people and locations: a photo holds its thumbnails and metadata as children.

### How EiN decides

EiN asks, in this order, and stops at the first yes:

0. Is the node [hidden](#hidden-nodes), and does your sign-in not show hidden things? Then no,
   whoever you are.
1. Are you an administrator? Then yes, always.
2. Is this a write, and are you not signed in? Then no, whatever the bits say.
3. Are you the owner, and do the owner's bits allow it?
4. Is the node's group one of your groups, and do the group's bits allow it?
5. Do everyone else's bits allow it?
6. Does an entry in the access list name you or one of your groups, and allow it?
7. Is this a write, does the administrator not own the node, and are you an admin of a group the
   node's group bits or an access-list entry let read? Then yes.

Every step after the first can only grant. Unlike Linux, being the owner does not shut you out of
what the other bits give: a node at `0074` still lets its owner read it. The access list adds people
and never takes anyone away; there is no entry that denies.

### Hidden nodes

A node may be **hidden**: the bit above the others (`access-set --hide`, `0o10000`). A sign-in sees
it only once it shows hidden things with its password (`hidden on`), and then by the steps above as
any other node; until then step 0 refuses it, to its owner and an administrator in admin mode too.
A hidden folder hides everything under it, whatever those nodes are themselves, so a hidden album's
photos are out of reach through it. EiN's own work sees hidden nodes; a share link, a visitor, a
page shown on a screen and a sign-in showing things as a group never do.

The hidden bit is the owner's, like the owner's own bits: only the owner or an administrator hides
a node or shows it again (`--unhide`), and showing it takes seeing it first. Any other change keeps
each node's own bit: `chmod`, `access-set --mode` or `--reference` over a folder leave what is
hidden in it hidden, and `access-set --pinned-below` passes hidden nodes over. `access-info` says
`"hidden": true` of it, and its list of who has access says who sees it once they show hidden
things. In the Web UI the **Hidden** switch in the Access dialog and **Hide** in an album's
selection bar set it, apart from **Make private**, which leaves a node its owner's alone (`0700`);
see [Hide something from your own sign-in](../guide/access.md#hide-something-from-your-own-sign-in).

> [!NOTE]
> Write on a node is enough to change its group's and everyone else's bits and its access list. That
> is why anyone the **Access** dialog says can edit may also change who a node is shared with. The
> owner's own bits, [the sticky bit](#the-sticky-bit) and the [hidden bit](#hidden-nodes) stay the owner's, and changing the owner is
> the administrator's; see [Change the owner and the group](#change-the-owner-and-the-group).

## Who you are to EiN

| Who                                          | uid                                  | Groups                                                    | What is special                                                                                                                                                              |
| -------------------------------------------- | ------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The administrator, `admin`                   | `0`                                  | `admin` (`0`), `users`                                    | Passes every check.                                                                                                                                                          |
| An account, such as `helen`                  | its own                              | its own group, `users`, and every group it is a member of | —                                                                                                                                                                            |
| A member of `sudo` who chose **Administer…** | its own                              | as above                                                  | Passes every check until the sign-in ends or they leave admin mode.                                                                                                          |
| An account showing things as a group         | its own                              | as above, but only that group counts                      | Reads only what that group alone and the account both may (`show-as`, or `--session` for the sign-in, which only the password ends); writes nothing but a device's controls. |
| The guest, `guest`                           | `1001`                               | `guest` (`1001`)                                          | Never writes. Whoever opens EiN without signing in.                                                                                                                          |
| A share link                                 | one of its own, from `1073741824` up | none                                                      | Never writes; its entries stop granting when the link expires.                                                                                                               |

A few rules follow from how groups are read:

- **Every signed-in person is in `users`** (gid `1002`). Sharing with `users`, which the dialog calls
  **Everyone with an account**, shares with all of them.
- **A member is someone with a membership link.** `group-add-member family jon` puts a link named
  `jon` to `/etc/users/jon` in `/etc/groups/family/users`. Anything else placed there makes nobody a
  member.
- **An admin is a member with a second link.** `group-add-member family jon --admin` also puts a
  link named `jon` in `/etc/groups/family/admins`. Both folders are the administrator's, `0750`
  with the group's gid: its members read who is in it, and nobody but the administrator changes
  them, its admins included, who go through `group-add-member`, `group-set-role` and
  `group-remove-member`. See [A group's admins](accounts.md#a-groups-admins).
- **Groups are read when someone signs in.** A person added to or taken out of a group keeps the
  groups they signed in with until they sign in again, and so with being named or no longer an
  admin; `user-whoami` shows both as `gids` and `adminGids`. Two things count at
  once: taking someone out of `sudo` ends their admin mode, and taking them out of any group closes
  the live connections, such as to a game's server, that only the group let them open.
- **Hidden things are hidden at sign-in.** A sign-in shows them only after its password
  (`hidden on`, for one terminal or with `--session` for the whole sign-in); `user-whoami` says
  `seesHidden`. Hiding them again reaches every open page, terminal, running command, download and
  connection of the sign-in at once. See [Hidden things](accounts.md#hidden-things).
- **Being in the `admin` group makes nobody an administrator.** It is the administrator's own group,
  as root's is on Linux, and gives no write to the system's folders. To let someone act as the
  administrator when they need to, add them to `sudo`; see [Accounts and groups](accounts.md).

To see who you are:

```bash
# in EiN's terminal
user-whoami
user-groups helen
```

## See a node's permissions

### In the Web UI

1. Open **Nodes** under **System** in the sidebar.
2. Go to the node. The **Mode**, **Owner** and **Group** columns show its access; a lock in place of
   the arrow means you may not list what it holds.
3. Choose **Properties** in the node's context menu, or press <kbd>Alt</kbd>+<kbd>Enter</kbd>.

![The Nodes page at /archive/people/Peggy_Wrenfield: folders cameras, children, events, homes and partners, each rwxrwx--x+, owned by admin, group users, and a link to her cover picture; the tool pane shows Peggy Wrenfield's picture with her mode, owner and group](../../assets/shots/nodes.webp "The Nodes page shows every node's mode, owner and group, and the properties dialog changes them.")

The properties dialog has three tabs:

- **General** shows the node's **Mode** as a number and as a grid of **Owner**, **Group** and
  **Other** against `r`, `w` and `x`, with **Owner** and **Group** pickers. **Apply** saves them,
  and stays off when you may not change the node.
- **Attributes** lists the node's attributes.
- **Access** is the **Access** dialog's own body: owner, grants, visitors and links in words.

### In the terminal

```bash
# in EiN's terminal
ls -l '/archive/albums/Christmas at the cottage'     # mode, owner and group of what it holds
stat '/archive/albums/Christmas at the cottage'      # the node itself: type, mode, owner, times
acl '/archive/albums/Christmas at the cottage'       # owner, group, bits and access list
access-info '/archive/albums/Christmas at the cottage' # the Access dialog's view, as YAML
```

In `ls -l` a `+` after the mode, as in `rwxr-x---+`, says the node has an access list. `acl` prints
the bits and the list in the shape `getfacl` uses:

```text
# node: /archive/albums/Christmas at the cottage
# owner: helen (1003)
# group: users (1002)
user::rwx
group::r-x
other::---
group:family:rwx
user:jon:r-x
link:1073741825:r-x
```

A `link:` line is a share link's entry, by its uid; `share-link list <path>` says which link it is.
`access-info` also lists the photos below a folder that have their own access, its links, and, for
an administrator, everyone who has access and through what.

## Change the mode

`chmod` takes a mode as four octal digits or as symbolic clauses:

```bash
# in EiN's terminal
chmod 0750 '/archive/albums/Christmas at the cottage'
chmod g+w '/archive/albums/Christmas at the cottage'
chmod u=rwx,g=rx,o-rwx '/archive/albums/Christmas at the cottage'
chmod -r o-rw /archive                 # the whole subtree; each node keeps its other bits
```

| Form               | Meaning                                                                 |
| ------------------ | ----------------------------------------------------------------------- |
| `0750`, `750`      | Set all nine bits. The same mode on every node of a recursive change.   |
| `1777`             | A leading `1` sets the sticky bit too; see below.                       |
| `u`, `g`, `o`, `a` | Owner, group, everyone else, all three. No letter means all three.      |
| `+`, `-`, `=`      | Add these bits, take them away, or set exactly these; `o=` clears them. |
| `r`, `w`, `x`, `t` | The bits, `t` the sticky bit. Clauses are joined with commas.           |

A symbolic mode is worked out from each node's own mode, as coreutils' `chmod -R` does, so
`chmod -r o-rw` clears only those bits and leaves every node's other bits as they were. EiN has no
setuid or setgid bit and no `X`: a mode with a leading `2` to `7` is refused, and an SFTP client's
setuid and setgid bits are dropped.

Only a node's owner or an administrator changes the owner's bits or the sticky bit. Anyone else who
may change the node is refused with `Access denied for operation 'change the owner's bits'`, so
someone you let edit a photo cannot take your own access to it away. In a recursive change by
someone else, each node below the one they named keeps its owner's bits and sticky bit and takes
the rest of the mode, so an editor's change reaches everyone's pictures in an album.

### The sticky bit

A folder with the sticky bit is one people may add to without being able to remove what others
keep private there, like `/tmp` on Linux. Writing the folder is not enough to remove a node in it,
move it away or replace it by a move: only the node's owner, the folder's owner, an administrator
or someone who may change the node itself may. So a shared album that every member may change, any
of them may also delete, and one its owner keeps to themselves, only its owner. (On Linux, being
able to change the node is not enough; here it already lets you rename it and change everything in
it.) A folder that is itself sticky, such as each folder directly under `/archive`, only its owner,
the folder's owner or an administrator may remove: members change it to add to it.

In a sticky folder everyone may write, such as `/tmp`, what is created is its creator's alone:
mode `0700`, in their own group, with no access list, until they change it. `ls -l` shows the bit
as a `t` in the last place (`rwxrwxrwt`), or a `T` when everyone else has no `x`. `/tmp`,
`/archive` and the folders directly under `/archive` have it; `chmod +t <folder>` gives it to
another.

`-r` applies the change to the whole subtree (see
[What a recursive change does](#what-a-recursive-change-does)); `-L` changes a softlink itself
rather than what it points to.

## Change the owner and the group

```bash
# in EiN's terminal
chown jon '/archive/albums/Summer 1987'           # owner only (administrator)
chown jon:family '/archive/albums/Summer 1987'    # owner and group (administrator)
chown :family '/archive/albums/Summer 1987'       # group only
chown -r :family '/archive/albums/Summer 1987'    # group of the whole subtree
```

The owner and group are written `user:group` (or `user.group`), by name or by number, and either
half may be left out. The rules are Linux's:

- **Only an administrator gives a node to another user.** Anyone else is refused with
  `Access denied for operation 'change uid'`.
- **Anyone else may move a node only into a group they are in**, and needs write on it. Another
  group is refused with `Access denied for operation 'change gid'`.

Without these rules someone could make what they wrote look like someone else's, or file it in a
group they do not belong to. The owners of accounts, groups and sign-in sessions are the
administrator's alone to change.

## Grant more people with an access list

The mode names one group. An access list adds as many users and groups as you need, each with its
own bits:

```bash
# in EiN's terminal
acl -m g:family:rwx '/archive/albums/Christmas at the cottage'   # the family group may edit
acl -m u:jon:rx '/archive/albums/Christmas at the cottage'       # Jon may view
acl -x u:jon '/archive/albums/Christmas at the cottage'          # take Jon's entry away
acl -b '/archive/albums/Christmas at the cottage'                # remove every user and group entry
acl -r -m g:family:rx '/archive/albums/Christmas at the cottage' # the whole subtree
```

- An entry is `u:<user>:<bits>` or `g:<group>:<bits>` (`user:` and `group:` work too), by name or
  number. A list holds one entry per user or group: `-m` replaces an entry for the same user or
  group rather than adding a second.
- Whom the **Access** dialog adds gets `rx`, to view. A row that says someone can edit is `rwx`, which
  `access-set` gives: `access-set <path> -m g:family:rwx`.
- `-b` leaves share links' entries in place: `share-link` gives and takes those. `access-set
  --drop-links` removes them too.
- Each node in a recursive change edits its own list, as `setfacl -R` does, so an entry a folder
  inside already has beyond the edit stays.

## Set it all at once with access-set

`access-set` changes the mode, the owner, the group and the access list together, in one walk of the
subtree, and is what the **Access** dialog runs when you click **Save**. Unlike `chmod -r`, it is
recursive unless you say otherwise:

```bash
# in EiN's terminal
access-set '/archive/albums/Christmas at the cottage' --mode 0750 -b -m g:family:rwx -m u:jon:rx
access-set '/archive/albums/Summer 1987' --group family --mode g+rx
access-set '/archive/albums/Summer 1987' --default-owner          # the configured default owner and group
access-set '/archive/albums/Summer 1987/IMG_0042.jpg' --reference '/archive/albums/Summer 1987'
access-set '/archive/albums/Summer 1987/IMG_0042.jpg' --mode 0700 -b --drop-links --pin
```

```text
updated 214, kept own access 3, skipped 0, failed 0
```

| Option               | What it does                                                                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `--mode`             | The mode, octal or symbolic.                                                                                                                 |
| `--owner`            | The owner, by name or uid. Administrators only.                                                                                              |
| `--group`            | The group, by name or gid: one you are in, unless you are an administrator.                                                                  |
| `--default-owner`    | The configured default owner and group (see [The default sharing](#the-default-sharing)), applied by the server to every node you may write. |
| `--reference <path>` | Give the node the access another one has: its group, mode and access list. The owner stays.                                                  |
| `-m`, `-x`, `-b`     | Edit the access list, as `acl` does.                                                                                                         |
| `--drop-links`       | Remove share links' entries too, so no link opens the nodes.                                                                                 |
| `--pin`, `--unpin`   | Hold the node against changes from further up, or let them reach it again.                                                                   |
| `--pinned-below`     | Change the pinned nodes below each path named, in place of the path itself.                                                                  |
| `--no-recursive`     | Change only the node named.                                                                                                                  |
| `--strict`           | Exit non-zero when any node below could not be changed.                                                                                      |

`access-set` exits 0 when only some nodes below refused, and reports them in its counts and on
standard error; it fails only when every path it was given refused. Every option is in the
[reference](../reference/commands-core.md#access-set).

### Give one photo its own access

A pinned node keeps its access when a change comes from further up. A recursive change always
writes the node it was aimed at, but passes over a pinned node and everything below it. With the
Archive, this is what **Access** in an album's selection bar does when you give chosen photos access of their own, and how
one photo stays private in a shared album; see
[Keep some photos private in a shared album](../archive/albums.md#keep-some-photos-private-in-a-shared-album).

```bash
# in EiN's terminal
access-set '/archive/albums/Summer 1987/IMG_0042.jpg' --pin
access-set '/archive/albums/Summer 1987/IMG_0042.jpg' --reference '/archive/albums/Summer 1987' --unpin
access-set '/archive/albums/Summer 1987' --pinned-below --reference '/archive/albums/Summer 1987' --unpin
```

The pin is written on that node only. `access-info` on the album lists the pinned nodes below it,
and a share link made on the album does not open them. The last line shares every pinned node in
the album as the album is, which is what **All with the album's access** in the **Access** dialog runs.

## What a recursive change does

`chmod -r`, `chown -r`, `acl -r` and `access-set` walk the subtree the same way (`-R`, as Linux
writes it, does the same as `-r`):

- **It reads the whole subtree first and writes the folder you named last.** A change can take away
  the access the walk needs to get through, so nothing is written until everything has been
  found, and the folder's own access, which `access-info` reports, is never ahead of what is below
  it.
- **Pinned nodes and everything below them are passed over**, and counted as "kept own access".
- **Softlinks are changed as links**, never followed to their targets, so a link in an album to a
  photo elsewhere does not change that photo.
- **It stops at mount points.** What another store mounts inside the subtree is left alone.
- **A node is changed once**, however many places it hangs in.
- **A node that refuses is counted, not fatal**, as `chmod -R` behaves over files someone else owns.
  What you may not read is not listed to you, so it counts against its folder without names.
- **<kbd>Ctrl</kbd>+<kbd>C</kbd> stops between batches**, with the folder you named as it was.

A plain `chmod` of a large folder rewrites the stored reach of everything below it (see
[A folder governs what is under it](#a-folder-governs-what-is-under-it)), so expect it to take a
while on an album of thousands of photos.

## What a new node starts with

When a node is created and nothing names its access:

| Part        | What it gets                                                                                                                                                                                                                 |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Owner       | Whoever created it, or, under a file at any depth, that file's owner.                                                                                                                                                        |
| Group       | Its parent's group, as a setgid directory does on Linux.                                                                                                                                                                     |
| Mode        | Everything for the owner; read and pass-through for the group, plus write where the group could write the parent; for everyone else, only the read and pass-through the parent gives them. Others' write is never inherited. |
| Access list | Its parent's, as a Linux default ACL carries down.                                                                                                                                                                           |

A node created in a folder everyone may write that has [the sticky bit](#the-sticky-bit), such as
`/tmp`, is the exception: it is its creator's alone, in their own group.

So, with the Archive, a family album's new uploads, and the thumbnails, faces and metadata processing adds under them,
take the album's group and grants whoever created them: a person or group granted an album sees
what is added to it later. What processing adds under a photo is the photo's owner's, so they see
its thumbnails whatever group the photo is in. What is made under `/home/<user>` stays in that user's group, and the
system tree under `/` stays `0755`.

Moving a node with `mv` keeps its own access, as on Linux. Copying with `cp` is a create in the
destination: the copy takes the destination's group and keeps its source's mode, less group write
where the new parent gives none and less everyone else's write.

### The default sharing

The **default sharing** is an owner, a group and a mode for what is created as shared, which an
administrator sets under **Settings → Permissions**, on the **Access** card. **Default** in the
**Access** dialog and `access-set --default-owner` apply it to a node. With the Archive installed, a
new album, made in the Web UI or with `album create`, and what staging publishes start with
it.

![The Permissions tab of Settings: the New users card with Users (users) chosen under Groups, the Visitors card with Visitors may browse on and an empty Public address, the Access card saying "Shared with Users: the owner can change it, members can see it, anyone else can't see it", with Owner empty (the person who creates it), Group set to Users and Permissions Owner Edit, Group "users" View, Everyone else None, as 0750](../../assets/shots/settings-permissions.webp "The Access card sets what every new album starts with, and says in a sentence what that comes to. Here the group is set to Users; on a new install it is empty.")

| Setting                                                                         | On the card                                                                        | Default                            |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------- |
| [`CFG_DEFAULT_ACCESS_OWNER`](../reference/settings.md#cfg_default_access_owner) | **Owner**                                                                          | empty: whoever creates it          |
| [`CFG_DEFAULT_ACCESS_GROUP`](../reference/settings.md#cfg_default_access_group) | **Group**                                                                          | empty: the creator's primary group |
| [`CFG_DEFAULT_ACCESS_MODE`](../reference/settings.md#cfg_default_access_mode)   | **Permissions**: **None**, **View** or **Edit** for owner, group and everyone else | `0750`                             |

With the defaults, a new album is therefore owned by its creator and in the creator's primary group,
which for most accounts is their own group with nobody else in it: nobody else sees the album until
it is shared. Where the primary group is one with other members, they see it too. To let everyone
with an account see what is created, set the group to `users`. Each person narrows or widens that for what they create with
**Who has access to what you create** on their profile
([`CFG_USER_DEFAULT_ACCESS`](../reference/settings.md#cfg_user_default_access)); see
[Your profile](../guide/profile.md#who-has-access-to-what-you-create). With the defaults,
**Default** in the **Access** dialog leaves a node its owner and group, with View for the
group, and takes every other person and group away.

The same settings in the terminal, in the octal form:

```bash
# in EiN's terminal, as the administrator
config set CFG_DEFAULT_ACCESS_GROUP family
config set CFG_DEFAULT_ACCESS_MODE 0750
```

[Configuration](configuration.md) explains where settings are kept.

## A folder governs what is under it

Reaching a node by its path takes execute on every folder along the way, from `/` down. EiN applies
the same rule wherever it finds a node without walking a path: search and links, and with the
Archive the Media feed, the map, a person's faces and duplicates. A node shows up only when you may read it **and** at least one of
its paths is open to you all the way down.

With the Archive, this is what keeps staging private. `/home/<user>/staging` is `0700`, so the uploads inside it stay
out of everyone else's search and map, whatever their own modes say. `stat --reached <path>` adds
`reached`, who a node is shared with once the folders above it are counted, and `access-info` has it when they keep
someone out.

- **A node linked in two places is reachable through either.** A hard link (`ln` without `-s`) into
  an open folder makes it visible there even when its other path is closed.
- **A softlink is not a path.** It points somewhere; whoever follows it still needs the access along
  the target's own path.
- **A softlink is found only in a folder you may list.** Passing through a folder is enough to find a
  file in it that you may read, but a softlink is readable by all, and its name and target say what
  it points at. So search shows and counts one only where `ls` of its folder would.
- **A softlink to a hidden node is as hidden as it.** A link is made at `0777`, anyone's to list,
  but its name and target say what it points at. When a node on the way to its target is hidden,
  the link takes that node's owner, group, mode and access list, so listing and counting a tag, an
  album or a folder leaves it out for everyone that node hides from.
  `chmod`, `chown`, `acl` and `access-set` give the links their access as they change a node; `ln -s`,
  `label add`, `star` and a cover give a new link its access as they make it. A relative link is
  judged by where it leads. Once nothing on the way is hidden, the link is back at `0777`. A
  recursive change from above passes such a link over, as it does a pinned node, and whoever may
  write its folder still removes or moves it with the folder: it holds none of the media.
- **What is in someone's trash is never offered by a search**, to anyone, the administrator
  included, though counts may still include it until the trash is emptied.

EiN keeps on each node who can get there, and works it out again below every node whose parents or
access change, so group membership and link expiry are judged as you read and changing them rewrites
nothing. If you suspect the stored answer is wrong, an administrator can check a sample of nodes
against a walk of their paths:

```bash
# in EiN's terminal, as the administrator
reach-check
reach-check --sample=10000
```

```text
2000 nodes judged for 9 callers: 0 disagree
```

Any line under it names a node, a path and a uid for which the stored answer and the walk differ,
and the uids or gids the stored answers name that no account, group or link holds.

## The other bits are the system's

The bits for everyone else give every visitor and every account the parts of EiN they all need to
run: `/`, `/etc`, the commands, the Web UI, the modules' files. Content does not use them to
share. The accounts and groups, and what EiN runs and logs, are for those signed in instead: they
belong to the `users` group, so neither the guest nor a share link lists or reads them. EiN sets
those on every start, whatever they were changed to.

| Path                          | Owner and group            | Mode   | Why                                                                                                                                                                                                                                                                     |
| ----------------------------- | -------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/archive`                    | `admin`, `users`           | `1771` | Everyone may pass through; nobody but the group reads it. Sticky: a member removes only what they own or may change.                                                                                                                                                    |
| `/archive/tags`               | `admin`, `users`           | `1771` | The same, as every folder directly under `/archive`.                                                                                                                                                                                                                    |
| `/dev`                        | `admin`                    | `0755` | Everyone passes through; only the administrator adds to it, and members of `devices` make devices with `device-create` ([Devices and their keys](devices.md)). A device is `0770` with the group `devices`, so only its members and whoever they share it with read it. |
| `/home`, `/groups`            | `admin`, `users`           | `0751` | Everyone passes through to their own home; only those signed in list the homes, and with them the account names.                                                                                                                                                        |
| `/home/<user>`                | the account, its own group | `0751` | Others may pass through to what the owner grants, and read nothing else.                                                                                                                                                                                                |
| `/home/<user>/staging`        | the account                | `0700` | With the Archive. Nobody else, not even through search.                                                                                                                                                                                                                 |
| `/etc/users`, `/etc/groups`   | `admin`, `users`           | `0750` | The accounts and groups: their names, full names and e-mail addresses are for those signed in.                                                                                                                                                                          |
| `/etc/users/<name>`           | `admin`                    | `0755` | The account itself; only the administrator changes it.                                                                                                                                                                                                                  |
| `/etc/users/<name>/.password` | `admin`                    | `0600` | Its user can neither read nor replace it.                                                                                                                                                                                                                               |
| `/etc/groups/<group>/users`   | its creator, the group     | `0750` | Members may see who else is in the group, not add anyone.                                                                                                                                                                                                               |
| `/var/links/<id>`             | `admin`                    | `0600` | A share link's record, holding its token.                                                                                                                                                                                                                               |
| `/var/logs`                   | `admin`, `users`           | `0750` | What EiN logs. The system log and the service logs in it are the `admin` group's alone.                                                                                                                                                                                 |
| `/var/queues`, `/var/pools`   | `admin`                    | `0750` | The work EiN has in hand, which the **System** page shows; the `admin` group's alone. Reading a queue takes its entries, so a queue is read only by those who may write it; `queue-peek` shows its entries to those who may read it.                                    |
| `/var/pipelines`              | `admin`, `users`           | `0750` | The pipelines; the runs, under `instances`, are the `admin` group's alone.                                                                                                                                                                                              |

Content reaches every account through the `users` group, and visitors who are not signed in through
an access-list entry for the `guest` group, `g:guest:rx`, which the **Access** dialog shows as
**Visitors who are not signed in**. When you open the **Access** dialog on something whose
everyone-else bits still read it, the dialog shows them as **Everyone with an account**, and
**Save** moves them there and clears the bits.

To clear what older content still gives everyone else:

```bash
# in EiN's terminal, as the administrator
chmod -r o-rw /archive
```

### Comments

A comment belongs to whoever wrote it, and is read by whoever reads what it is on: its owner, its
group, whoever is on its access list and whoever opens a share link to it. Everyone else reads it only
where they read that too.

A share link does not show the comments on what keeps what is said of it from visitors, a document
([Visitors and share links](#visitors-and-share-links)). They stay with those who have an account, also when
everyone else may read the document: the comments on it then have an entry for the group `users`, and
nothing for everyone else.

EiN 0.3.17 and earlier let everyone else read every comment, so someone who had opened any share link
could read one whose exact path they knew. A document's link also showed the comments on it, and up to
0.3.18 anyone who had opened a share link could read those on a document that everyone else may read. EiN closes the
comments made then by itself [after the update](updating.md#repairs-after-an-update).

It looks again every week, for what you have since restored from a trash, or what EiN 0.3.17 and earlier left
when you moved something with comments and a share link in among the documents. [`comments-repair --apply`](../reference/commands-core.md#comments-repair),
in EiN's terminal as the administrator, looks at once.

In EiN 0.3.18 and earlier, the files in a folder that was moved in among the documents kept their note, tags and
comments open to whoever had a link to the folder or to one of them. EiN closes those too by itself after the update, and
[`words-repair --apply`](../reference/commands-core.md#words-repair) at once.

## Visitors and share links

Someone who opens EiN without signing in acts as the guest. Whether they see anything depends on
**Visitors may browse** under **Settings → Permissions**
([`CFG_GUEST_BROWSING`](../reference/settings.md#cfg_guest_browsing), off unless set):

- **Off**: the guest gets the sign-in page and nothing else. In the terminal they may run only
  `login`, `logout`, `user-whoami`, `share-link`, `config` and `config-list`; anything else answers
  `sign in first`.
- **On**: the guest sees what is granted to the `guest` group, and what the other bits give.

Neither the guest nor a share link lists the accounts, the groups or the homes, or reads EiN's
logs: those are for those signed in (see the table above). A visitor still sees who wrote the
comments on what is shared with them, and `ls -l` shows them owners as numbers.

The guest never writes, whatever a mode or an access list says, its own `/home/guest` included.

A share link is a principal of its own: a uid nobody else holds, in no group. Making a link adds an
entry `rx` for it on the node and on everything below it that its creator may change, passing over
pinned nodes, and an entry `x` on each folder above the node that it could not pass through
otherwise, such as a group's folder: enough to reach the node, not to list the folder. A creator who
may not change such a folder cannot make the link. Whoever opens the link reads what it opens and nothing an earlier link opened, never
writes, and loses the access when the link expires. Turning a link off takes its entry off every
node, wherever the node has moved since. Someone already signed in who opens a link stays themselves.
What it reads of a node is its content and its attributes. A node may keep attributes to those with an account:
one with the attribute `visitorAttrs`, a list of names, shows a visitor only the attributes named there and
what tells what its content is (its name, type, size and capture time), and no search by the others finds it for them. Documents do so
with their note, tags and fields. A file or folder made in a folder with the list, or moved into it, takes the list,
and so does what a moved folder holds. The comments on such a node are kept to those with an account too: neither a link nor the other bits show them. Something shared by
a link before it was moved in among the documents loses the link's entry on its comments when it is moved.
Every opening is recorded, with the address it came from, on the Status page's
[Activity tab](monitoring.md#the-activity-tab). How to make and send one is on [Access](../guide/access.md#share-an-album-with-a-link).

`share-link move <id> <path>` has a link open another node instead, at the same address and with the same
end: a new version of what it opened, say. What it opened is closed to it. Only someone who may change
both can move it, and one made with `--as`, `--page` or `--sockets` only who made it or an administrator.
Moved to the node it opens already, it is let through the folders above it again, after the node was put
in a closed one.

Two things a link can be made with, for something other than an album:

- `--page <route>`: the page it opens, in place of the one the node's type or folder has. A game's
  folder, say, opens at the game's page. The visitor is held to that page as to any link's.
- `--sockets`: whoever holds it may also connect to the socket nodes under what it opens, to take
  part in something live there, such as a game's server. That is the one thing a link's visitor does
  that writes. The connection is made as the link's creator, as that account may now, so it never
  reaches more than they do. A socket made under the node after the link counts too, and so does
  one elsewhere that a softlink under the node leads to, when the link's creator or the
  administrator made that softlink: a game keeps its hosted servers apart from itself that way.
  A softlink someone else put there leads nowhere for the link. Turning the link off, or its expiry,
  closes the connections, and so does its creator losing the socket: a disabled account, a group they
  were taken out of, a changed access.

```bash
# in EiN's terminal
share-link create /groups/family/game --page /games --sockets
# /s/Xq3…  opens /groups/family/game at /games, its sockets to connect to until 2026-12-28T09:12:00.000Z
```

A link is sent as `<address>/s/<token>`, the address being the **Public address**
([`CFG_PUBLIC_URL`](../reference/settings.md#cfg_public_url)) when the administrator gives one, else
the one EiN was opened at. Set it to the address people outside reach EiN at, such as
`https://ein.example.org`, so that a link copied on the home network opens elsewhere too.

## Administrators

The administrator, uid `0`, passes every check, as root does on Linux: other people's homes and
private albums included. A member of the `sudo` group passes them too while their
sign-in is elevated, which they start with **Administer…** in the account menu (or `admin` in a
terminal) and end with **Leave admin mode** (or `admin --off`). A terminal acting as the
administrator ends its prompt in `#`. [Accounts and groups](accounts.md) covers who may do this.

Commands that only an administrator may run refuse everyone else before they start:

```text
user-create: permission denied: only an administrator may run it
```

The administrator writes through no softlink someone else made. A write as the administrator,
whether a command or a pipeline step working on a member's files, stops at such a link with
`Access denied for operation 'write through a softlink owned by uid <n>'`. Reading through the link
still works, and removing it with `rm` removes the link. Write to the target by its own path. A link
gives nobody more than its owner has, so a member's link cannot lead EiN's steps to write where the
member could not.

Only an administrator creates or hard-links an account, group or session node, and nobody,
the administrator included, changes an account's uid or a group's gid once it exists, since
ownership and access lists name the number. When an account or group is deleted, its number is
taken off every node first: what it owned goes to the account named with `--to` (the administrator
by default), and every access-list entry naming it is dropped. The number is never given out again,
since what the account made, changed and did still names it: a new account or group takes a number
past every one an account or group has had, the deleted ones' included, and a new share link one
past every link's.

## Over SSH, SFTP and the web

The same rules apply wherever you come in: the Web UI, EiN's terminal, SSH and SFTP all sign
in as the same account and see only what it may. Downloading a file over the web takes read on it.
See [SSH and SFTP](../shell/ssh-sftp.md).

A folder mounted from another machine with `mount … sftp` is different: every node in it is owned by
the mount's owner and group (the administrator who mounted it, by default), and its bits are the
ones the SFTP server reports.

## When something goes differently

**A command says `Access denied for operation 'w' on node: …`.** The letter is what was missing:
`r`, `w` or `x`. The node named is the one that refused, which may be the folder above what you
asked for: creating, removing or moving a node takes `w` and `x` on its folder, and moving it also
takes `w` on the node itself. Check with `acl` on the node and on its folder.

**Someone added to a group still cannot see what is shared with it.** Groups are read at sign-in. Ask them to
sign out and in again.

**A folder's mode changed but a file inside did not.** The file is pinned, or you may not write
it. The counts after `access-set` (`kept own access`, `failed`) and the lines on standard error say
which. `access-info` on the folder lists the pinned nodes; `access-set <path> --unpin` lets changes
reach a node again.

**A file is open to someone but they cannot find it in search, or on the Archive's map.** A folder
on every path to it is closed to them. Give them pass-through on that folder, or link the file into a
folder they can reach.

**`chown` says `Access denied for operation 'change gid'`.** You are not in the group you named.
An administrator can make the change, or add you to the group.

**The owner of a photo cannot see it, nor change it back.** It is hidden, and their sign-in does not
show hidden things. They show them with `hidden on`; see
[Hide something from your own sign-in](../guide/access.md#hide-something-from-your-own-sign-in).

**`rm -r`, the trash or `mv` says `'…' holds something hidden`.** Something inside is hidden from you
now, and nobody removes or moves that unseen, its owner included. Show hidden things first. A delete of a folder is checked
whole before anything goes, so a folder holding something you may not remove, or a folder you may
not change, is refused with nothing removed, rather than emptied part of the way.

**`access-info` says `sign in to see who has access`.** You have not signed in, or you came in through
a share link. Who has access
names people and groups, so it is shown only to someone signed in.

**A visitor sees the sign-in page instead of what was shared with visitors.** **Visitors may browse** is off. Turn
it on under **Settings → Permissions**, or send them a [share link](../guide/access.md#share-an-album-with-a-link),
which works either way.

## Related pages

- [Access](../guide/access.md): the **Access** dialog, the visibility chip and share links.
- [Accounts and groups](accounts.md): making accounts and groups, membership, `sudo`.
- [Configuration](configuration.md): where the default sharing and other settings are kept.
- [The tree](../concepts/tree.md) and [Links](../concepts/links.md): where nodes live, and hard and
  soft links.
- [Core commands](../reference/commands-core.md): every option of
  [`chmod`](../reference/commands-core.md#chmod), [`chown`](../reference/commands-core.md#chown),
  [`acl`](../reference/commands-core.md#acl), [`access-set`](../reference/commands-core.md#access-set),
  [`access-info`](../reference/commands-core.md#access-info) and
  [`reach-check`](../reference/commands-core.md#reach-check).

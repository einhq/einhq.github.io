# Finding your way around

This page shows the parts of EiN's Web UI and what each one does: the top bar, the sidebar,
the headers of pages, and the dialogs and side panel that pages open in. It also covers signing in
and out. It is for everyone who uses EiN in a browser.

## Sign in

Open the address your administrator gave you, for example `http://ein.local:8080`, in a current
browser. EiN shows its sign-in page.

![The sign-in page: the EiN mark, the Username or e-mail and Password fields, the Sign in button and Browse without signing in](../../assets/shots/login.webp "The sign-in page. Browse without signing in is there only where the administrator lets visitors browse.")

1. In **Username or e-mail**, type your username, or the e-mail address of your account.
2. In **Password**, type your password. The eye at the right of the field shows what you typed.
3. Choose **Sign in**, or press <kbd>Enter</kbd>.

EiN loads afresh and opens **Home**. If you followed a link to a particular page while signed out,
you land on the sign-in page first and go on to that page once you are in.

Under the form there may be a line from your administrator, such as who to ask for an account. A
link in it to another website opens in a new tab.

> [!NOTE]
> A fresh installation has one account, `admin`, whose password the installer prints once.
> [Install EiN](../start/install.md) and [First steps](../start/first-steps.md) take it from there.

### Sign in with a link

An administrator can send you a sign-in link instead of a password, an address that ends in
`/invite/` and a long code. Use it when your account is new, or when you have forgotten your
password.

1. Open the link. EiN greets you by name and shows your **username**, which may not be what you
   expect, and the e-mail address you can sign in with instead when your account has one: note
   them, you sign in with either from then on.
2. In **Password**, type the password you want, and type it again in **Repeat**.
3. Choose **Set password and sign in**.

EiN signs you in and opens **Home**. The password is now yours: you sign in with it in the browser
and over SSH and SFTP, and the link stops working. Wherever your account was signed in before is
signed out. A link works once and for a few days, a week
unless the administrator chose otherwise. When it no longer works, the page says "This link no
longer works": it has expired, been used already, or been replaced by a newer one. Ask for a new
one.

### If you cannot sign in

The sign-in page says what went wrong in a red box above the fields:

| Message                                             | What it means                                                                                                                | What to do                                                                                              |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `Username or e-mail is required`                    | The first field is empty.                                                                                                    | Fill it in.                                                                                             |
| `login: authentication failed`                      | The username or e-mail, or the password, is wrong. EiN does not say which, so that nobody can find out which accounts exist. | Check both and try again. If you have forgotten your password, ask an administrator for a sign-in link. |
| `login: account disabled`                           | Your password is right, but an administrator has turned off sign-in for your account.                                        | Ask an administrator.                                                                                   |
| `login: password reset required`                    | Your password is right, but your account is waiting for an administrator to set a password.                                  | Ask an administrator for a [sign-in link](#sign-in-with-a-link).                                        |
| `login: too many failed sign-ins; try again in N s` | There have been too many wrong passwords from your network address, or at your account from elsewhere.                       | Wait the number of seconds it gives, then try again.                                                    |

A wrong password takes about a second to be answered. After five failed sign-ins from one network
address, EiN makes that address wait before it checks another password: one second at first,
doubling with each further failure, up to 15 minutes. After five failures on one account, attempts
on that account take turns, each up to 10 seconds after the one before. Where you have signed in
before, you skip that queue, so someone guessing at your password from elsewhere cannot lock you
out. Failures are forgotten an hour after the last one.
Administrators find the rest in [Accounts and groups](../admin/accounts.md).

## Browse without signing in

An administrator can let people look around without an account, with **Visitors may browse** under
**Settings → Permissions** (the setting
[`CFG_GUEST_BROWSING`](../reference/settings.md#cfg_guest_browsing)). It is off by default, and
then anyone who has not signed in is sent to the sign-in page.

Where it is on, opening EiN takes you straight to **Home**, and the sign-in page offers **Browse
without signing in**. As a visitor:

- you see only what has been shared with visitors, and you cannot change anything;
- the top bar has a **Sign in** button where the terminal button and your picture would be, and no
  **Create** menu;
- the sidebar leaves out **Settings**, and with the Archive **Staging**;
- a page that belongs to an account, such as **Profile**, **Trash**, **Favourites**, **About EiN**
  or a form that creates something, sends you to sign in, and back to that page afterwards.

Someone can also send you a share link, an address with `/s/` in it. It opens what was shared
without an account, even where visitors may not browse. There, you see only the pages of what the
link opens: no sidebar and no search box, and the EiN mark leads back to what was shared.
[Access](access.md) covers share links, including the page that says **This link no longer
works**.

## Sign out

Choose your picture at the right end of the top bar, then **Logout**. EiN signs this browser out,
ends your terminal sessions, removes what it saved on this device to read without a connection (see
[EiN without a connection](phone.md#without-a-connection)) and shows the sign-in page.

Your sign-in also ends by itself. By default a browser stays signed in for 1 day after its last
visit, and a session unused for 12 hours ends; an administrator can change both under **Settings →
Permissions**. When your sign-in ends, or an administrator disables your account, the page reloads
and shows the sign-in page.

## The parts of the screen

Every page sits in the same frame: the top bar across the top, the sidebar down the left, the page
itself in the middle, and the side drawer at the right when something is open in it.

![A labelled outline of the Web UI: the top bar with the EiN mark, search box, Random album, chat, Create, terminal and your picture; the sidebar with its sections and the collapse button; a page header with title, tabs and actions; the page; and the side drawer with the chat](../diagrams/frame.svg "The frame stays the same on every page; only the page in the middle changes.")

![The Home page of the Wrenfield family's archive: the sidebar on the left, the search box and buttons in the top bar, and the Welcome header over News and Events](../../assets/shots/home.webp "Home, signed in as the administrator, with the Archive, the assistant, Todo and Recipes among the modules installed.")

What you see depends on the modules installed on your EiN. EiN itself gives the frame, Home,
Search, Settings, Statistics, Documentation and the administrator's pages. The
[Archive](../archive/index.md) adds the pages for photos, albums, people and places, and the
[assistant](../assistant/index.md) adds the chat. This page describes the frame every EiN has and
marks what each module adds; the screenshots show EiN with both installed, and other modules such
as Todo, Recipes, Dashboards and Automation. Without modules, the sidebar holds only EiN's own
entries, and the top bar has no **Random album** or chat button, and a **Create** menu only for
members of the `devices` group.

The browser tab is titled with the page's name followed by `· EiN`, for example `Albums · EiN`;
on Home it says `EiN` alone. The interface is in English and always dark: there is no light theme
and no other language.

## The top bar

From left to right:

| Part                                    | What it does                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The EiN mark and name                   | Go to **Home**. On a phone the mark opens and closes the menu instead.                                                                                                                                                                                                                                                                                                                                      |
| The search box, **Search for anything** | Finds pages, and with the Archive albums, people and places, as you type; <kbd>Enter</kbd> searches everything. <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> on a Mac) puts the cursor in it from anywhere. [Search and the finder](search.md) explains it.                                                                                                                                      |
| **Random album** (two crossing arrows)  | Opens an album picked at random; <kbd>Alt</kbd>+<kbd>R</kbd> does the same. Added by the Archive.                                                                                                                                                                                                                                                                                                           |
| **Reconnecting** or **Offline**         | Shown only while the page's connection to EiN is lost: **Reconnecting** (a red dot, on a phone a red crossed-out plug) while EiN tries again, every second or two, and **Offline** once it cannot be reached. **Offline · saved 3 h ago** says the page is as it was saved on this device then. Choose it for what that means and **Try again**; see [Without a connection](phone.md#without-a-connection). |
| **Uploads**                             | Appears once you upload something, such as files dropped on the [terminal](../shell/terminal.md#upload-files-by-dropping-them). While files are going up it is a ring, with "Uploading N of M" in its tooltip; choose it for the files, **Pause**, **Cancel**, **Retry failed** and **Clear**. With the Archive, see [Getting your photos in](../archive/importing.md).                                     |
| **Chat** (a speech bubble)              | Opens the chat in the side drawer; choose it again to close the drawer. Added by the assistant; see [Chatting with the assistant](../assistant/chat.md).                                                                                                                                                                                                                                                    |
| **Create** (a plus)                     | The **Create New** menu, below. Signed in only, and only where a module gives the menu rows.                                                                                                                                                                                                                                                                                                                |
| **Toggle Terminal (Alt+T)**             | Opens and closes the terminal, which drops down over the page. Signed in only, and not on a phone. See [The terminal](../shell/terminal.md).                                                                                                                                                                                                                                                                |
| Your picture                            | The account menu, below. Its tooltip is your name.                                                                                                                                                                                                                                                                                                                                                          |
| **Sign in**                             | For visitors only, in place of the terminal button and your picture.                                                                                                                                                                                                                                                                                                                                        |

A button that opens a page in the side drawer is lit while the drawer shows it, and it is left out
on that page itself: on the **Chat** page there is no chat button.

> [!WARNING]
> Uploads run in the open browser tab. Closing or reloading the tab while files are still going up
> stops them, and EiN does not warn you first.

### The Create menu

Choose the plus to make something. Each row opens a form in a dialog over the page you are on.
EiN itself puts one row in this menu, **Device**, for members of the `devices` group; the modules
put the others. With no row for you, there is no plus in the top bar. With the Archive, Recipes and
Dashboards installed, the menu has these rows:

![The Create New menu open under the plus: Upload, Album, Person, Location, Recipe, Camera, Device and Dashboard](../../assets/shots/create-menu.webp "The Create menu gathers the rows that EiN and the installed modules give it.")

| Row           | Opens                                                        | More                                              |
| ------------- | ------------------------------------------------------------ | ------------------------------------------------- |
| **Upload**    | Opens **Staging**, where files are uploaded into a category. | [Getting your photos in](../archive/importing.md) |
| **Album**     | **Create Album**                                             | [Albums](../archive/albums.md)                    |
| **Person**    | **Create Person**                                            | [People and faces](../archive/people.md)          |
| **Location**  | **Create Location**                                          | [Locations and the map](../archive/places.md)     |
| **Recipe**    | **New recipe**, with Recipes                                 | [Recipes](../recipes/index.md)                    |
| **Camera**    | **Register Camera**                                          | [Cameras](../archive/cameras.md)                  |
| **Device**    | **New Device**, for members of the `devices` group           | [Devices](devices.md)                             |
| **Dashboard** | **New dashboard**, with Dashboards                           | [Dashboards](../dashboard/index.md)               |

The dialog for an album, a person, a location, a recipe, a camera, a device or a dashboard has two
tabs at its top: **Details**, with what its **Edit** dialog has, and **Access**, for who may see and
change it ([Access](access.md)). Left alone, **Access** gives it what such a thing usually gets.

### The account menu

Choose your picture at the right end of the top bar. The menu is headed **Account**.

![The account menu open under the picture: Favourites, Profile, Trash, Arrange navigation, Shortcuts with the ? key, About EiN and Logout](../../assets/shots/account-menu.webp "The account menu holds your own pages and signing out.")

| Row                         | Shown                                                     | What it does                                                                                                                                                                                                           |
| --------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Me**                      | With the Archive, when your account is linked to a person | Opens that person's page.                                                                                                                                                                                              |
| **Favourites**              | With the Archive                                          | The pictures you have marked with a heart.                                                                                                                                                                             |
| **Profile**                 | Always                                                    | Your name, description, preferences and password.                                                                                                                                                                      |
| **Trash**                   | Always                                                    | What you have deleted, to restore or remove for good.                                                                                                                                                                  |
| **App**                     | In the EiN app                                            | The phone the app is paired with, its version and **Unpair**, its photo backup and position reports: [The EiN app](phone.md#the-ein-app).                                                                              |
| **Arrange navigation**      | Always                                                    | Lets you drag the entries of the sidebar, the top bar and this menu where you want them; see [Arrange by dragging](customizing.md#arrange-by-dragging).                                                                |
| **Shortcuts** <kbd>?</kbd>  | Not on a phone                                            | Opens the list of keyboard shortcuts.                                                                                                                                                                                  |
| **About EiN**               | Always                                                    | A dialog with EiN's version, how long it has been running, the installed modules with their versions, the services it uses (the language model, the media service) and the versions of PostgreSQL and Deno it runs on. |
| **Show as Family…**         | When you are in a group to show things as                 | The whole sign-in shows only what that group may see, for a screen others look at: [Show your own screen as a group sees it](access.md#show-your-own-screen-as-a-group-sees-it).                                       |
| **Stop showing as Family…** | While the sign-in shows things as a group                 | Asks for your password, then shows everything you may see again.                                                                                                                                                       |
| **Administer…**             | For members of the `sudo` group, outside admin mode       | Admin mode, below.                                                                                                                                                                                                     |
| **Leave admin mode**        | In admin mode                                             | Back to your own rights.                                                                                                                                                                                               |
| **Logout**                  | Always, but in the EiN app                                | Signs you out.                                                                                                                                                                                                         |

[Your profile, favourites and trash](profile.md) covers **Me**, **Favourites**, **Profile** and
**Trash**.

With the Archive, your picture is the cover photo of the person your account is linked to. Without
a linked person it shows the initials of your name in a colour of your account's own, drawn by EiN
itself, as on the accounts in **Settings**.

### Admin mode

A member of the `sudo` group can act as the administrator for a while, the way `sudo` works on
other systems, without signing in as `admin`:

1. Choose your picture, then **Administer…**.
2. In the **Administer** dialog, "Enter your password again to act as the administrator until you
   sign out or leave admin mode.", type your own password in **Password**.
3. Choose **Administer**.

The page reloads with the administrator's rights. While they last, your picture has an orange ring
and a small orange shield at its lower left, and its tooltip ends in "(administrator)". A wrong
password shows "That is not your password."

Choose **Leave admin mode** in the same menu to go back to your own rights; signing out ends admin
mode as well. [Accounts and groups](../admin/accounts.md) explains who is in `sudo` and the `admin`
command that does the same in the terminal.

## The sidebar

The sidebar lists the pages, in four sections. The first has no heading.

| Section | Entry             | Opens                                                                                                                                                               | Shown to       | Added by  |
| ------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | --------- |
|         | **Home**          | What the modules put there: [Home and statistics](home.md); with the Archive, On this day, News and Events: [Memories, news and events on Home](../archive/home.md) | everyone       | EiN       |
|         | **Chat**          | Conversations with the assistant: [Chatting with the assistant](../assistant/chat.md)                                                                               | everyone       | assistant |
|         | **Media**         | Every photo, video, recording and document: [Media, Year and labels](../archive/media.md)                                                                           | everyone       | archive   |
|         | **Staging**       | Your uploads waiting to be sorted: [Sorting in staging](../archive/staging.md)                                                                                      | signed in      | archive   |
| Explore | **Search**        | What the modules make searchable; with the Archive, photos, videos, albums, people and places, by name, date or @mention: [Search and the finder](search.md)        | everyone       | EiN       |
| Explore | **Year**          | One year's pictures: [Media, Year and labels](../archive/media.md)                                                                                                  | everyone       | archive   |
| Explore | **Map**           | Pictures and tracks on a map: [Locations and the map](../archive/places.md)                                                                                         | everyone       | archive   |
| Browse  | **Albums**        | [Albums](../archive/albums.md)                                                                                                                                      | everyone       | archive   |
| Browse  | **People**        | [People and faces](../archive/people.md)                                                                                                                            | everyone       | archive   |
| Browse  | **Locations**     | [Locations and the map](../archive/places.md)                                                                                                                       | everyone       | archive   |
| Browse  | **Devices**       | Sensors, plugs and switches, phones and GPS loggers: [Devices](devices.md)                                                                                          | signed in      | EiN       |
| Browse  | **Cameras**       | The cameras, phones and scanners that took the pictures: [Cameras](../archive/cameras.md)                                                                           | everyone       | archive   |
| Browse  | **Recipes**       | The household's recipes: [Recipes](../recipes/index.md)                                                                                                             | signed in      | recipes   |
| System  | **Nodes**         | A file manager over the whole [tree](../concepts/tree.md)                                                                                                           | administrators | EiN       |
| System  | **Status**        | How EiN is doing: [Health and status](../admin/monitoring.md)                                                                                                       | administrators | EiN       |
| System  | **Settings**      | How this installation is set up: [Configuration](../admin/configuration.md)                                                                                         | signed in      | EiN       |
| System  | **Statistics**    | How the archive has grown: [Home and statistics](home.md)                                                                                                           | everyone       | EiN       |
| System  | **Documentation** | EiN's own guide, and the commands, settings and modules installed on your EiN                                                                                       | everyone       | EiN       |

An entry added by a module is there once that module is installed; [The Archive](../archive/index.md)
and [The Assistant](../assistant/index.md) describe what each brings. "Administrators" means the
`admin` account, or someone in admin mode. For anyone else **Settings** opens on its **Modules**
tab; a group's admin also has **Groups**, to change who is in their groups. A section left with no
entries is not shown.

- **Where you are.** The entry of the page you are on is lit, with a bar in the accent colour at
  its left.
- **Fold a section.** Click its heading (**Explore**, **Browse** or **System**) to fold it away, and
  again to unfold it. A folded section still shows the entry of the page you are on. This browser
  remembers which sections you folded.
- **Collapse to icons.** The button at the foot of the sidebar, **Collapse to icons**, narrows it to
  a column of icons; hold the pointer over an icon to see its name, and its key when it has one. The same button, then called
  **Show labels**, brings the names back. This browser remembers the choice.
- **Keys.** The main pages open from the keyboard too, from anywhere (on a Mac, from anywhere
  outside a text field):
  <kbd>Alt</kbd>+<kbd>H</kbd> for **Home** and <kbd>Alt</kbd>+<kbd>S</kbd> for **Search**, and with
  the Archive <kbd>Alt</kbd>+<kbd>I</kbd> **Media**, <kbd>Alt</kbd>+<kbd>Y</kbd> **Year**,
  <kbd>Alt</kbd>+<kbd>G</kbd> **Map**, <kbd>Alt</kbd>+<kbd>A</kbd> **Albums**,
  <kbd>Alt</kbd>+<kbd>P</kbd> **People** and <kbd>Alt</kbd>+<kbd>L</kbd> **Locations**; with the
  Assistant <kbd>Alt</kbd>+<kbd>C</kbd> **Chat**. The **Keyboard shortcuts** dialog lists them
  under **Go to**.

You and your administrator can rename, reorder, hide and add entries: see
[Your sidebar and top bar](customizing.md). On a phone the sidebar is out of sight until you
choose the EiN mark or swipe right: see [EiN on a phone](phone.md).

## Page headers

Most pages open with a header: a band in EiN's coloured pattern with the page's title, a line
under it, and often counts.

- **Actions** stand at the header's right: **Upload** and **Edit** as buttons, in that
  order, on the pages that offer them, then <kbd>⋮</kbd> (**More actions**) with the page's other
  actions and **Move to trash** last. Where the header is narrow the buttons fold into
  <kbd>⋮</kbd> too. Actions that change something are offered only on what you may change.
  **Edit** opens a dialog with the thing's own fields under **Details** and, for what can be shared,
  who sees it under **Access**.
- **Tabs** sit along the header's foot, such as **Media**, **Map** and **Info** on the Archive's
  album pages. The chosen tab is part of the page's address (`?tab=`), so a link can open a given
  tab; see [Addresses in the Web UI](../reference/routes.md).
- **Scrolled down**, the header's last row, its tabs or filters, stays in view under the top bar,
  with <kbd>⋮</kbd> holding every action of the page. On a wide screen the page's name appears at
  that row's left.

Pages that are tools rather than things to look at, such as **Nodes**, **Trash** and **Chat**, have
a header one line high instead, with the title at the left and the page's controls at the right.
The **Map** page has no header; the map fills the page.

**Move to trash** puts the thing in your trash and leaves its page. A message at the foot of the
screen says it was moved, with **Undo** to put it back.

## Start, Cards and List

The pages of things, **Albums**, **People**, **Locations**, **Cameras**, **Devices**, **Recipes** and
**Games**, and what **Search** finds, all work the same way. Each has three tabs at the foot of its
header:

- **Start** has the things on shelves, such as the newest albums or the birthdays coming up. A shelf
  scrolls sideways, with the arrows over its ends or a swipe. A number beside a shelf's title is how many there are in all, and a title that is a link opens
  all of them.
- **Cards** has a card for each, in the order you choose.
- **List** has a line for each, in as many columns as fit: the quickest way to one whose name you
  know among hundreds. From 40 on they stand under years or letters, the letters in the order of the
  [archive's language](../reference/settings.md#cfg_language), so Å comes after Z in Swedish and among
  A in English, with names that begin with a mark or a number first. Rest the pointer on a line to see
  its picture.

At the header's right is a box that filters by name as you type, and beside it what the page is
narrowed and ordered by, such as **Sort**. Case and accents do not matter, and every word must appear,
in any order. While the box holds something, **Start** shows the cards that match in place of its
shelves. Where the header is narrow, the choices fold into one button beside the box, and on a phone
the tabs stand under it. The tab and what you typed are part of the page's address, so a link opens
the same view, and **Back** returns to it.

A card lifts under the pointer. As the pointer crosses the card of an album, a person, a location or a
camera, its picture goes through others of the same thing, a bar along the foot of the picture
marking which one you see; leave the card and its own picture is back. A card without a picture has
the first letters of its name on EiN's hats.

Every card and line is a link to its page: a click opens the page in place, and the browser's own ways open it
in a new tab, a middle click, <kbd>Ctrl</kbd>+click (<kbd>⌘</kbd>+click on a Mac), or **Open link in
new tab** from a right click anywhere on it.

**Search** is where different kinds of things stand side by side, so there each kind has its colour,
on its cards and on its lines: albums blue, people violet, locations teal, cameras green, devices
orange, recipes red and games yellow. See [The Search page](search.md#the-search-page).

## Pages, dialogs, the side drawer and full screen

The same page can open in four ways. Which one you get depends on where you open it from.

| Opens as        | What you see                                                                                                                                                   | Examples                                                    | To close it                                                                                       |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| A page          | The page in the middle of the frame; the address in the browser changes.                                                                                       | Anything in the sidebar                                     | The browser's **Back**                                                                            |
| A dialog        | A box over the dimmed page, with a coloured header band, an icon and a title. On a phone it fills the screen, except a question that only asks you to confirm. | The **Create** forms, **About EiN**, **Keyboard shortcuts** | The **×** at the top right, <kbd>Esc</kbd>, or a click outside the box. On a phone, **Back** too. |
| The side drawer | A panel at the right. On a wide screen it sits beside the page, which makes room for it; on a narrower one it covers the page.                                 | The chat, from the assistant's chat button                  | Its top-bar button again. Where it covers the page, **Back** closes it too.                       |
| Full screen     | Over everything, the top bar included.                                                                                                                         | The Archive's viewer for photos, videos and recordings      | **Back** or <kbd>Esc</kbd>                                                                        |

A few things to know about each:

- **A dialog** is not part of the address, so reloading the page closes it. A link inside a dialog
  opens its page in the frame and closes the dialog.
- **The side drawer** keeps the width you give it. Drag its left edge, or click the edge and press
  <kbd>←</kbd> or <kbd>→</kbd> to make it 20 pixels wider or narrower, between 360 and 960 pixels
  (460 at first). This browser remembers the width. On the drawer's own page, such as **Chat**,
  the drawer steps aside, because the page shows the same thing at full size. On a phone the chat
  button opens the chat as a dialog instead.
- **Full screen** is part of the address (`?fullscreen=`), so a reload, or a link you send someone,
  opens it again. On a wide screen an open side drawer stays beside the viewer, so you can read the
  chat next to a photo; see [Viewing photos, videos and recordings](../archive/viewer.md).

## Keyboard shortcuts

Press <kbd>?</kbd> anywhere outside a text field, or choose **Shortcuts** in the account menu, to see
the **Keyboard shortcuts** dialog. It lists the keys that work anywhere, the keys that open a page
under **Go to** (see [The sidebar](#the-sidebar)), and a group for each part of the screen that has keys of its own, such as the viewer or the **Nodes** explorer, while that
part is on screen.

![The Keyboard shortcuts dialog over the Home page, listing the Anywhere keys and, under Go to, Alt with a letter for each page](../../assets/shots/shortcuts.webp "Press ? on any page to see the keys that work there.")

| Keys                                                              | What they do                                             |
| ----------------------------------------------------------------- | -------------------------------------------------------- |
| <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> on a Mac) | Search, or go to a page, person or album; > for commands |
| <kbd>?</kbd>                                                      | These shortcuts                                          |
| <kbd>Alt</kbd>+<kbd>T</kbd>                                       | Show or hide the terminal                                |
| <kbd>Alt</kbd>+<kbd>N</kbd>                                       | New terminal tab                                         |
| <kbd>Alt</kbd>+<kbd>R</kbd>                                       | Random album (with the archive)                          |

On a Mac the list shows <kbd>Alt</kbd> as <kbd>⌥</kbd>. Where a dialog or the viewer covers the
search box, <kbd>Ctrl</kbd>+<kbd>K</kbd> opens the same search as a dialog of its own. Every key EiN
knows, by area, is in [Keyboard shortcuts](../reference/shortcuts.md).

## Messages and other things you will see

- **Messages at the foot of the screen** say what has happened, often with **Undo**. They leave
  by themselves after 4 seconds, or 8 seconds when they offer an action. EiN has no list of past
  messages.
- **EiN has been updated. This page reloads in 60 s.** appears when EiN or one of its modules was
  updated, installed or removed while the page was open: the page still runs the code it loaded,
  which may no longer work with what EiN now runs. The page reloads by itself when the count runs
  out, and another update meanwhile, such as the next of several modules, starts the count again.
  **Reload now** does not wait; closing the message puts the reload off until you next come back to
  the tab. A tab that was not in view reloads at once when you come back to it.
- **Back to top**, a round button at the lower right, appears once you have scrolled a screen's
  height down a page.

## When something goes differently

| What you see                                                                                     | Why                                                                                                                                                      | What to do                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Reconnecting** or **Offline** in the top bar                                                   | The connection to EiN dropped: your network, or EiN restarting.                                                                                          | Wait; EiN reconnects by itself within a second or two. If it stays, ask your administrator whether EiN is running. Meanwhile the pages saved on this device can be read; see [Without a connection](phone.md#without-a-connection). |
| The sign-in page appears while you were working                                                  | Your sign-in ended — the tab sat unused longer than your administrator allows, a day unless they changed it — or an administrator disabled your account. | Sign in again. EiN takes you back to the page you were on.                                                                                                                                                                          |
| **Nothing here**: "There is no page at … The link may be mistyped, or what it led to has moved." | The address leads to no page.                                                                                                                            | **Go back** or **Go home**.                                                                                                                                                                                                         |
| **This page did not load**                                                                       | Its code could not be fetched, usually because EiN was updated while the tab was open and the page has not reloaded yet.                                 | **Reload**.                                                                                                                                                                                                                         |
| **Something broke on this page**: "The rest of EiN still works."                                 | An error while drawing the page; the error text is shown under it, and below that where it happened.                                                     | **Reload**. If it keeps happening, choose **Copy details** and send what it copies to your administrator.                                                                                                                           |
| An entry you expect is not in the sidebar                                                        | It is for administrators, its module is not installed, or someone hid it.                                                                                | See the sidebar table above, [Modules](../admin/modules.md) and [Your sidebar and top bar](customizing.md).                                                                                                                         |

## Where to go next

- [Search and the finder](search.md): everything the search box and the **Search** page can find.
- [The terminal](../shell/terminal.md): the command line behind <kbd>Alt</kbd>+<kbd>T</kbd>.
- [Keyboard shortcuts](../reference/shortcuts.md): every key, by area.
- [Your sidebar and top bar](customizing.md): rename, hide and add entries.
- [EiN on a phone](phone.md): the menu behind the mark, swiping and adding EiN to the home screen.
- [Your profile, favourites and trash](profile.md): your own pages from the account menu.
- [Addresses in the Web UI](../reference/routes.md): every page's address, for links.

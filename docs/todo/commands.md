<!-- Written by tools/reference.ts from `docs commands` on a running EiN: make reference, never by hand. -->

# Todo commands

The commands the todo module adds. They are there once the module is installed. 19 of them, by name. Every command also says this with `--help`; [Commands](../reference/commands.md) explains how to read an entry.

[events-todo](#events-todo) · [renamed-todo](#renamed-todo) · [todo-about](#todo-about) · [todo-add](#todo-add) · [todo-archive](#todo-archive) · [todo-comment](#todo-comment) · [todo-comments](#todo-comments) · [todo-done](#todo-done) · [todo-history](#todo-history) · [todo-item](#todo-item) · [todo-items](#todo-items) · [todo-link](#todo-link) · [todo-list-create](#todo-list-create) · [todo-list-set](#todo-list-set) · [todo-lists](#todo-lists) · [todo-members](#todo-members) · [todo-mine](#todo-mine) · [todo-move](#todo-move) · [todo-set](#todo-set)

## E

### `events-todo`

Home's events from the todo lists: open items due around a day that are yours, given to you or to nobody.

<small>reads only</small>

```text
events-todo [--today=<string>] [--days-ahead=<number>] [--days-past=<number>] [--limit=<number>]
```

| Option                  | What it does                                                          |
| ----------------------- | --------------------------------------------------------------------- |
| `--today=<string>`      | the day to look around, YYYY-MM-DD (default today in EiN's time zone) |
| `--days-ahead=<number>` | how many days ahead (default 30)                                      |
| `--days-past=<number>`  | how many days back (default 7)                                        |
| `--limit=<number>`      | at most this many (default 16)                                        |

```bash
events-todo --today 2026-11-04
```

With `JSON_OUTPUT=1`: One events entry per item: title, route, path and date.

## R

### `renamed-todo`

Write an account's new username in the todo items it is to do or has done, in everyone's lists. user-rename runs it; run it yourself only when it warned that the items still have the old name.

<small>administrators only · changes things</small>

```text
renamed-todo <kind> <from> <to>
```

| Argument | What it is                                              |
| -------- | ------------------------------------------------------- |
| `<kind>` | user or group, what was renamed; a group is in no item. |
| `<from>` | the old name.                                           |
| `<to>`   | the new name.                                           |

```bash
renamed-todo user peggy peggy.wren
```

With `JSON_OUTPUT=1`: items, how many were changed.

## T

### `todo-about`

List the items not done, on every list you can see, that are about a path: that link to it, such as a picture, an album or a person. With no path, every item that links to anything; with --done the done ones too.

<small>reads only</small>

```text
todo-about [--done] [<path>...]
```

| Argument      | What it is           |
| ------------- | -------------------- |
| `[<path>...]` | what they are about. |

| Option   | What it does                                                   |
| -------- | -------------------------------------------------------------- |
| `--done` | the done ones as well, those in a list's done/ (not archived/) |

```bash
todo-about /albums/Summer/beach.jpg
todo-about
```

With `JSON_OUTPUT=1`: One entry per item, as todo-items gives them, with listTitle, group, columnTitle and stage (todo, doing or done), list by list in their columns' order.

### `todo-add`

Add an item to a todo list, a markdown file named for when it was added, with the day it is due, who is to do it, its kind and the item it sits under if you like. On a list with a key it gets the next number, such as ABC-42, or the one --number gives when that is free, and is named for it.

<small>changes things</small>

```text
todo-add [--description=<string>] [--due=<string>] [--assignee=<user>] [--link=<path>] [--kind=<string>] [--parent=<string>] [--number=<string>] <list> <title>
```

| Argument  | What it is             |
| --------- | ---------------------- |
| `<list>`  | the list, by its path. |
| `<title>` | what is to be done.    |

| Option                   | What it does                                                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--description=<string>` | what it says under the title, in markdown.                                                                                                                               |
| `--due=<string>`         | the day it is due, as YYYY-MM-DD.                                                                                                                                        |
| `--assignee=<user>`      | who is to do it: a member of the list's group, or you on a list of your own.                                                                                             |
| `--link=<path>`          | what it is about, such as a picture or an album: a softlink under the item.                                                                                              |
| `--kind=<string>`        | its kind, one of the list's kinds (todo-lists shows them)                                                                                                                |
| `--parent=<string>`      | the item of the same list it sits under: by its path, its number such as ABC-12, or its file name.                                                                       |
| `--number=<string>`      | on a list with a key, the number it is to have, such as 42 for ABC-42, refused when an item has it or it was given out before; the numbers given out next come after it. |

```bash
todo-add /groups/users/todos/Shopping Milk
todo-add ~/todos/'Before the trip' 'Renew the passport' --due 2026-12-01
todo-add /groups/users/todos/Garden Weed the beds --kind Item --parent GDN-3
todo-add /groups/users/todos/Garden 'Prune the apple tree' --number 120
```

With `JSON_OUTPUT=1`: The new item: path, list, title, kind, number and ref, parent, done, due, assignee and links.

### `todo-archive`

Put done todo items away in their list's archived/, which is no column of the board. todo-move or todo-done --undo takes one out again.

<small>changes things</small>

```text
todo-archive <item>...
```

| Argument    | What it is                                             |
| ----------- | ------------------------------------------------------ |
| `<item>...` | a done item, by its path or its number such as ABC-42. |

```bash
todo-archive /groups/users/todos/Shopping/done/2026-11-05-140322.md
```

With `JSON_OUTPUT=1`: The items as they are now, at their paths in archived/.

### `todo-comment`

Comment on a todo item: the text, in markdown, from --text or stdin, in a file of yours under the item's comments/, named for when. With --edit or --delete, change or delete a comment of your own instead.

<small>changes things</small>

```text
todo-comment [--text=<string>] [--edit] [--delete] <item>
```

| Argument | What it is                                                                                            |
| -------- | ----------------------------------------------------------------------------------------------------- |
| `<item>` | the item, by its path or its number such as ABC-42; with --edit or --delete the comment, by its path. |

| Option            | What it does                                                   |
| ----------------- | -------------------------------------------------------------- |
| `--text=<string>` | the comment, in markdown; - or left out to read it from stdin. |
| `--edit`          | put the text in place of what a comment of yours said.         |
| `--delete`        | delete a comment of yours.                                     |

```bash
todo-comment GDN-7 --text 'The seeds came today.'
todo-comment /groups/users/todos/Garden/GDN-7.md < note.md
todo-comment --edit /groups/users/todos/Garden/GDN-7.md/comments/2026-11-05-140322.md --text 'The seeds came on Tuesday.'
```

With `JSON_OUTPUT=1`: The comment: path, author, added, edited and text; with --delete, ok.

### `todo-comments`

Show the comments on a todo item, oldest first, each with who wrote it and when.

<small>reads only</small>

```text
todo-comments <item>
```

| Argument | What it is                                          |
| -------- | --------------------------------------------------- |
| `<item>` | the item, by its path or its number such as ABC-42. |

```bash
todo-comments GDN-7
```

With `JSON_OUTPUT=1`: One entry per comment, oldest first: path, author (a username), added, edited and text.

### `todo-done`

Mark a todo item done, with who did it and when, moving it to the list's done/; with --undo, not done again and back in the list's Todo.

<small>changes things</small>

```text
todo-done [--undo] <item>
```

| Argument | What it is                                                                 |
| -------- | -------------------------------------------------------------------------- |
| `<item>` | the item, by its path or, on a list with a key, its number such as ABC-42. |

| Option   | What it does      |
| -------- | ----------------- |
| `--undo` | mark it not done. |

```bash
todo-done /groups/users/todos/Shopping/2026-11-05-140322.md
todo-done --undo /groups/users/todos/Shopping/done/2026-11-05-140322.md
```

With `JSON_OUTPUT=1`: The item as it is now, at its new path, with doneAt and doneBy when it is done.

### `todo-history`

Show what has happened to a todo item, oldest first, as the audit trail recorded it: who added it, changed its text, moved it between columns or renamed it, and when. What changed in its text is not recorded; its comments say when they were written themselves.

<small>reads only</small>

```text
todo-history <item>
```

| Argument | What it is                                          |
| -------- | --------------------------------------------------- |
| `<item>` | the item, by its path or its number such as ABC-42. |

```bash
todo-history GDN-7
```

With `JSON_OUTPUT=1`: One entry per step, oldest first: at, by (a username), what (added, edited, moved or renamed), and from and to: a move's columns, a rename's names.

### `todo-item`

Show one todo item: its title, description, due day, who is to do it, its kind, number and parent, how far the items under it are done, its column and its links.

<small>reads only</small>

```text
todo-item <item>
```

| Argument | What it is                                                                 |
| -------- | -------------------------------------------------------------------------- |
| `<item>` | the item, by its path or, on a list with a key, its number such as ABC-42. |

```bash
todo-item /groups/users/todos/Shopping/2026-11-05-140322.md
```

With `JSON_OUTPUT=1`: The item: path, list, column, title, description, kind, number, ref, parent, parentPath, children (done and total), comments (how many), done, doneAt, doneBy, due, assignee, order, links, and fields: the front matter lines the module does not read.

### `todo-items`

Show a todo list's board: its columns, Todo (the list itself), each folder in it, then Done (its done/), and the items of each in their order. archived/ is left out.

<small>reads only</small>

```text
todo-items [--parent=<string>] <list>
```

| Argument | What it is             |
| -------- | ---------------------- |
| `<list>` | the list, by its path. |

| Option              | What it does                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| `--parent=<string>` | only the items that sit under this one: by its path, its number such as ABC-12, or its file name. |

```bash
todo-items /groups/users/todos/Shopping
todo-items /groups/users/todos/Garden --parent GDN-3
```

With `JSON_OUTPUT=1`: The list (path, title, group, open, total, key, kinds), its columns (path, title, stage, attrs) and their items column by column (path, column, title, description, kind, number, ref, parent, parentPath, children, comments, done, doneAt, doneBy, due, assignee, order, links, fields).

### `todo-link`

Link a todo item to what it is about, such as a picture or an album: a softlink under the item's file, named as what it points at. rm takes one away.

<small>changes things</small>

```text
todo-link <item> <path>...
```

| Argument    | What it is                                                                 |
| ----------- | -------------------------------------------------------------------------- |
| `<item>`    | the item, by its path or, on a list with a key, its number such as ABC-42. |
| `<path>...` | what it is about.                                                          |

```bash
todo-link ~/todos/Fix/2026-11-05-140322.md /albums/Summer/beach.jpg
```

With `JSON_OUTPUT=1`: The item as it is now, with its links.

### `todo-list-create`

Make a todo list, a folder named by its title: your own, in ~/todos, or with --group one every member of the group shares, in the group's shared home.

<small>changes things</small>

```text
todo-list-create [--group=<group>] <title>
```

| Argument  | What it is                                 |
| --------- | ------------------------------------------ |
| `<title>` | what the list is called, such as Shopping. |

| Option            | What it does                                                       |
| ----------------- | ------------------------------------------------------------------ |
| `--group=<group>` | a group of yours with a shared home, whose members share the list. |

```bash
todo-list-create Shopping --group users
todo-list-create 'Before the trip'
```

With `JSON_OUTPUT=1`: The new list: path, title, group, open and total.

### `todo-list-set`

Change a todo list's settings: the key that numbers each item added from then on (ABC-1, ABC-2, …), and the kinds of item it has, each with a colour, an icon and the kinds it may sit under. Items already there are left as they are.

<small>changes things</small>

```text
todo-list-set [--key=<string>] [--no-key] [--kinds=<string>] [--default-kinds] [--no-kinds] <list>
```

| Argument | What it is             |
| -------- | ---------------------- |
| `<list>` | the list, by its path. |

| Option             | What it does                                                                                                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--key=<string>`   | a letter and then up to nine letters or digits, such as ABC.                                                                                                                                                                                      |
| `--no-key`         | number no more items.                                                                                                                                                                                                                             |
| `--kinds=<string>` | the kinds, as a YAML or JSON list, - to read it from stdin: each a name, and if you like a color (blue, grape, …), an icon's name, under (the kinds it may sit under; [] for none, left out for any) and alone (false when it must sit under one) |
| `--default-kinds`  | the kinds Group and Item, an Item sitting under a Group or on its own.                                                                                                                                                                            |
| `--no-kinds`       | no kinds of item; what items say of theirs is left.                                                                                                                                                                                               |

```bash
todo-list-set /groups/users/todos/Garden --key GDN --default-kinds
todo-list-set ~/todos/Renovation --kinds '[{name: Room, icon: home, under: []}, {name: Job, under: [Room], alone: false}]'
todo-list-set ~/todos/Renovation --kinds - < kinds.yaml
```

With `JSON_OUTPUT=1`: The list as it is now: path, title, group, open, total, key and kinds.

### `todo-lists`

List the todo lists you can see: your own, then those in the shared homes of your groups.

<small>reads only</small>

```text
todo-lists
```

```bash
todo-lists
```

With `JSON_OUTPUT=1`: One entry per list: path, title, group (absent for your own), open, total, and its columns (path, title, stage) in their order.

### `todo-members`

List who an item of a todo list may be given to: the members of the list's group, or you for a list of your own.

<small>reads only</small>

```text
todo-members <list>
```

| Argument | What it is             |
| -------- | ---------------------- |
| `<list>` | the list, by its path. |

```bash
todo-members /groups/users/todos/Shopping
```

With `JSON_OUTPUT=1`: One entry per person: username and name.

### `todo-mine`

List what is left for you to do: items not done given to you on any list, and your own lists' items not done given to nobody, soonest due first, each with its column; with --done the done ones too.

<small>reads only</small>

```text
todo-mine [--done]
```

| Option   | What it does                                                   |
| -------- | -------------------------------------------------------------- |
| `--done` | the done ones as well, those in a list's done/ (not archived/) |

```bash
todo-mine
todo-mine --done
```

With `JSON_OUTPUT=1`: One entry per item, as todo-items gives them, with listTitle, group, columnTitle and stage (todo, doing or done).

### `todo-move`

Move a todo item to another column of its list's board, at its end, or put it just before or just after another item, with an order between its new neighbours'. Into done/, or another column that is done, it is marked done, and out of one not done. What sits under it stays where it is.

<small>changes things</small>

```text
todo-move [--column=<path>] [--before=<path>] [--after=<path>] <item>
```

| Argument | What it is                                                                 |
| -------- | -------------------------------------------------------------------------- |
| `<item>` | the item, by its path or, on a list with a key, its number such as ABC-42. |

| Option            | What it does                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| `--column=<path>` | the column: the list itself (Todo), or a folder in it such as its done/.                          |
| `--before=<path>` | the item to put it before, in whichever column that is: by its path, its number or its file name. |
| `--after=<path>`  | the item to put it after, in whichever column that is: by its path, its number or its file name.  |

```bash
todo-move /groups/users/todos/Shopping/2026-11-05-140322.md --column '/groups/users/todos/Shopping/In the basket'
todo-move /groups/users/todos/Shopping/2026-11-05-140322.md --before /groups/users/todos/Shopping/2026-11-04-091500.md
```

With `JSON_OUTPUT=1`: The item as it is now, at its new path, with its column and order.

### `todo-set`

Change a todo item's title, its description, the day it is due, who is to do it, its kind or the item it sits under. A kind or parent is checked against the list's kinds.

<small>changes things</small>

```text
todo-set [--title=<string>] [--description=<string>] [--due=<string>] [--no-due] [--assignee=<user>] [--no-assignee] [--kind=<string>] [--no-kind] [--parent=<string>] [--no-parent] <item>
```

| Argument | What it is                                                                 |
| -------- | -------------------------------------------------------------------------- |
| `<item>` | the item, by its path or, on a list with a key, its number such as ABC-42. |

| Option                   | What it does                                                                                       |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| `--title=<string>`       | its new title.                                                                                     |
| `--description=<string>` | what the file says under the title, in markdown, in place of what it said; empty for none.         |
| `--due=<string>`         | the day it is due, as YYYY-MM-DD.                                                                  |
| `--no-due`               | it is due on no particular day.                                                                    |
| `--assignee=<user>`      | who is to do it: a member of the list's group, or you on a list of your own.                       |
| `--no-assignee`          | it is nobody in particular's.                                                                      |
| `--kind=<string>`        | its kind, one of the list's kinds.                                                                 |
| `--no-kind`              | it is of no kind.                                                                                  |
| `--parent=<string>`      | the item of the same list it sits under: by its path, its number such as ABC-12, or its file name. |
| `--no-parent`            | it sits under no other item.                                                                       |

```bash
todo-set /groups/users/todos/Shopping/2026-11-05-140322.md --due 2026-11-20 --assignee anna
todo-set GDN-7 --parent GDN-3
```

With `JSON_OUTPUT=1`: The item as it is now.

# Writing a module

A module is how EiN learns to do something new: its commands, pages, background services, settings
and pipelines come in one folder that you can install on any EiN. This page is for developers. It
walks through a small module from its first file to publishing it, and shows where each kind of
part goes.

## What a module is

A module is a folder with a `mod.json` at its top, kept in a repository of its own named
`module-<name>`. Core knows no module by name: the [Archive](../archive/index.md), the
[Assistant](../assistant/index.md) and the media service client, `ems`
([The media service](../ems/index.md)), are modules like the one you write, and you can read their repositories to see any part on
this page at full size.

When EiN sets a module up, it finds most of what the module brings by where it is in the folder.
The manifest says who the module is, what it shares with other modules, and what it adds to
machinery core already has. Nothing in the manifest is code.

| In the module             | What EiN does with it at setup                                                                                                                                                                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mod.json`                | Reads and checks it; refuses the module when it is wrong                                                                                                                                                                                              |
| `bin/`                    | Adds the folder to every shell's `PATH`; each file is a command, in bash or TypeScript                                                                                                                                                                |
| `services/<name>/`        | Registers and enables a background service: `start.sh` with a `config.json`; a single script `services/<name>` is wrapped in a folder of its own                                                                                                      |
| `pipelines/*.yaml`        | Registers each pipeline definition                                                                                                                                                                                                                    |
| `ui/`                     | Bundles the pages `mod.json` names; links `ui/nav.json` as the module's sidebar and top-bar entries                                                                                                                                                   |
| `ui/index.html`           | Links a built `ui/` as a site of its own, `/var/www/<name>`                                                                                                                                                                                           |
| `etc/config`              | Links it as `/etc/config.d/<name>`: the module's own choice of settings                                                                                                                                                                               |
| `etc/<x>.d/`              | Links it as `/etc/<x>.d/<name>`, for the module that reads that folder; `mod install` restarts the services that read it when it changes ([`dropIns`](manifest.md#dropins))                                                                           |
| `etc/` (anything else)    | Copies it into `/etc`, and updates a file there that nobody has changed ([`etcVersions`](manifest.md#etcversions))                                                                                                                                    |
| `lib/`, `types/`, `test/` | Nothing; ordinary source, reached through the manifest's `imports` and `exports`                                                                                                                                                                      |
| `setup.sh`                | Runs it, as the administrator, at the end of each setup: as the module is installed, updated and at every start of EiN; for what the module fetches once, which the script fetches only when it is not there. Its failure is said, not a failed setup |
| `uninstall.sh`            | Runs it when the module is removed                                                                                                                                                                                                                    |

![A module's folder beside what EiN makes of each part at mod setup: mod.json is checked and its settings, node types, archive roots and indexes registered; bin/ becomes commands on every shell's PATH; services/ are registered in /etc/services and enabled; pipelines/ are defined in /var/pipelines/definitions; ui/ gives pages bundled by ui-build and sidebar and top-bar entries linked into /etc/ui/nav.d; etc/ gives settings values and drop-ins, linked, and other files copied once into /etc; and uninstall.sh, dashed, runs when mod remove takes the module away](../diagrams/module.svg "EiN finds most of a module by where each part sits in its folder; mod.json says the rest.")

[The module manifest](manifest.md) describes every field of `mod.json`. This page uses the few a
first module needs.

## Before you start

You need:

- An EiN you are the administrator of, to install the module on while you work. A test
  installation is better than the one holding your family's archive.
- A place for the module's files that you can edit, on the machine EiN runs on.
- For publishing, a repository on GitHub, Forgejo or Gitea.

You do not need a copy of EiN's source to write a module: EiN bundles a module's pages and runs its
TypeScript itself. To type-check a module and run its tests you work inside a checkout of core,
which [Building from source](source.md) sets up.

There is no command that makes a new module for you. Start from the folder below, or copy a small
published module such as `module-ems` and cut it down.

## Lay out the module

This page builds `recipes`, a module that keeps the Wrenfield family's recipes as nodes under
`/archive/recipes`, with a command to add one, a command to list them and a page that shows them:

```text
module-recipes/
├── mod.json
├── bin/
│   ├── recipe-add          a command in bash
│   └── recipe-list         a command in TypeScript
├── ui/
│   ├── nav.json            its sidebar entry
│   └── pages/
│       └── recipes.tsx     its page
└── docs/
    └── index.md            its guide
```

The module's name is lower case, digits and hyphens. It is the folder's name under
`/usr/modules`, the owner EiN shows beside its commands and settings, and the prefix of its import
aliases (`@recipes/…`).

## Write the manifest

Start `mod.json` with who the module is and the core it is written for:

```json
{
  "name": "recipes",
  "version": "0.1.0",
  "description": "The family's recipes: who cooked what, for how many",
  "author": "Ruby Wrenfield",
  "license": "MIT",
  "coreApi": "^0.6.0",
  "roots": ["/archive/recipes"],
  "nodeTypes": [
    {
      "type": "recipe",
      "label": "Recipe",
      "category": "content",
      "root": "/archive/recipes",
      "description": "One dish: its title and how many it serves."
    }
  ],
  "ui": {
    "routes": { "/recipes": "ui/pages/recipes.tsx" }
  }
}
```

| Field         | What it does here                                                                                                                                                                                   |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | The module's name; it must match the folder it is installed in                                                                                                                                      |
| `version`     | Its semver version, which other modules' `dependencies` ranges are checked against                                                                                                                  |
| `description` | One sentence for `mod list`, **Settings → Modules** and the documentation                                                                                                                           |
| `genre`       | Its genre, named as libretro's database names genres (`Shooter`, `Strategy`, `Platform`, `Role-playing (RPG)`), so that **Genre** on the Games page puts one genre's games of every module together |
| `coreApi`     | The range of core's module API the module is written against; `mod setup` refuses it when this core does not satisfy it                                                                             |
| `roots`       | Folders under `/archive` the module's content lives in; setup creates a missing one and nothing ever removes one                                                                                    |
| `nodeTypes`   | The node types it defines, for the documentation; one with a `root` is what an `@` in the search box completes to, and a `searchable` one is found on the Search page, with its own icon and colour |
| `ui.routes`   | Its pages, each route with the file that draws it                                                                                                                                                   |
| `ui.workers`  | Web Workers its pages start, each name with its script                                                                                                                                              |

`mod info` on any installed module shows the range it asks for under **Core API**, followed by the
core API this EiN provides, which `system-info` also shows on its `api` line. A module without `coreApi` still installs,
with a warning.

## Add a command in bash

A file in `bin/` that starts with `#!bash` is a command written in EiN's shell language. The `arg`
builtin declares its arguments, which gives it `--help`, <kbd>Tab</kbd> completion and an entry in
the command reference, the same as EiN's own commands. Write `bin/recipe-add`:

```bash
#!bash
arg --desc "Add a recipe"
arg --effect write
arg '<title>' string "The dish, as the family calls it"
arg -s --serves number "How many it serves"
arg --example "recipe-add 'Apple cake' --serves 8"
arg --returns "nothing; the recipe node is created."
arg --export

name=$(echo "$TITLE" | tr ' ' '_' | tr -cd 'A-Za-z0-9_-')
mknode -t recipe "/archive/recipes/$name" --as "title=$TITLE" --as "serves=$SERVES" || exit 1
echo "added /archive/recipes/$name"
```

`arg --export` reads the arguments and sets `$TITLE` and `$SERVES`. A command run this way runs
with the access of whoever runs it, like any script. [The shell language](../shell/bash.md#give-a-script-options-and-help-with-arg)
lists every form `arg` takes.

Say what the command does to the system with `arg --effect read` or `write`. With the Assistant
installed, the assistant runs a `read` command at once and shows a `write` to the person first; a command that says nothing is
treated as a write.

## Add a command in TypeScript

A file in `bin/` that starts with `#!ts` is a TypeScript command. Its default export is a function
that takes the command object and returns an exit code, and carries a `spec` that describes it.
Write `bin/recipe-list`:

```ts
#!ts
import type { CmdReturn, Command } from '@ein/client';

const ROOT = '/archive/recipes';

const recipeList = async (cmd: Command): CmdReturn => {
  const entries = await cmd.sys.vfs.children(cmd.access, ROOT).catch(() => []);
  const recipes = entries
    .filter((entry) => entry.node.type === 'recipe')
    .map((entry) => ({
      path: `${ROOT}/${entry.name}`,
      title: String(entry.node.attrs.title ?? entry.name),
      serves: String(entry.node.attrs.serves ?? ''),
    }));

  if (cmd.json) await cmd.writeJSON(recipes);
  else for (const recipe of recipes) await cmd.writeLn(`${recipe.title}  (serves ${recipe.serves || '?'})`);
  return 0;
};

recipeList.spec = {
  name: 'recipe-list',
  effect: 'read' as const,
  description: 'List the recipes, with how many each serves',
  args: [],
  flags: [],
  examples: ['recipe-list'],
  returns: 'One entry per recipe: path, title and serves.',
};

export default recipeList;
```

A `#!ts` command runs inside EiN's own process, with all of its permissions. EiN therefore runs one
only from a module under `/usr/modules`, where only the administrator can put files. The same file
anywhere else, a home folder included, stops with
`a #!ts command runs only from a module in /usr/modules` and status `126`. A person's own commands
are bash scripts.

Module code imports from core only `@ein/client`, the module API. What a command uses most:

| Member                                           | What it is                                                                                                      |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `cmd.args`                                       | The words after the command's name; read flags from them with `parseArgs`, which refuses one you do not declare |
| `cmd.json`                                       | True when the caller wants JSON, as the Web UI and `JSON_OUTPUT=1` do                                           |
| `cmd.writeLn`, `cmd.writeJSON`, `cmd.writeError` | Write a line, a JSON answer, or a line on stderr                                                                |
| `cmd.stdin`                                      | Standard input: `for await (const line of cmd.stdin.lines())`, or all of it with `cmd.stdin.text()`             |
| `cmd.execute(script, { stdin })`                 | Run a shell line and get its `code`, `stdout` and `stderr`; quote paths with `shq`, and pass text as `stdin`    |
| `cmd.progress(fraction)`                         | Say how much of the work is done, 0 to 1; a pipeline step shows it under Ongoing, and it keeps it off quiet     |
| `cmd.sys.vfs`                                    | The tree, read and written with `cmd.access`, the caller's access: nodes, their content, queries and searches   |
| `cmd.env`, `cmd.cwd`                             | The caller's environment, settings included, and working folder                                                 |
| `cmd.interrupted`, `cmd.onInterrupt`             | Whether the person pressed <kbd>Ctrl</kbd>+<kbd>C</kbd>, and a handler for it                                   |

`systemDay()` is today's date in EiN's time zone, `YYYY-MM-DD`, for a command given no day, and
`systemDay(at)` the date it was at a time in milliseconds. `new Date().toISOString()` gives the date in
UTC, which is another day for some hours around midnight. A module that uses it needs
`"coreApi": "^0.16.35"`.

To change a file by what it says, such as one entry of a list, use `cmd.sys.vfs.rewrite`:

```ts
await cmd.sys.vfs.rewrite(cmd.access, '/archive/recipes/shopping.txt', (text) => `${text}milk\n`);
```

It hands your function the file's text and puts the answer in its place in one step. Changes to one
file wait for each other, so two people adding a line at the same moment both keep theirs. Nobody
reads the file empty in between, as they can when it is opened with `mode: 'w'` and then written.
The file must exist: make it first with `cmd.sys.vfs.ensure`. Answer `undefined` to leave it as it
is. Do not rewrite the same file again from inside the function, which would wait forever. Everyone
who changes the file has to use `rewrite`: a plain write does not wait for it. A module that uses it needs `"coreApi": "^0.16.20"`.

Write a small text file whole the same way, with a function that answers the new text: `rewrite(cmd.access, path, () => text)`.

Whoever opened a [share link](../admin/permissions.md#visitors-and-share-links) to a node reads its attributes too. When yours
say something for the household alone, name the ones a visitor may read in the same write:

```ts
await cmd.sys.vfs.update(cmd.access, path, { attrs: { note, [VISITOR_ATTRS_ATTR]: ['title'] } });
```

EiN keeps every other attribute from them, those added later included, but for what the content is
served by, such as its name, type and size. On a folder, the list is given to each file
and folder made in it or moved there, and to what a moved folder holds. A module that uses it needs `"coreApi": "^0.16.55"`.

And the parts of `spec`:

| Field         | What it says                                                                                                                                                                       |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | The command's name, the same as the file's                                                                                                                                         |
| `description` | What it is for, in one line, for `--help`, the command reference and the assistant                                                                                                 |
| `args`        | Each positional argument: `name`, `type` (`string`, `path`, `user`, `group`, `command`, `number`, `subcommand`) and `description`                                                  |
| `flags`       | Each flag: `name`, `type` (`bool` for a switch) and `description`                                                                                                                  |
| `effect`      | `read` or `write`; a reading command marks the arguments or flags that make it a write with `writes`                                                                               |
| `assistant`   | `false` keeps the command from the Assistant, which then neither finds nor runs it; for what its model, perhaps another company's, may not read (module contract 0.16.92 or later) |
| `examples`    | One or two real command lines                                                                                                                                                      |
| `returns`     | What it answers with under `JSON_OUTPUT=1`, in a sentence                                                                                                                          |
| `admin`       | `true` when only an administrator may run it; for anyone else it is left out of completion and the reference                                                                       |
| `json`        | `false` for a command that writes text even when JSON is asked for                                                                                                                 |

A command may import packages through the manifest's `imports`, such as
`"@std/path": "jsr:@std/path@^1.1.3"`, and files of its own through aliases named after the module,
such as `"@recipes/store": "./lib/store.ts"`. A file outside the module is reached only through
another module's exports (see [Use another module](#use-another-module)).

## Try the module on your EiN

With the standard installation, EiN keeps the modules it installs in `modules/` in its data folder,
`~/ein/data/modules` unless you chose another data folder, which EiN sees as `/var/lib/modules`.

1. Put the module's folder there under the module's name, and make its commands executable:

   ```bash
   # on the machine EiN runs on
   cp -r ~/src/module-recipes ~/ein/data/modules/recipes
   chmod 755 ~/ein/data/modules/recipes/bin/*
   ```

2. Link it among the installed modules and set it up:

   ```bash
   # in EiN's terminal, as the administrator
   ln -s /var/lib/modules/recipes /usr/modules/recipes
   mod setup recipes
   ```

   Setup says what it did, with lines like these:

   ```text
   Setting up module 'recipes'...
     roots: /archive/recipes
     Added /usr/modules/recipes/bin to PATH
     Linked navigation at /etc/ui/nav.d/recipes.json
   Module 'recipes' setup complete
     recipes: built, 3.1 KB in 820 ms
   ```

   The last lines come from bundling every module's pages, one line per module.

3. Try the commands. `mod setup` added `bin/` to `PATH` in `/etc/bashrc`, which every shell reads again before its next command, an open terminal tab included:

   ```bash
   # in EiN's terminal
   recipe-add "Peggy Wrenfield's apple cake" --serves 8
   recipe-list
   recipe-list --help
   ```

4. Reload the web page. **Settings → Modules** lists `recipes` as **Active**, and its panel shows
   what it brings.

Restarting EiN does step 2 for you: at every start EiN links each folder in `/var/lib/modules` that
has a `mod.json` and sets every module up, in the order of their dependencies.

> [!WARNING]
> `mod remove recipes` deletes a module's folder in `/var/lib/modules` along with its link. Keep
> your working copy, and its git history, somewhere else and copy it in.

## Change it and see the change

What you have to do after an edit depends on what you changed:

| You changed                                      | To see it                                                          |
| ------------------------------------------------ | ------------------------------------------------------------------ |
| A file in `bin/`                                 | Nothing: the next run uses it                                      |
| A file in `lib/` that a `#!ts` command imports   | `mod setup recipes`, which drops the commands EiN has loaded       |
| `mod.json`: settings, node types, roots, indexes | `mod setup recipes`                                                |
| A new file in `services/` or `pipelines/`        | `mod setup recipes`, then `service start <name>` for a new service |
| A page, or anything it imports                   | `ui-build recipes`, then reload the web page                       |
| `ui/nav.json`                                    | Reload the web page                                                |

EiN keeps a loaded TypeScript command against its file alone, so an edited `lib/` file reaches a
command when the command's own file changes, after `mod setup`, or after EiN restarts.

## Add a page and a sidebar entry

A module's pages are React components. EiN bundles them itself, from the module's files, whenever
modules are set up; there is no build step on your side and nothing is fetched from the network.

1. Name each route and the file that draws it in `mod.json`, as above:
   `"ui": { "routes": { "/recipes": "ui/pages/recipes.tsx" } }`. A route is a path below `/`, of
   literal and `:param` segments, such as `/recipes/:name`.

2. Write the page. Its default export is the component:

   ```tsx
   import { Stack, Table, Title } from '@mantine/core';
   import { EmptyState, PageLoader } from '@ein/ui/components';
   import { useCommand } from '@ein/ui/hooks';

   type Recipe = { path: string; title: string; serves: string };

   export default function Recipes() {
     const { data, loading, error } = useCommand<Recipe[]>('recipe-list');
     if (loading) return <PageLoader />;
     if (error) return <EmptyState title='Recipes could not be read'>{error.message}</EmptyState>;
     if (!data?.length) return <EmptyState title='No recipes yet'>Add one with recipe-add.</EmptyState>;
     return (
       <Stack>
         <Title order={2}>Recipes</Title>
         <Table>
           <Table.Tbody>
             {data.map((recipe) => (
               <Table.Tr key={recipe.path}>
                 <Table.Td>{recipe.title}</Table.Td>
                 <Table.Td>{recipe.serves}</Table.Td>
               </Table.Tr>
             ))}
           </Table.Tbody>
         </Table>
       </Stack>
     );
   }
   ```

   `useCommand` runs a command in the reader's own shell, as JSON, and keeps its answer. A page reads
   and changes the tree only through commands, which is why each part of a module that the Web
   UI shows has a command behind it.

3. Give it a sidebar entry in `ui/nav.json`:

   ```json
   {
     "sidebar": [
       { "id": "recipes.list", "section": "browse", "label": "Recipes", "icon": "tools-kitchen-2", "to": "/recipes", "order": 60 }
     ]
   }
   ```

4. Run `ui-build recipes` and reload the web page. **Recipes** is in the sidebar's **Browse**
   section.

A page imports only what the Web UI lends it, its own files, and anything at all with
`import type`:

| Import                                                                                   | What it is                                                                                    |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `react`, `react-dom`                                                                     | React, the one the Web UI runs                                                                |
| `@mantine/core`, `@mantine/dates`, `@mantine/hooks`                                      | The Mantine components the interface is built with                                            |
| `react-router-dom`                                                                       | Routing: `Link`, `useParams`, `useNavigate`, `useSearchParams` and the like                   |
| `@preact/signals-react`, `@hello-pangea/dnd`                                             | Signals, and drag and drop                                                                    |
| `@ein/ui/components`, `@ein/ui/hooks`, `@ein/ui/lib`, `@ein/ui/signals`, `@ein/ui/theme` | The interface's own parts                                                                     |
| `@ein/api`                                                                               | The shapes core's commands answer with, and the rules both sides share, such as `textMatches` |
| `@ein/paths`                                                                             | Core's path names                                                                             |
| Your module's files, CSS and CSS modules included                                        | By relative path or through its `imports`                                                     |
| A script EiN serves, by its path: `import('/file/usr/modules/recipes/glue.js')`          | Not bundled; the browser loads it when the import runs                                        |

Anything else stops the build with a message naming the file and the import.

A page writes a date or a time with `formatDateTime`, `formatDate` or `formatTime` from `@ein/ui/lib`,
which take the options `toLocaleString` takes, or with `dateTimeFormat` where it needs an
`Intl.DateTimeFormat`. They follow the reader's **Date and time format**; `toLocaleString` and a
bare `Intl.DateTimeFormat` follow the browser's language instead, which gives an English browser a
12-hour clock. `deno lint` refuses those in a page (the rule `ein/ui-date-locale`): `toLocaleDateString`,
`toLocaleTimeString`, `toLocaleString` on what reads as a date, and an `Intl.DateTimeFormat` without
a locale. A number's `toLocaleString()` stays allowed.

### A page of things

A page that lists things people know by their looks, as recipes are, takes the parts EiN's own pages
of [albums, people and devices](../guide/interface.md#start-cards-and-list) are made of, all from
`@ein/ui/components`:

| Part         | What it draws                                                                                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `BrowsePage` | The header with **Start**, **Cards** and **List**, the filter box as `input` and the `choices` beside it. It keeps the tab in the address, and hands the one to draw to its child    |
| `Shelf`      | A row of cards that scrolls sideways and goes round. Without `items` it stands with empty cards, and with none it is not there. `onNear` is the moment to ask for what only it shows |
| `CardGrid`   | Every card, those near the screen drawn                                                                                                                                              |
| `EntityCard` | One thing: its `cover`, a path in EiN's tree, its `title`, a line of `description`, and `flip`, the pictures the pointer goes through                                                |
| `NameList`   | A line for each, in columns, and what they stand under as `group`                                                                                                                    |

Put names in order with `compareNames` and group a list by `initialOf`, both from `@ein/ui/lib`: they
follow the [archive's language](../reference/settings.md#cfg_language), where `localeCompare` would
follow each reader's browser.

Here `recipe-list` also answers `cover`, the path of a recipe's picture, and `routeOf` gives the
address of a recipe's page:

```tsx
export const handle = { fullBleed: true };

const keyOf = (recipe: Recipe) => recipe.path;
const card = (recipe: Recipe) => <EntityCard title={recipe.title} href={routeOf(recipe)} type='recipe' cover={recipe.cover} />;

export default function Recipes() {
  const [text, setText] = useUrlParam('q');
  const { data } = useCommand<Recipe[]>('recipe-list');
  const shown = (data ?? []).filter((recipe) => matchesText([recipe.title], text));
  return (
    <BrowsePage title='Recipes' pattern='mixed' narrowed={Boolean(text)} input={<ListFilterInput value={text} onChange={setText} what='recipes' />}>
      {(view) => {
        if (view === 'start') return <Shelf title='Newest' items={data?.slice(0, 20)} itemKey={keyOf}>{card}</Shelf>;
        if (view === 'cards') return <CardGrid items={shown} itemKey={keyOf}>{card}</CardGrid>;
        return <NameList items={shown} itemKey={keyOf} line={(recipe) => ({ name: recipe.title, href: routeOf(recipe), cover: recipe.cover })} />;
      }}
    </BrowsePage>
  );
}
```

`narrowed` says that the box or a choice leaves only some of them: **Start** then asks for the cards
instead of the shelves. `CardLookProvider` around cards says what they have in common, such as the
`aspect` of their pictures. The cards on the Search page are EiN's to draw, with the icon, colour and
facts that the type's [`nodeTypes`](manifest.md#nodetypes) entry names.

### Where an entry opens a route

A module gives the Web UI entries and routes, nothing more. Each entry says where its route
opens:

| Entry     | Where it appears                                                                                                                                                                                                  |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sidebar` | In a section of the sidebar (`main`, `explore`, `browse`, `system`); needs `section`, `label`, `icon` and `to`                                                                                                    |
| `topbar`  | A button in the top bar, or a row of a dropdown it names as `parent`, such as `ui.create`, the **Create** menu                                                                                                    |
| `panels`  | Inside another page, at a `slot` it names, such as `system.tabs` (a tab of the **Status**), `device.tabs` (a tab of a device's page), `nodes.tools` or `settings.views` (a page under **Set up** on **Settings**) |

A top-bar entry's `action` is `{ "navigate": "/recipes" }` for the page, `{ "dialog": "/recipes/new" }`
for the dialog over it, `{ "drawer": … }` for the side drawer and `{ "fullscreen": … }` for over
everything; `{ "run": … }` runs a command line instead, and with `navigate` beside it goes where the
command's answer says. Each entry's `id` is `<module>.<name>`. `icon` is a Tabler icon name. `admin: true` shows
an entry to administrators only, `signedIn: true` to people who are signed in, `writes: true` to people who are signed in
and may change things (not while the sign-in shows things as a group: give it to what only writes, a **New** entry or an
upload; in a page, `mayWrite` from `@ein/ui/signals` and `writesNothing` from `@ein/ui/lib` say the same for a button of
your own, and `canWrite` for one node), `group: "<group>"` to that group's
members and administrators, and `app: true` only in the EiN app for Android, never in a browser. `ui-nav` prints the
navigation as the reader gets it, with a warning for each entry it left out and why.

The administrator and each person can move, rename and hide a module's entries;
[Your sidebar and top bar](../guide/customizing.md) shows how.

To make nodes of your type into links wherever EiN shows them, in search results, completions and
the node explorer, name the route that opens one in `mod.json`:
`"ui": { "open": { "recipe": "/recipes/{name}" } }`. `{name}` is the node's last path segment,
`{parent}` the one before it and `{path}` its whole path. Files of your own under a folder open the
same way by the folder: `"/etc/things/": "/things/{rest}"`
([`ui.open`](manifest.md#uiopen)).

A page that draws something to drag and zoom, as a map or a diagram, takes the gestures from
`usePanZoom` in `@ein/ui/hooks`: dragging, pinching, the wheel about the cursor and a double tap,
with `ignore` for what on the drawing keeps a press to itself, such as a card dragged on it. The
family tree draws with it, and so does the Automation module's graph.

A graph of cards joined by wires, as the automation editor and the map of the pipelines draw it, is
`useGraphView` in `@ein/ui/hooks` with `GraphCanvas`, `GraphCard` and `GraphWire` in
`@ein/ui/components`; `placeNodes` in `@ein/api` places the cards left to right as their wires go.

Cards may be of any size and stand anywhere, as on a board of notes and pictures. A `GraphCard`
without a `title` is a frame alone, which its children fill. To join such cards, `lineBetween` in
`@ein/ui/lib` answers the straight line from the edge of one to the edge of the other; `GraphWire`
draws it, with `linePath` of it as `d` and, for a line with a direction, `arrowHead` of it as `heads`.

### A Web Worker for a page

Work that would stall the page, such as a solver, a decoder or a program compiled to WebAssembly,
runs in a Web Worker. Name the worker and its script in `mod.json`
([`ui.workers`](manifest.md#uiworkers)):

```json
"ui": {
  "routes": { "/solver": "ui/pages/solver.tsx" },
  "workers": { "solver": "ui/solver/worker.ts" }
}
```

The script runs in the worker. It may import your module's own files and what the modules it
depends on export, but nothing the Web UI lends a page: a worker has no React, Mantine or
`@ein/ui/*`.

```ts
// ui/solver/worker.ts
import { solve } from './solve.ts';

declare const self: DedicatedWorkerGlobalScope;

self.onmessage = (event: MessageEvent<string>) => self.postMessage(solve(event.data));
```

The page starts it with `moduleWorker` from `@ein/ui/lib`, by your module's name and the worker's,
which gives a `Worker` of type `module`; the options are a `Worker`'s, `name` among them, without
`type`. It throws when the module has no worker of that name, for example before `ui-build` has
run since the field was added.

```tsx
import { useEffect, useState } from 'react';
import { moduleWorker } from '@ein/ui/lib';

export default function Solver() {
  const [answer, setAnswer] = useState('');
  useEffect(() => {
    const worker = moduleWorker('recipes', 'solver');
    worker.onmessage = (event: MessageEvent<string>) => setAnswer(event.data);
    worker.postMessage('2 + 2');
    return () => worker.terminate();
  }, []);
  return <p>{answer}</p>;
}
```

The worker reads files from EiN as the person on the page, with their session: `fetch('/file/…')`,
an `XMLHttpRequest`, synchronous too, for a byte range of a file (`Range: bytes=0-1023`), and
`import('/file/usr/modules/recipes/…')` for a script the module keeps outside the build, such as a
program's JavaScript glue. It may compile WebAssembly, and draw on an `OffscreenCanvas` the page
hands it. `deno task check` checks a TypeScript worker with the `webworker` library instead of the
`dom` one a page gets, so `document` is an error in it and `FileReaderSync` is not.

## Add a setting

A module owns settings by listing them in `mod.json` under `config.options`. Setup adds them to
**Settings** and `config`; the values live in `/etc/config` and each person's `~/.config`, and every
shell sees them as environment variables.

```json
"config": {
  "options": [
    {
      "key": "CFG_RECIPES_DEFAULT_SERVES",
      "scope": "system",
      "type": "number",
      "default": "4",
      "label": "Servings when none is given",
      "description": "How many a recipe serves when it was added without saying.",
      "group": "Recipes"
    }
  ]
}
```

A command reads it as `$CFG_RECIPES_DEFAULT_SERVES`, or `cmd.env.CFG_RECIPES_DEFAULT_SERVES`. A
`user` setting is named `CFG_USER_…`, and a key to another service is a `secret` named `CFG_…_KEY`,
which no shell sees. [The module manifest](manifest.md) lists every key of an option, and
[Configuration](../admin/configuration.md) explains how the values are layered.

A module that wants a setting, its own or core's, to have a value of its choosing writes it in
`etc/config`, as `export KEY='value'` lines. Setup links the file as `/etc/config.d/<name>`; a value
the administrator sets wins over it. The `ems` module's names its text embedder this way:

```bash
export CFG_TEXT_EMBEDDER='ems-text-embed'
```

### Give a settings view

Settings that belong together, such as a service's address and its key, are easier to set up on a
page of their own than one by one in their category. A module gives such a page as a route and a
`settings.views` panel in `ui/nav.json`; **Settings → System** lists it under **Set up**, before the
categories, and the module's own **Settings** tab under **Settings → Modules** shows it before its
settings. `description` is the line under its name:

```json
"panels": [
  {
    "id": "recipes.source",
    "slot": "settings.views",
    "label": "Recipe source",
    "description": "Where new recipes come from, and the key it takes.",
    "icon": "chef-hat",
    "route": "/settings/recipe-source",
    "admin": true
  }
]
```

The page reads the settings with `useConfig('system')` from `@ein/ui/hooks` and saves them with its
`saveAll({ KEY: 'value', … })` or `resetAll([KEY, …])`, one `config set KEY=VALUE…` or
`config unset KEY…`: all are checked before any is written, and a service that reads several
restarts once. `SaveBar` and `useViewSave` from `@ein/ui/components` give it the Save and Cancel
every such page has and say what the save restarted or why it failed; `settingOf` picks one setting
from the table, and `SettingSource` draws its badge. It saves only what it changed, so a setting
left alone keeps its source. The page and the categories read the same settings, and a save
through either is seen by the other at once.

## Run something in the background

A service is a script EiN keeps running: a folder `services/<name>/` with a `start.sh` and a
`config.json`. Setup registers it, and enables it the first time it does: an administrator who
disables it keeps it disabled. EiN starts the enabled services when it starts, and
`service start <name>` starts one now.

```json
{
  "description": "Checks the recipes every hour",
  "restartPolicy": "on-failure"
}
```

```bash
# services/recipe-check/start.sh
while true; do
  recipe-list > /dev/null
  sleep 3600
done
```

| Key             | What it does                                                                                                                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `description`   | One line for the **Status**'s services and `service list`                                                                                                                                              |
| `restartPolicy` | `on-failure`, `always` or `never`; with a restart policy EiN starts a failed service again                                                                                                             |
| `maxRestarts`   | How many restarts within `restartWindow` before the service stays failed; 3 by default                                                                                                                 |
| `restartWindow` | That window, in milliseconds; 60000 by default                                                                                                                                                         |
| `stopTimeout`   | How long a stopping script may take before it is closed, in milliseconds; 5000 by default                                                                                                              |
| `env`           | Environment variables for the script                                                                                                                                                                   |
| `statusCommand` | A command answering the service's health in one line, shown beside its status                                                                                                                          |
| `checkCommand`  | A command answering checks for `health`, as JSON `[{ name, state, reason, docs? }]` with `ok`, `warn` or `fail`; `docs` is the page of this documentation that tells more, as `/docs/archive/places#…` |
| `gaugeCommand`  | A command answering meters for `top` and the **Status**, as JSON `[{ label, percent?, value }]`                                                                                                        |
| `workClass`     | `background` for a service whose work may wait behind people's: its database connections leave some free for them                                                                                      |

Module services use `"restartPolicy": "on-failure"`. A service whose name the module stops
shipping is stopped and removed at the next setup. [Services and logs](../admin/services-logs.md)
shows where a service's output goes.

A service that is one long `#!ts` command, such as one that keeps a connection open, may still be
putting its work away when a restart starts it again: once `stopTimeout` has passed, EiN no longer
waits for it. Run the work through `runAlone`, so that two runs never overlap:

```ts
import { type CmdReturn, type Command, runAlone } from '@ein/client';

const recipeWatch = (cmd: Command): CmdReturn =>
  runAlone(cmd, 'recipe-watch', async (stop) => {
    while (!stop.aborted) await checkRecipes(cmd, stop);
  });
```

`stop` is an `AbortSignal` that aborts when the service is told to stop. A new run waits for the one
before it to end when that one has been told to stop, and says so in the service's `stderr.log`.
Beside one that goes on it is refused with `recipe-watch: already running`, as when a person runs
the command by hand. A module that uses it needs `"coreApi": "^0.16.47"`.

## Talk live with a page

A module's service and its pages can talk while both run, such as a game several people play or a
board they draw on at once, through two node types of which nothing is kept:

- A **`socket`** is a conversation: the service listens on it, and each page connects to it, each
  connection carrying messages both ways between that page and the service alone.
- A **`stream`** is live bytes from one writer to any number of readers, such as a camera's video.

A page holds either open over a WebSocket at the node's address under `/file/`, with
`openNodeSocket(path, mode)` from `@ein/ui/lib`, which gives a `WebSocket` on the page's own host,
`ws:` or `wss:` as the page is, with its messages as `ArrayBuffer`s. The service opens the same node
as it opens a file.

### A conversation: a socket

The service makes the socket where its pages find it, open to the accounts that may join, and
listens on it:

```bash
# in EiN's terminal, or the service's setup
mknode -t socket -m 0666 /tmp/recipes/board
```

```ts
import { isSocketListener, type SocketConnection } from '@ein/client';

const listener = await cmd.sys.vfs.open(cmd.access, '/tmp/recipes/board', { mode: 'r' });
if (!isSocketListener(listener)) throw new Error('not a socket');
for (let connection = await listener.accept(); connection; connection = await listener.accept()) void answer(connection);

// Answers each message with itself, until the page leaves.
async function answer(connection: SocketConnection) {
  for (let message = await connection.read(65536); message.length > 0; message = await connection.read(65536)) await connection.write(message);
}
```

The page connects with `rw`:

```tsx
import { NODE_SOCKET_CLOSE, openNodeSocket } from '@ein/ui/lib';

const board = openNodeSocket('/tmp/recipes/board', 'rw');
board.onopen = () => board.send(new TextEncoder().encode('hello'));
board.onmessage = (event) => show(new Uint8Array(event.data));
board.onclose = (event) => {
  if (event.code === NODE_SOCKET_CLOSE.ended) startOver();
};
```

- **Who listens**: the socket's owner, or an administrator, opening it to read. A socket has one
  listener at a time; another is refused. A module's service runs as the administrator, so it
  listens on any socket it makes.
- **Who connects**: an account that may both read and write the socket, at `/file/<path>?mode=rw`,
  or with any mode that writes when it opens the node itself (`vfs.open` with `mode: 'w'`). While
  nobody listens the socket is closed with 4503.
- **`accept`** answers each connection in turn, and `undefined` once the listener is closed or the
  node removed. A connection's `peer` says who opened it: the account's `uid` and `gid`, and the
  share `link` it came through (below).
- **Messages** are binary, at most 8 MiB each, and arrive whole, each `send` one message and each
  `read` one message when its size holds it. What a page sends before the service accepts it waits
  in its connection.
- **Nobody waits for the other end.** An end that falls more than 8 MiB behind lets the connection
  go: the page's socket closes with 4001.
- **Either end closing ends the connection**: the page's close makes the service's `read` answer an
  empty message, and the service's `close` closes the page's socket with 1000. Closing the listener,
  or removing the node, ends every connection.

EiN runs its commands, services and pages' requests on one thread, so what a service reads and
writes itself waits while that thread is busy. A service whose answers must not wait, such as a
game's server, hands its pages' connections on to a `Worker` of its own: accepted with `handOn`, a
page's connection has a `port`, a `MessagePort` that carries its messages, each a `Uint8Array`,
straight between the page's WebSocket and whoever holds it.

```ts
for (let connection = await listener.accept(undefined, { handOn: true }); connection; connection = await listener.accept(undefined, { handOn: true })) {
  if (connection.port) worker.postMessage(connection.port, [connection.port]);
  else void answer(connection);
}
```

A connection handed on reads and writes nothing itself, but still ends as any other: its `read`
answers an empty message once the page has left, and its `close` closes the page's socket. A client
that is not a page, such as a command that opened the node, has no `port`.

### One writer, many readers: a stream

A stream carries one direction: the service writes it and every page reading it is given what it
writes from then on, or a page writes it for the service to read.

```bash
# in the service: the board's moves, for everyone watching
mknode -t stream -m 0644 /tmp/recipes/moves
```

```tsx
const moves = openNodeSocket('/tmp/recipes/moves', 'r');
moves.onmessage = (event) => show(new Uint8Array(event.data));
```

- **`mode=w`**: the socket is the stream's writer for as long as it is open. Each binary message is
  one write, and closing the socket ends the stream for its readers. A stream has one writer at a
  time: a second socket is closed with 4409.
- **`mode=r`**: each write comes as one binary message. A reader starts at the moment it opens, or
  at the latest point the writer marked as a start; what came before is gone. The writer's close
  closes the reader's socket with 1000, and the reader opens it again to go on.
- **Messages** are binary, and at most 8 MiB each. A reader is given each write whole, so between a
  page writing over a socket and a page reading over one, a message arrives as it was sent. A writer
  that writes in pieces of its own, such as `cat` or a program over SFTP, may pass on several
  messages as one write or one as several: give the messages a frame of your own, such as a length
  before each, when they pass through one.
- **Nobody waits for a reader.** A reader that falls more than 8 MiB behind is given what it holds
  and then closed with 4001.
- A stream is read or written, never both: a conversation is a socket.

### Who may open them, and how they end

Who may open either is decided as for any `/file/` address: as the account signed in, with the
node's own permissions, and only from EiN's own pages; a page from any other address cannot use the
sign-in. A file ticket (`?ticket=`) reads a stream instead, and never writes, and a share link's
visitor connects to the sockets under what the link opens (below). `nodeSocketUrl(path, mode)`
gives a socket's address without opening it. Any other node type is refused.

It is decided again while the socket is open. A socket closes with 4403 at once when its session
signs out or signs in as someone else, its account is disabled, deleted or taken out of the group
that let it in, or the node, or a folder on the way to it, is moved or its access changed so that the
account could no longer open it. A connection through a share link closes when the account that made
the link could no longer open it. Do not open it again by yourself after a 4403: it is refused until
the account is let in.

What could not open, and how a socket ended, is in its close code, with a reason a page can show.
All of them are in `NODE_SOCKET_CLOSE`:

| Code | `NODE_SOCKET_CLOSE` | What happened                                                                                  |
| ---- | ------------------- | ---------------------------------------------------------------------------------------------- |
| 1000 | `ended`             | The stream's writer closed, the node was removed under a reader, or the connection ended       |
| 1001 |                     | EiN is stopping                                                                                |
| 1003 | `unsupported`       | A text message, or a message from a stream's reader                                            |
| 1009 | `tooBig`            | A message over 8 MiB                                                                           |
| 1011 | `failed`            | Something failed in EiN                                                                        |
| 4001 | `behind`            | The reader, or one end of a connection, fell more than 8 MiB behind                            |
| 4400 | `badRequest`        | No `mode`, a mode the node does not open with, or a node that is neither a stream nor a socket |
| 4401 | `signIn`            | Not signed in, where visitors may not browse                                                   |
| 4403 | `forbidden`         | The account may not, or no longer, open the node in that mode, or the ticket does not open it  |
| 4404 | `notFound`          | Nothing at the path                                                                            |
| 4409 | `conflict`          | The stream has a writer already                                                                |
| 4410 | `gone`              | The node was removed under its writer, or the share link expired or was turned off             |
| 4503 | `unavailable`       | Nobody listens on the socket, or too many connections wait for its listener                    |

### Someone with no account here

Someone without an account here takes part through a share link made with `--sockets`
([Visitors and share links](../admin/permissions.md#visitors-and-share-links)): whoever holds it
reads what it opens, and connects to the socket nodes under it, a socket made since included, as
the account that made the link, until it expires or is turned off. Keep a module's sockets under the
node its link opens, as the games keep each game's servers in the game's folder, and give the link
the page that shows it:

```bash
# in EiN's terminal, as someone who may change the board's folder
share-link create /groups/family/board --page /board --sockets
# /s/Xq3…  opens /groups/family/board at /board, its sockets to connect to until …
```

A page makes the same link with `AccessButton` from `@ein/ui/components`, given
`link={{ page, sockets: true }}`. The visitor's page connects with `openNodeSocket(path, 'rw')`, as
anyone's does; a connection through the link is its maker's, and its `peer.link` is the link's id,
so the service can tell a visitor from the maker. When the link expires or is turned off, its
sockets close with 4410.

`openNodeSocket`, `nodeSocketUrl` and `NODE_SOCKET_CLOSE` came with core's module contract 0.15.71;
socket nodes, `isSocketListener`, `isSocketConnection` and `rw` with 0.15.74; and share links'
`--page` and `--sockets`, `peer.link` and `AccessButton`'s `link` with 0.15.79; and `accept`'s
`handOn` with 0.16.16: give a module that uses them all `"coreApi": "^0.16.16"`.

## React to changes with pipelines

A pipeline runs commands when something happens in the tree, such as a photo's metadata being read.
Each file in `pipelines/` defines one:

```yaml
name: recipe-photo
description: Link a photo of a dish to its recipe

trigger:
  on: media.metadata.extracted

steps:
  link:
    command: recipe-link $NODE_PATH
    description: Find the recipe the photo shows

options:
  maxAttempts: 2
  priority: 5
```

The events come from the modules that emit them: `media.metadata.extracted` is the Media module's,
so this module would list `media` in its `dependencies`. [Changes and pipelines](../concepts/pipelines.md)
explains triggers and steps, and [Processing and pipelines](../admin/processing.md) how to watch them
run. A definition the module stops shipping is removed at the next setup.

## Plug into search, the home page and other places

Core asks for some things by a command's name, so a module provides them by naming a command in
`bin/` after them. No manifest field is involved, and core never names your module:

| Command name     | What core does with it                                                                         |
| ---------------- | ---------------------------------------------------------------------------------------------- |
| `search-<x>`     | `search` asks it for hits; it answers `--kinds` with what it finds (`{ "kinds": ["recipe"] }`) |
| `news-<x>`       | The home page's news: what was added lately, `--limit N`                                       |
| `events-<x>`     | The home page's coming events, `--today YYYY-MM-DD --days-ahead A --days-past P --limit N`     |
| `onthisday-<x>`  | The home page's "on this day", `MM-DD --limit N`                                               |
| `members-<type>` | How a node of that type lists its members, for `search --under` and `members`                  |
| `subject-<kind>` | The media a subject has, for `search --subject <kind>:<ref>`                                   |
| `renamed-<x>`    | After `user-rename` and `group-rename`: `user <from> <to>` or `group <from> <to>`              |
| `moved-<x>`      | After nodes were moved: `-`, with a line of JSON on stdin for each move                        |

Each but `renamed-<x>` and `moved-<x>` is run with `JSON_OUTPUT=1` and answers a shape that `@ein/api` or `@ein/client` declares.
These prefixes are reserved: a command so named is asked, so do not use them for anything else.
A `search-<x>` in TypeScript is asked `--kinds` once, without the caller's variables and functions,
and its answer holds for everyone until EiN restarts, so it must not depend on who asks. One that
fails, and one written in bash, is asked again at every search.
For the home page, each entry carries a `title`, the `route` of your own page that draws it, and the
`path` of the node it is about.

A module that keeps usernames, group names or paths under `/home/<user>` or `/groups/<group>` in its files needs a
`renamed-<x>`, which writes the new name in them; what it keeps by uid or gid needs nothing, since
those stay. It runs as the administrator, once the account or group, its home and the settings have
the new name; for an account whose personal group is renamed along, first with `group` and then with
`user`. The rename is made by then, so when the command exits with anything but 0 the administrator
gets a warning with the line that runs it again: running it twice must be safe. What it writes on stderr
when it succeeds reaches the administrator too, in the terminal and in Settings: say there, a line for
each, what still has the old name and is for a person to change.

A module that keeps the path of any other node in a file's text, where a softlink would have followed the
node, needs a `moved-<x>`. It runs as the administrator five seconds or more after nodes were moved, whatever moved them,
with all the moves of that time: a line of JSON for each on stdin, in the order they were made.

```ts
import { followMoves, readPathMoves } from '@ein/client';

const moves = await readPathMoves(cmd); // from stdin with `-`, or the arguments <from> <to>
const now = await followMoves(cmd.sys.vfs, pathsInMyFile, moves); // old path → new path
```

`followMoves` answers only the paths that moved, on their own or with a folder they are in. One that leads
somewhere still is left out: a program that saves a file by moving the old one aside has put a new one
there. A command that fails is run again with the same moves, twice at most, and what it writes on stderr goes to the log of
the `path-follower` service.

Other jobs only one command may do are chosen by a setting the module sets in its `etc/config`:
`CFG_SEARCH_PARSER` reads the words typed in the search box, `CFG_COMMAND_FINDER` finds commands
by what they do, `CFG_PHONE_UPLOADS` answers the folder the photos of a phone go into that is let in
with [Nextcloud's app](../guide/phone.md#with-the-nextcloud-app), and `CFG_LANGUAGE_MODEL` and `CFG_TEXT_EMBEDDER` name the commands a module runs
for a language model or text vectors. The settings are in
[the settings reference](../reference/settings.md).

With the Assistant installed, what the assistant knows about your module's commands, and how to
give it more, is in [Teaching the assistant](../assistant/teaching.md). A module that brings a kind
of device registers a driver from one of its services; see [Writing a driver](drivers.md).

## Offer cards to dashboards

With the [Dashboards](../dashboard/index.md) module installed, a person puts cards on a dashboard
from those the installed modules offer. A card is a route of your module drawn inside a tile, and
the module offers it in `etc/dashboard.d/cards.json`, which `mod setup` links as
`/etc/dashboard.d/<module>/cards.json`. Nothing else is needed: the dashboard names no module, and
your module does not depend on it. The Todo module's list card:

```json
[
  {
    "name": "list",
    "label": "Todo list",
    "description": "One list's items not done yet, late ones first and then by when they are due.",
    "icon": "list-check",
    "color": "yellow",
    "route": "/cards/todo/list",
    "size": [4, 5],
    "min": [3, 3],
    "params": {
      "type": "object",
      "required": ["list"],
      "properties": {
        "list": { "type": "string", "format": "path", "title": "List", "x-choices": { "command": "todo-lists", "value": "path", "label": "title" } },
        "who": { "type": "boolean", "title": "Who is to do each", "default": true }
      }
    }
  }
]
```

| Field         | What it is                                                                                        | Default     |
| ------------- | ------------------------------------------------------------------------------------------------- | ----------- |
| `name`        | Lower case letters, digits and `-`; the card is `<module>.<name>`                                 | required    |
| `label`       | What the picker and the tile's header call it                                                     | required    |
| `route`       | The route that draws it, without a query; one of your `ui.routes`                                 | required    |
| `size`        | `[columns, rows]` a new one takes, of a dashboard 12 columns wide                                 | required    |
| `min`         | The smallest `[columns, rows]` it may be made                                                     | `[1, 1]`    |
| `description` | One sentence in the picker                                                                        | the label   |
| `icon`        | A [Tabler](https://tabler.io/icons) icon name                                                     | `puzzle`    |
| `color`       | A Mantine colour name, the kind colour of what it shows                                           | `gray`      |
| `frame`       | `titled` draws a header with its icon and title above the route; `plain` gives the route the tile | `titled`    |
| `params`      | A JSON Schema of an object: what a person sets, passed to the route in its query                  | no settings |

Each parameter has a `type` (`string`, `number`, `integer`, `boolean` or `array` of strings or
numbers), and may have a `title`, `description`, `default`, `minimum`, `maximum`, and `enum` or
`oneOf` (`{ "const": …, "title": … }`) for a fixed choice. `format` picks the input: `path` for a
node, `markdown`, `timezone`, `date` or `time`. `x-choices` lists the choices from a read command:
the form runs `command` as the person editing, with `JSON_OUTPUT=1`, and takes `value` and `label`
from each entry of its answer, or of the list at the key path `items` when the answer is not a list;
`{other}` in `command` is another parameter's value, so `"command": "device-show {device}",
"items": "endpointList"` lists a chosen device's endpoints. `where` keeps the entries whose fields
have one of the given values: `"where": { "type": "control" }` lists only its controls. The
form shows a hundred choices at a time and narrows them as the person types, so a command may list
thousands. `dashboard-card-add` checks a card's
values against its `params` before it puts it on.

The route is drawn with the values in its query, `/cards/todo/list?list=%2Fgroups%2F…&who=true`,
a list as the key repeated. Keep card routes under `/cards/<module>/`, a first segment none of your
pages use, and draw them to fill the tile: the tile is a size container, so `cqmin` units and
`clamp()` scale text with it. On a dashboard whose cards are pieces of the hat tiling, a `plain`
card is given the whole piece, jagged edge and all, and the tile says in `--dash-inset-top`,
`--dash-inset-right`, `--dash-inset-bottom` and `--dash-inset-left` how far in its words keep clear
of that edge: fill the piece with a picture or a colour, and pad the words with, say,
`padding: var(--dash-inset-top, 0.8em) var(--dash-inset-right, 1em) var(--dash-inset-bottom, 0.8em)
var(--dash-inset-left, 1em)`, which keeps your own padding on rounded cards. A card reads its own data as whoever looks at the dashboard and keeps
itself current, with `useNodeEvents` for what changes by events or `usePolledCommand` for what
changes on a clock. The third argument of `useNodeEvents` is called when the path has come to lead
elsewhere, such as when a softlink above it is pointed at another folder: read the data again then. On a screen opened from a [display link](../dashboard/screens.md) nobody is
signed in (`isAuthenticated` is false): draw no controls there and link nowhere, since every write
is refused. `dashboard-cards` lists what the modules offer and says what in a list could not be read.

## Offer games

With the [Games](../games/index.md) module installed, the **Games** page shows a card for each game
the installed game modules have, and plays each on a page that is the same for every game. A game
module brings only its engine, the commands that list and fetch its games, and the routes that hand
the engine to Games. Games, its commands and its documentation never name a game module, and nothing
of the game module's is in EiN: it depends on Games, as any module depends on another
([Use another module](#use-another-module)):

```json
"dependencies": { "games": "^0.1.0" }
```

Its pages are drawn by Games' components, which takes `"coreApi": "^0.15.75"` or later.

Games exports the contract a game module writes against: `@games/api`, the data (`GamesDropIn`,
`GameEntry`, `DropRule`, `MultiplayerSpec`, `ServerInfo`); `@games/adapter`, the engine's interface
(`GameAdapter`); `@games/page` and `@games/card`, the play page and the dashboard's card;
`@games/worker` and `@games/engine`, the two ends of the worker the engine runs in;
`@games/net` and `@games/host`, playing together; `@games/layout`, where a touch screen's sides
are; and `@games/cover` and `@games/png`, for covers. The examples below
are of `rover`, a module whose games are called Star Rover.

### Where games are

Every game is a node of type `game` in the archive, `/archive/games/<name>`, whatever module plays
it. It holds the module's files of the game, a ROM, a WAD, a game's data files, as a folder does,
and beside them its cover, `coverPhoto`, and `.servers`, where its hosted games are reached. The
name of the node is the game's id everywhere: its page's route, `<route>/<name>`, its players' saves,
`~/.games/<module>/<name>`, and its hosted games. Its attribute `module` names the module that plays
it, and what is known of it is kept beside, the same for every module, which search and the finder
find it by: `name`, its title as it is shown, `genre`, `description`, `year`, `developer`,
`publisher`, `players`, the most who play at once, `platform`, what it was made for, such as `snes`,
and `needs`, the name of another game it is played with, as an expansion needs its game.
`games-describe <path>` writes them from what the module's list command answers for the game; an
upload, a download and the move of the games run it, and a module may write them itself.

`@games/nodes` reads and makes them: `gameNodes(cmd, module, path?)` answers the module's game
nodes, `{ name, path, attrs }`, or with a path the one there when it is the module's; `newGame(cmd,
module, name)` makes one. A dropped game is made a node by `games-new <module> <name>`, which takes
the first free name after the one given, `Star Rover (2)`. What a module keeps that is no game, a
download every game plays on or a cache, goes in its data folder, `dataFolder(module)` from
`@games/api`, `/var/lib/games/<module>`, which only the administrator writes and everyone reads.

### The drop-in

A game module says what it is in `etc/games.d/games.json`, which `mod setup` links as
`/etc/games.d/rover/games.json`. Games reads every module's drop-in there, without running the
module:

```json
{
  "title": "Star Rover",
  "icon": "rocket",
  "route": "/rover",
  "list": "rover-list",
  "fetch": "rover-fetch",
  "offers": [
    {
      "id": "demo",
      "title": "Star Rover (demo)",
      "about": "The first three levels, free to play and pass on.",
      "download": 8990046,
      "url": "https://example.com/rover/rover-demo.zip",
      "sha256": "f6db68de2a4b7dd8b250e2d8ab1c9a83ea321fabd2bb63c4c0dd5fed6f69e61a",
      "keep": [{ "from": "ROVER/DATA0.PAK", "to": "data0.pak" }, { "from": "ROVER/LICENSE.TXT", "to": "license.txt" }]
    },
    { "id": "classic", "title": "Star Rover (classic)", "about": "The 1996 release.", "download": 2898794, "keep": [{ "to": "data0.pak" }] }
  ],
  "drops": [
    { "place": "new", "label": "a Star Rover game", "name": "\\.rvr$", "magic": [{ "at": 0, "text": "RVR1" }] },
    { "place": "new", "label": "Star Rover's game data", "contains": "rover.dat" },
    { "place": "game", "label": "a Star Rover map", "name": "\\.map$", "into": "maps", "families": ["rover2"] }
  ],
  "multiplayer": {
    "modes": [{ "value": "deathmatch", "label": "Deathmatch" }, { "value": "coop", "label": "Cooperative" }],
    "maxPlayers": 8,
    "defaultPlayers": 4,
    "defaultMaps": ["arena3", "level1"],
    "transport": "server"
  }
}
```

| Field         | What it is                                                                                                                                                                          |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`       | The module's name for its games, as the Games page and its chooser of a dropped file say it                                                                                         |
| `icon`        | A [Tabler](https://tabler.io/icons) icon name, or a picture's path in EiN's tree; a card without a cover stands with it                                                             |
| `route`       | Where its games are played: a game's page is `<route>/<id>`, which the module's `mod.json` routes. A path, without a query or a `/` at its end                                      |
| `list`        | The command that lists its games, run as the person looking ([The list command](#the-list-command))                                                                                 |
| `fetch`       | The command that fetches an offered game that has no `url`, given its id, for a release `games-fetch` cannot unpack itself; only an administrator is offered it, since it downloads |
| `offers`      | The free games it offers, which **Download** fetches with `games-fetch` ([Free games](#free-games))                                                                                 |
| `drops`       | The rules it recognises dropped files by ([Dropped files](#dropped-files))                                                                                                          |
| `multiplayer` | How its games are played together, when they are ([Playing together](#playing-together))                                                                                            |

#### Free games

An offer says what the Games page shows of a game not there yet, `title`, `about` and the bytes it
downloads (`download`), with `family` when the module has several engines and `genre` as its
game's entry says it ([The list command](#the-list-command)); and, for `games-fetch`
to fetch it, the release's `url` (https) and its `sha256`, and what of it is kept (`keep`): each a
file or a folder by its path in the game made of it (`to`) and, from a zip, its path in the zip
(`from`), or, with one `to` alone, the release itself, whole. The game is a new game node named as
the offer's `id`, or `<module>-<id>` while another game has that name, since another module may offer
one by the same `id`; the node keeps the offer's `id` as its attribute `offer`. **Download**, an administrator's, runs `games-fetch <module> <id>`: it fetches
the release into a hidden folder in `/var/lib/games`, checks its SHA-256, unpacks a zip there, makes
the game and moves each kept path into it, then removes the hidden folder and keeps on the game
what the module says of it. An offer with `"data": true` is no game but what the module's games
play on: it is kept by the same paths in the module's data folder. With `"public": true` what is
kept is readable by everyone, and the folders it is in, for something every game plays on that a
share link's visitor reads beside the game. An offer without `url` is fetched by the module's own
`fetch` command, given its id, for a release that is no zip; that command makes the game itself,
with `games-new`, named as the offer's `id`.

The module's list command answers its offers too, each while the module has no game
fetched as it, by the attribute `offer` or by its name, or for data, while the first of its `keep` is
not in the data folder: `offeredGames(cmd, module)` from
`@games/offers` reads them from the drop-in and answers those not there yet as offered entries.

A drop-in with one wrong part is wrong as a whole: `games-list` leaves the module out and says why
among its problems, which the Games page shows its administrator.

Beside it, `etc/games.d/help.md` shows how to put the module's games together before they are
dropped, by example more than in words: a game's folder as it is dropped, with its data files, its
music and its maps, and a line on anything that is not played. It is Markdown without a title of
its own, its headings from `####` on: the Games page's **How to add games** shows it in a card under
the drop-in's `icon` and `title`, and `games-list` answers it as the module's `help`. A fence marked
`text` keeps a folder's tree as it is written:

````markdown
Drop the game's folder.

#### Star Rover

```text
rover/
├── rover.dat
├── maps/
│   └── mymap.map         optional
└── music/                optional
    └── track02.ogg
```
````

### The list command

`games-list` runs every module's `list` command as the caller, with `JSON_OUTPUT=1` in front, and
reads its answer as a list of `GameEntry`, one for each game, installed or offered. The answer may
hold more of a game, what the module's own page needs to start it: the game's page and the card
read the module's games with `games-of <module>`, which answers them whole, each the adapter's
game. The list command lists the module's game nodes (`gameNodes`) and answers each from its files
and its attributes. Given a path, `games-of` runs the list command with it, for someone who opened
a share link to the game, who reads that game and nothing else: the list command answers only the
game there. `games-of` gives it only a path that is a game node of the module, and answers none for
any other. Every game with a `path` can be shared. Games reads only these:

| Field                                                   | What it is                                                                                                                                                                                                                  |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                    | Which game it is: an installed game's node's name, the last part of its page's route; an offered game's offer's id. Required                                                                                                |
| `title`                                                 | Its name on its card and its page. Required                                                                                                                                                                                 |
| `state`                                                 | `installed`, here and playable, or `offered`, one of the drop-in's `offers` not there yet. Required                                                                                                                         |
| `detail`                                                | A line under an installed game's title: what it is, how large                                                                                                                                                               |
| `description`                                           | What the game is, a sentence or two, shown under its title on its page; for the games the module knows                                                                                                                      |
| `year`, `developer`, `publisher`, `players`, `platform` | When it came out, who made and published it, the most who play it at once, what it was made for, when the module knows; kept on its node                                                                                    |
| `needs`                                                 | The name of another game of the module it is played with, as a Doom PWAD needs its IWAD; kept on its node                                                                                                                   |
| `about`                                                 | What an offered game is                                                                                                                                                                                                     |
| `download`                                              | The bytes fetching an offered game downloads                                                                                                                                                                                |
| `size`                                                  | An installed game's bytes                                                                                                                                                                                                   |
| `cover`                                                 | Its picture, at the game's own shape: a path in EiN's tree, its `coverPhoto` as `keepCover` keeps it, which the browser caches                                                                                              |
| `coverPath`                                             | An installed game: where a picture of it taken on its page goes, a PNG in EiN's tree that the module reads `cover` from from then on, its `coverPhoto`; without it the page does not offer **Use this frame as cover**      |
| `path`                                                  | An installed game's node, `/archive/games/<id>`. **Delete game** removes it, and a dropped file placed `game` goes into it, and when it was made is when the game was added, for **Newest added**; without it none of these |
| `family`                                                | What plays it, when the module has more than one engine (`rover`, `rover2`): drop rules name families                                                                                                                       |
| `maps`                                                  | An installed game's maps by name (`level1`, `arena3`): what it is hosted on, and started on                                                                                                                                 |
| `mapTitles`                                             | The titles the game itself shows for its `maps`, by name (`e1m1`: `The Slipgate Complex`), which **Play on a map** lists and filters by                                                                                     |
| `hostable`                                              | Whether it can be hosted for others to join: the module plays together, and the game has maps                                                                                                                               |
| `sealed`                                                | A game that reads nothing but its own files, as a shareware episode does: dropped files are never put into it                                                                                                               |
| `bots`                                                  | `false` for a game its module's bots (`multiplayer.bots`) do not play, in a module with games of more than one engine: **Start server** offers none for it                                                                  |
| `limits`                                                | `false` for a game whose engine has none of its module's limits (`multiplayer.limits`), in a module with games of more than one engine: **Start server** asks none for it                                                   |
| `saves`                                                 | An installed game whose player's files are another game's of the module, by its id: its saves folder is that game's, as an expansion set up over its game shares the game's saved games                                     |

```json
[
  {
    "id": "classic",
    "title": "Star Rover",
    "state": "installed",
    "detail": "The first episode, 12 MB",
    "size": 12582912,
    "cover": "/archive/games/classic/coverPhoto",
    "coverPath": "/archive/games/classic/coverPhoto",
    "path": "/archive/games/classic",
    "family": "rover",
    "maps": ["level1", "level2", "arena3"],
    "hostable": true
  },
  { "id": "return", "title": "Star Rover: The Return", "state": "offered", "about": "The free demo of the second game", "download": 48234496 }
]
```

An entry without an `id`, a `title` or a `state`, or with an `id` listed before, is left out and
named among the problems. A game's cover is a file in it, `coverPhoto`, as an album's or a person's
cover is the `coverPhoto` beneath them. A module that decodes a
game's picture from the game's own files keeps it there with `@games/cover`:
`keepCover(cmd, path, make)` answers the cover's path, and the first time the game has none it calls
`make` for the picture (`{ bytes, mimetype }`) and writes it, so the game's files are read for it
once; `coverPathOf(path)` is where it is, the entry's `coverPath`. `@games/png` encodes the picture:
`encodePng(width, height, rgba)` answers a PNG file's bytes from RGBA pixels a row after another,
and uses nothing but web standards, so it runs in a command.

### The page and the card

A game's page is a route of the module's own, since a route cannot load another module's engine:

```json
"ui": {
  "routes": {
    "/rover/:game": "ui/pages/play.tsx",
    "/cards/rover/demo": "ui/cards/demo.tsx"
  }
}
```

Each file is little more than Games' component, given the module's adapter:

```tsx
// ui/pages/play.tsx: a game's page
import { GamePage } from '@games/page';
import { adapter } from '../adapter.ts';

export { gamePageHandle as handle } from '@games/page';
export default function Play() {
  return <GamePage adapter={adapter} />;
}
```

```tsx
// ui/cards/demo.tsx: the dashboard's card
import { DemoCard } from '@games/card';
import { adapter } from '../adapter.ts';

export default function Demo() {
  return <DemoCard adapter={adapter} />;
}
```

`GamePage` is everything on a game's page: the header with the cover, the trail back to **Games**,
**Play on a map**, sound, fullscreen, **Delete game**, **Fetch** for an offered game and playing
together; the frame with **Play**, loading and errors, and the line under it; the keys, the mouse
and the saves. `gamePageHandle` draws it edge to edge. `DemoCard` plays the game its `game` query
parameter names, else the first installed, with `demo: true`: no sound, no keys, no mouse. The
module offers it to dashboards as any card ([Offer cards to dashboards](#offer-cards-to-dashboards)),
with the game as a parameter its list command fills:

```json
"params": {
  "type": "object",
  "properties": {
    "game": { "type": "string", "title": "Game", "x-choices": { "command": "rover-list", "value": "id", "label": "title", "where": { "state": "installed" } } }
  }
}
```

### The adapter

The module's engine is behind one interface, `GameAdapter` from `@games/adapter`, which the page and
the card drive:

```ts
import type { GameAdapter } from '@games/adapter';
import type { GameEntry } from '@games/api';
import { startRover } from './engine.ts';

/** A game as rover-list answers it, with what the engine needs to start it. */
export type RoverGame = GameEntry & { data: string[] };

export const adapter: GameAdapter<RoverGame> = {
  module: 'rover',
  title: 'Star Rover',
  start: startRover,
  help: 'The mouse steers and fires, W A S D move, Space jumps, Escape opens the menu.',
  pointer: true,
  kept: { pattern: /^(rover\.cfg|save\/s\d+\/[^/]+)$/, depth: 2 },
  startsOnMap: true,
};
```

| Member        | What it is for                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `module`      | The module's name, as its drop-in's folder in `/etc/games.d` is named                                                                                                                                                                                                                                                                                                                                                           |
| `title`       | What the page says before it knows the game                                                                                                                                                                                                                                                                                                                                                                                     |
| `start()`     | Load the engine and the game's files, and start it; answers a `RunningGame`                                                                                                                                                                                                                                                                                                                                                     |
| `help`        | The line under the game's description: how the game is played. Left out while the header shows the keys' panel                                                                                                                                                                                                                                                                                                                  |
| `keys`        | The game's controller drawn with the player's keys on it (`GameKeys`), which the page shows where a keyboard plays: below. None for a game whose keys `help` says                                                                                                                                                                                                                                                               |
| `touch`       | The game's controls on a touch screen (`GameTouch`), drawn beside the game where a touch screen plays it on its side: below. None for a game that needs a keyboard, or that a tap plays as a click                                                                                                                                                                                                                              |
| `pointer`     | Whether the game is played with the mouse: a click on it then hands it the mouse (the browser's pointer lock), and fullscreen does too With `'fullscreen'` only while the game is shown fullscreen, where a 4:3 frame is narrower than a wide screen: the game then moves its own pointer by the mouse (`mouse(dx, dy)`) within its frame, so it stops at the frame's edge as at a screen's; in the page its clicks are its own |
| `kept`        | The player's files the game keeps, by their paths in the player's saves folder: those `pattern` matches, found `depth` folders deep; those `shared` matches too are kept once for every game of the module. None for a game that keeps nothing                                                                                                                                                                                  |
| `startsOnMap` | Whether a game can start on one of its `maps`, which the page then offers as **Play on a map**                                                                                                                                                                                                                                                                                                                                  |
| `frame`       | The shape the game is always shown at, whatever size it draws at: 640 by 480 for an engine drawing 320 by 200 for a 4:3 screen. Without it the shape is each frame's own, starting at 640 by 480, so a wider video mode the player picks shows wider                                                                                                                                                                            |
| `dialogs`     | The module's dialogs of its own for a game (`GameDialog`), an entry each in the game page's **⋮**: below                                                                                                                                                                                                                                                                                                                        |

A game played on a controller, such as a console's pad, can have the page draw it, with the
player's key on each button, and let the player change them. `keys` is a `GameKeys`:

```ts
keys: {
  Pad: RoverPad,
  has: (game) => game.pad !== undefined,
  shortcuts: [{ key: 'F2', icon: 'device-floppy', label: 'Save state' }],
},
```

| Member      | What it is for                                                                                                                                                                                                                                                                                                                |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Pad`       | A component, `{ game, editable, kept }`: the game's controller with the player's keys on it, read from `kept`, the player's kept files of the game (`KeptFiles`, below). In the header `editable` is false, to look at; in the **Keys** dialog it is true, where a click on a button and then a key gives the button that key |
| `has(game)` | Whether the game has a controller to draw; every game when left out                                                                                                                                                                                                                                                           |
| `shortcuts` | The module's keys of its own beside the controller's, a row each: the key, a [Tabler icon](https://tabler.io/icons)'s name and what it does                                                                                                                                                                                   |

The games kit draws a controller for the module. `@games/keyboard` has the drawing, 320 by 124
(`PadDrawing`, with what goes under it as `below`), its key caps (`KeyCap`: a label, the name under
it, a tooltip, dim or lit while it waits for its new key), names (`PadName`), and the mouse
(`MouseDrawing`: its buttons, its wheel, its middle click and lines under it). For keys that change
in the **Keys** dialog, `useKeyPicker(onKey, takes)` keeps the piece picked: the next key pressed
goes to `onKey` with it, unless `takes` refuses it, and Escape or a click elsewhere lets go;
`pickProps` makes a piece of the module's own drawing one to pick, and `PickerLine` is the line
under it with **Reset**. `PadNote` is the line for keys changed in the game's own menu.
`@games/key-names` names a `KeyboardEvent.code` for a cap (`keyLabel`: `W`, `↑`, `Ctrl`) and a
tooltip (`keyName`: `up arrow`, `right Shift`), and `typedCharacter(code, shift)` is the character
it types on a US keyboard, for a game whose fields are typed into.

On a computer with a mouse, a header at least 1100 pixels wide shows the controller at its top right, above its buttons,
on a dark panel, then the `shortcuts` and the page's own <kbd>F8</kbd> **Screenshot**, for a
signed-in player, and <kbd>F11</kbd> **Fullscreen**, whose rows are the screenshot and fullscreen
buttons; the header's fullscreen button and the help line's sentence on
<kbd>F11</kbd> are left out then. **Keys** under **⋮** opens the dialog wherever the module draws a
controller and a keyboard plays. The player's keys are in a file the game keeps ([Saves](#saves)),
its settings say: `kept` is the files the page has of the game now, read as the page shows the
game and again whenever the game writes one, so the drawing follows a key changed in the game's own
menu.

| `KeptFiles`         | What it is for                                                                                                                                                                                           |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `read`              | Whether the files are read; until then every file is `undefined`                                                                                                                                         |
| `file(name)`        | The file at `name`, its path in the saves folder as `kept` matches it: its bytes, or `null` when the player has none                                                                                     |
| `text(name)`        | The same file as text                                                                                                                                                                                    |
| `write(name, data)` | Keep `data`, bytes or text, as the file `name`: written after whatever the game wrote before it, and handed to the game running (`RunningGame.changed`). Without an account it lasts as long as the page |

A game played with a pad can be played on a phone or a tablet too. `touch` is a `GameTouch`, the
controls the page draws left and right of the game, each pressing a key the game takes through
`RunningGame.key`, as long as a finger is on it:

```ts
touch: {
  has: (game) => game.pad !== undefined,
  controls: (game, kept) => ({
    left: [{ kind: 'dpad', id: 'dpad', x: 50, y: 96, size: 84, keys: { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' } }],
    right: [
      { kind: 'button', id: 'b', x: 30, y: 110, size: 36, key: 'KeyZ', label: 'B', color: '#c8342e' },
      { kind: 'button', id: 'a', x: 72, y: 86, size: 36, key: 'KeyX', label: 'A', color: '#c8342e' },
      { kind: 'button', id: 'start', x: 50, y: 160, size: 36, key: 'Enter', label: 'Start', shape: 'pill' },
    ],
  }),
},
```

| Member                 | What it is for                                                                                                                                                                                                                                     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `has(game)`            | Whether the game has touch controls; every game when left out                                                                                                                                                                                      |
| `controls(game, kept)` | The controls, `left` and `right` of the game, pressing the player's own keys as their kept files (`KeptFiles`) have them                                                                                                                           |
| `look`                 | For a game that looks with the mouse: how far a finger dragged over the game moves it (`RunningGame.mouse`), per pixel                                                                                                                             |
| `keyboard`             | The game takes text, a name, a saved game's or a chat line: a button at the top shows and hides the phone's keyboard, whose typing reaches the game as a US keyboard's keys (`RunningGame.key`); with `RunningGame.typing()` it comes up by itself |

Each side is 100 wide and 200 high, drawn as large as fits beside the game, and a control is placed
by its centre, `x` and `y`, and `size` across; a control placed past the side's edge towards the
middle stands over the game, each side reaching to the middle of the frame. A `dpad` is a round
joystick, its knob following the finger: it presses the key of each direction a finger points it
in from its middle, two at a diagonal, and keeps the finger put down on it until it is lifted. With
`turn`, for a game that turns with the mouse, its left and right move the mouse instead of pressing
keys: nothing in its middle, then faster the further out the finger is, up to `turn` a second at its
rim, so a thumb aims finely near the middle; a games page without `turn` presses the keys. With
`center`, a key and a label, a quick tap that stays in its middle presses that key, the label drawn
in its knob. A `slider`, for a game that looks with the mouse, stands upright, `size` high: a finger
on it looks up and down by the mouse, slowly near its middle and up to `look` a second at its ends,
and its knob goes back to the middle as the finger lets go; slid a little aside from where it was
put down, the finger also holds its `keys.left` or `keys.right`, named by its `labels`, as Jump and
Fire; with `center`, letting go presses that key, the game's key that levels the view. A `button`
with `toggle` holds its key down from one tap to the next, as running on and off. A `button`
presses its `key`, shows its `label`, and is round, or a `pill` as a console's Start is, in its
`color` when given. A `spot` brings one of the game's own buttons out to the side: `spot` is its
part of the frame, `{ x, y, width, height }` in the frame's pixels, which is its face, copied as the
game draws it and `size` wide at that part's shape; a tap on it clicks the game there
(`RunningGame.click`), and `label` says what it is in the layout editor. With `through`, a spot is
a window onto its part, for one a finger plays in rather than taps, as a strategy game's minimap: the
finger is the game's at the place on the frame under it, put down, moved and lifted there
(`RunningGame.finger`), or for a game without `finger` a click where it was put down. A finger put
down on a spot presses nothing else until it is lifted. A finger slid onto another button presses that one, and one between two close
buttons presses both. With `look`, a finger dragged over the game, between the two sides, moves the
mouse `look` for each pixel it moves, which turns and looks in a shooter; a tap there is no click.
Every game, with `touch` or without, is shown fullscreen in landscape on a touch screen: Play does
it, turning the screen to landscape does too, and Back or holding the phone upright pauses it ([Play on a phone or a tablet](../games/index.md#play-on-a-phone-or-a-tablet)).

A control's `id` names it whatever key it presses, the same for every game of the module, and is
what a game's layout changes it by: the players lay out each game's controls for everyone who plays
it ([Lay out a game's controls](../games/index.md#lay-out-a-games-controls)), and the page keeps the
layout in the game itself, `<game>/.touch.json`, as each control's changes by its id:

```json
{ "select": { "hidden": true }, "b": { "label": "Jump" }, "a": { "y": 40, "size": 44 } }
```

A control can be `hidden`, put on the other `side`, at another `x` and `y` (past the side, over the
game, too), of another `size`, and a button given another `label`. A control without an `id` stays as the module draws it. `controls`
may give a game fewer controls than its console has, as for a game its file says needs fewer
buttons; the layout's changes to a control the module no longer gives are left aside.

What a module has for a game beyond playing it, its add-ons to fetch say, goes in a dialog of its
own, which an entry of the game page's **⋮** opens. `dialogs` is a list of `GameDialog`:

```ts
dialogs: [{ label: 'Packs', icon: 'package', has: (game) => game.packs !== undefined, Dialog: RoverPacks }],
```

| Member      | What it is for                                                                                                                                                                                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`     | The entry's text in **⋮**                                                                                                                                                                                                                                              |
| `icon`      | A [Tabler icon](https://tabler.io/icons)'s name, beside it                                                                                                                                                                                                             |
| `has(game)` | Whether the game has the dialog; every game when left out                                                                                                                                                                                                              |
| `Dialog`    | A component, `{ game, opened, onClose, onChanged }`: the dialog the entry opens, which shows and does what the module's; it calls `onChanged` when it changed what the module lists of the game, its title or its picture, and the page reads the module's games again |

`start` is given `StartOptions`:

| Option       | What it is                                                                                                                                                                                                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `game`       | The entry, as `list` answered it                                                                                                                                                                                                                     |
| `sound`      | The game's sound on Web Audio, opened in the click on **Play**: `effects(render)` pulls the samples the engine mixes, `music(folder, tracks)` plays a track's file, and an engine's own nodes go to `output`. None on the card                       |
| `log`        | Where the game's printed lines go, one at a time; the last few are shown when it fails                                                                                                                                                               |
| `kept`       | The player's kept files, each its path in the saves folder and its bytes, for the game to read as it starts                                                                                                                                          |
| `onKeep`     | Call it with each file the game writes that is to be kept, a save or its settings; with `folder`, a save slot's folder whose files replace all it had. Without an account what it is given lasts as long as the page                                 |
| `onProgress` | Call it with what the game is doing while it starts, `{ label, fraction, fetched }` (what it does, how far it has come from 0 to 1, and the bytes it fetched from EiN): the page keeps its spinner until the game's first frame, with these under it |
| `onStatus`   | A line the game says of itself while it runs, which the page shows in the header's line beside the hosted game's: who plays which controller, say; empty takes it back                                                                               |
| `name`       | The player's account's name, to play under when they have none of their own in the game                                                                                                                                                              |
| `map`        | The map to start on, with `startsOnMap`                                                                                                                                                                                                              |
| `online`     | A hosted game to play in: `network`, the `Network` to it, `address`, what the engine connects to, and `server`, the hosted game's `ServerInfo`, its map and mode among the rest ([Playing together](#playing-together))                              |
| `lobby`      | For a module whose players are relayed: the games hosted of the game, which its own menus join and leave while it runs ([Through the relay](#through-the-relay))                                                                                     |
| `demo`       | Play the game's own demos, as it does when nobody plays, for the card                                                                                                                                                                                |

The page runs the `RunningGame` it answers:

| Member                              | What it is for                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `step()`                            | Run the game on, once each animation frame, which stop while the page is hidden. Throws when the game ends: what `quitted()` recognises when the player chose Quit, anything else when it failed                                                                                                                                                                                                                                                                |
| `pause(paused)`                     | The page holds the game, `true`, while it is paused or the page is hidden, and lets it go on, `false`; it is told again each time either changes. Optional: a game run only by `step()` stands still without it, and one whose engine runs on by itself, on a main loop of its own, stops that here, its sound with it                                                                                                                                          |
| `frames()`                          | How many frames the game has drawn; a new number is a new frame to show                                                                                                                                                                                                                                                                                                                                                                                         |
| `width()`, `height()`               | The frame's size, which the game's video options may change                                                                                                                                                                                                                                                                                                                                                                                                     |
| `draw(image)`                       | Copy the current frame into `image`, an `ImageData` of that size. A game gives one of `draw`, `paint` and `element`: `draw` when its frame is pixels it can copy at once                                                                                                                                                                                                                                                                                        |
| `paint(context)`                    | Draw the current frame onto `context`, a `CanvasRenderingContext2D` whose canvas the page has made that size, for a game that has its frame as something drawable: an `ImageBitmap` from a worker's `OffscreenCanvas`, or a canvas of its own                                                                                                                                                                                                                   |
| `element`                           | The element the game shows its frames on itself, for an engine that draws on a canvas of its own the page cannot copy from: the page puts it in the frame, filling it, in place of its canvas, and draws nothing. The mouse over it is the game's to listen to, as a position on the frame. **Use this frame as cover** takes its picture: the element when it is a canvas, else the canvas in it                                                               |
| `key(pressed, code)`                | A key (`KeyboardEvent.code`) went down or up; answers whether the game takes it, which the page then keeps from EiN                                                                                                                                                                                                                                                                                                                                             |
| `button(pressed, button)`           | A mouse button went down or up while the game has the mouse; answers whether it takes it                                                                                                                                                                                                                                                                                                                                                                        |
| `mouse(dx, dy)`                     | The mouse moved while the game has it                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `wheel(up)`                         | The wheel turned a step while the game has the mouse: the page makes one step of a notch the browser splits into several `wheel` events                                                                                                                                                                                                                                                                                                                         |
| `click(x, y)`                       | Click the game's left button at `x`,`y` on its frame: a `spot` of its touch controls was tapped. A game with spots gives it                                                                                                                                                                                                                                                                                                                                     |
| `finger(id, phase, x, y)`           | A finger on a `spot` that passes it `through`, at `x`,`y` on the frame within the part the spot shows: put down (`'down'`), moved (`'move'`) and lifted or taken by the browser (`'up'`), `id` telling fingers apart. The game plays it as a finger on its frame there. Optional: without it a tap clicks where the finger was put down                                                                                                                         |
| `spot(id)`                          | Where the game draws the part of its frame the `spot` with that id shows, as it draws it now; none hides the spot, as in the game's menus. Without it each spot shows the part its control names                                                                                                                                                                                                                                                                |
| `view()`                            | The part of its frame, `{ x, y, width, height }` in the frame's pixels, the game shows while it is played, as large as fits (between the sides on a touch screen): a strategy game's map without the console its own controls stand in for. None shows the whole frame, as in the game's menus. Optional; the page asks again as it goes, on a touch screen while the game is played there fullscreen on its side, elsewhere while it is not paused             |
| `overlay`                           | An element of the game's own controls, which the page puts over the game's whole area, the game and the sides beside it, above the frame and the sides' controls, while the game is played (as for `view()`), and hides otherwise. Fingers and the mouse go through it but for the parts the game lets take them (`pointer-events`). `sideBoxes` from `@games/layout` says where the sides are over it, for controls that stand beside the sides' own. Optional |
| `keep()`                            | Write the player's settings now, as the game does on Quit: the page is closing, or stops the game                                                                                                                                                                                                                                                                                                                                                               |
| `disconnect()`                      | Leave the hosted game, telling its server                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `stop()`                            | The page or card is done with the game: it was stopped, it ended, Quit included, or another game took its place. Called once, after `keep()` and `disconnect()`, but not when the tab closes, since the browser may bring the page back. Optional: `startWorkerGame`'s ends the engine's worker then                                                                                                                                                            |
| `menu()`                            | Whether a menu of the game's or its console is up, which the player works without the mouse. Optional: with it, the game has the mouse on the page only while none is up, and the browser's own **Escape** opens its menu                                                                                                                                                                                                                                       |
| `takesMouse()`                      | Whether the game takes the mouse now, for one the pointer lock hands it (`pointer`). Optional: while it does not, the page lets the mouse go, and the pointer works the page and the game's `overlay`; without it the game takes the mouse whenever it may                                                                                                                                                                                                      |
| `typing()`                          | Whether the game waits for text now: a field for a name or a saved game's is up, or its chat line. Optional, for a game with touch `keyboard`: the page asks a few times a second while the game is played on a touch screen, and brings the phone's keyboard up as it starts to wait and puts it away as it stops                                                                                                                                              |
| `fullscreen()`, `setFullscreen(on)` | Whether the game is to be shown fullscreen, as its own video menu sets it. Optional: the page follows it, and sets it for **F11**, its button, or the browser leaving fullscreen itself. Without them the page keeps its own                                                                                                                                                                                                                                    |
| `changed(file)`                     | The page wrote the player's kept file `file`, `{ name, data }`, as the **Keys** dialog changed a key (`KeptFiles.write`): the game plays with it from now on. Optional                                                                                                                                                                                                                                                                                          |

`quitted(error)` recognises an engine built with Emscripten exiting with status 0, which Quit in its
menu does; the page then shows **Play** again. Every key and button a game took down is let go of
for it when the frame loses the focus or the game the mouse. Fullscreen, **Escape** and **F11**
are the game's (the keyboard lock of Chrome and Edge, over HTTPS), and a game played with the mouse keeps it
until fullscreen is turned off or the game ends. **F8** is never the game's while a
signed-in player plays: the page takes a screenshot of the frame with it, as with **Take
screenshot** under **⋮**, into `~/.games/.screenshots/<module>/<game id>`, whichever of `draw`,
`paint` and `element` the game shows its frames by, so a game module does nothing for it.

### The engine in a worker

A game's engine runs in a Web Worker of its module, not on the page: there it may read the game's
files a piece at a time as it asks for them, with synchronous range requests, and a slow frame does
not stall the page. The pieces read are kept in the browser, so the game's next start there reads
them without asking EiN again. The engine waits for each such request, the whole game with it, so a
stream it plays as it reads, its music say, is read ahead: the next piece is fetched in the
background, between its frames, before the stream reaches it. An engine that knows what it will
read soon fetches it ahead the same way, with `fetchAhead`. Games gives both ends, so `start` is one call. The engine has a platform layer
of its own, as doomgeneric's is, and not SDL: SDL's browser port listens to the page's DOM events,
which a worker has none of. Everything between the two goes by `postMessage`, frames and sound
transferred rather than copied, and nothing is shared memory: EiN's pages are not cross-origin
isolated, so neither a page nor a worker has `SharedArrayBuffer`.

Name the worker in `mod.json` ([A Web Worker for a page](#a-web-worker-for-a-page)):

```json
"ui": {
  "routes": { "/rover/:game": "ui/pages/play.tsx" },
  "workers": { "engine": "ui/rover/engine-worker.ts" }
}
```

What the engine is started with is the module's own, in a file both ends import:

```ts
// ui/rover/start.ts
/** What the engine's worker is started with. */
export type RoverStart = { glue: string; wasm: string; args: string[] };
```

The worker is type-checked without the DOM, so a file it imports, even for a type, imports neither
`@ein/ui/*` nor `@games/worker` nor the page's own files.

The adapter's `start` starts it with `startWorkerGame` from `@games/worker`, by the module's name and
the worker's, which answers the `RunningGame` once the engine has started:

```ts
// ui/rover/engine.ts
import { fileUrl } from '@ein/ui/lib';
import type { StartOptions } from '@games/adapter';
import { keyControls, startWorkerGame } from '@games/worker';
import type { RoverGame } from '../adapter.ts';
import { roverKey } from './keys.ts';
import type { RoverStart } from './start.ts';

export const startRover = ({ game, kept, map, ...options }: StartOptions<RoverGame>) =>
  startWorkerGame<RoverStart>('rover', 'engine', {
    payload: {
      glue: fileUrl('/usr/modules/rover/assets/rover.js'),
      wasm: fileUrl('/usr/modules/rover/assets/rover.wasm'),
      args: ['rover', ...(map ? ['+map', map] : [])],
    },
    lazy: game.data.map((name) => ({ path: `/rover/${name}`, url: fileUrl(`${game.path}/${name}`) })),
    files: kept.map((file) => ({ path: `/home/${file.name}`, data: file.data })),
    controls: (post) => keyControls(post, { key: roverKey, button: (button) => 200 + button, wheel: { up: 210, down: 211 } }),
  }, options);
```

| `startWorkerGame(module, worker, start, options)` | What it is                                                                                                                                                                                                                                         |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `start.payload`                                   | The module's own start message for its engine: its build's URLs, its command line, whether it plays its demos. The worker has it as `boot.payload`                                                                                                 |
| `start.lazy`                                      | Files the engine reads from EiN as it asks: each its path in the engine's file system, its `url` (`fileUrl` of its EiN path) and its `size`, which EiN is asked for when not given                                                                 |
| `start.files`                                     | Files the engine is given whole, each its path and its bytes: small ones, and the player's `kept` files                                                                                                                                            |
| `start.music`                                     | The game's music, `{ folder, tracks }`, the file of each track by its number, which the page plays when the engine asks                                                                                                                            |
| `start.controls(post)`                            | The game's `key`, `button` and `wheel`, and optionally `mouse` and `step`: what each posts to the engine, `{ type: 'key', pressed, key }`, `char`, `mouse`, `button`, or `{ type: 'input', data }` for anything else. `step` runs before each tick |
| `options`                                         | `sound`, `log`, `onKeep`, `onProgress`, `onStatus` and `online` of the `StartOptions`, as `start` was given them                                                                                                                                   |

`keyControls(post, { key, button, wheel })` is the controls of an engine that takes everything as its
keys: `key(code)` and `button(button)` give the engine's number for a key or a mouse button, or
nothing for one it does not take, and the wheel presses and lets go of its two keys. A game whose
engine wants a gamepad posts its buttons from `step`, since a worker cannot read gamepads. `fetchFile(path)`
fetches a file of EiN's whole, for `files`.

Each animation frame the page sends the worker a tick, with the datagrams that came for the game's
sockets, and never a second before the first is answered; it paints the frame the answer carries,
and `menu()` and `fullscreen()` say what the answer said. The sound the engine mixes is played from
a queue of at most 0.2 s, which starts once a little more than the page plays at a time is waiting.
`keep()`, `disconnect()` and, for an engine with a fullscreen of its own, `setFullscreen()` are
posted; for one without `setFullscreen`, the page keeps fullscreen itself. `stop()` ends the worker once it has
done what it was asked before. A game that fails to start throws, with the error the worker gave,
and Quit ends it as `quitted` recognises.

The worker hands its engine to `serveEngine` from `@games/engine`, which answers the page:

```ts
// ui/rover/engine-worker.ts
import { argv, type EmscriptenModule, type Engine, FrameCanvas, heapSound, keptPath, serveEngine, startEmscripten } from '@games/engine';
import type { RoverStart } from './start.ts';

/** What the engine's platform layer exports, beside Emscripten's own. */
type RoverModule = EmscriptenModule & {
  _ein_start(argc: number, argv: number): void;
  _ein_tick(): void;
  _ein_key(pressed: number, key: number): void;
  _ein_frames(): number;
  _ein_screen(): number;
  _ein_width(): number;
  _ein_height(): number;
  _ein_audio_rate(rate: number): void;
  _ein_audio_render(at: number, frames: number): void;
  _ein_write_config(): void;
};

let rover: RoverModule;
let drawn = 0;
const frames = new FrameCanvas();
let sound: ((count: number) => Int16Array<ArrayBuffer>) | undefined;

const engine: Engine<RoverStart> = {
  async boot(boot) {
    rover = await startEmscripten<RoverModule>(boot, boot.payload, {
      // `./rover/rover.cfg` is the player's rover.cfg, in /home.
      written: (path) => ({ path: `/home/${keptPath(path, 1)}`, name: keptPath(path, 1) }),
    });
    if (boot.sampleRate) {
      rover._ein_audio_rate(boot.sampleRate);
      sound = heapSound(rover, (at, count) => rover._ein_audio_render(at, count));
    }
    rover._ein_start(boot.payload.args.length, argv(rover, boot.payload.args));
  },
  tick: () => rover._ein_tick(),
  frame() {
    if (rover._ein_frames() === drawn) return undefined;
    drawn = rover._ein_frames();
    const [width, height] = [rover._ein_width(), rover._ein_height()];
    return frames.rgba(new Uint8Array(rover.HEAPU8.buffer, rover._ein_screen()), width, height);
  },
  sound: (count) => sound?.(count),
  key: (pressed, key) => rover._ein_key(pressed ? 1 : 0, key),
  keep: () => rover._ein_write_config(),
};

serveEngine(engine);
```

An `Engine` is the module's; `boot`, `tick` and `frame` are required:

| Member                                        | What it is for                                                                                                                                                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `boot(boot)`                                  | Load the engine and start the game; the page hears it started once it resolves. `boot` has the `payload`, `lazy`, `files`, `screen` (the screen's size in its pixels), `sampleRate` when the game has sound, and the page's services, below |
| `tick()`                                      | Run the game on by a frame, or by the time since the last tick. It may answer a promise, as an engine under ASYNCIFY that waits for its next frame does: nothing else is called until it resolves                                           |
| `frame()`                                     | The frame drawn since it was last asked, as an `ImageBitmap`; nothing when there is none new                                                                                                                                                |
| `sound(frames)`                               | The next `frames` frames of sound at `sampleRate`, interleaved 16-bit stereo. The worker asks at each tick for the time since the last, at most a quarter of a second                                                                       |
| `key`, `char`, `mouse`, `button`              | Input as the page's controls posted it, in order, between ticks                                                                                                                                                                             |
| `input(data)`                                 | Whatever else the controls posted as `{ type: 'input', data }`                                                                                                                                                                              |
| `menu()`, `fullscreen()`, `setFullscreen(on)` | As the `RunningGame`'s, read after each tick                                                                                                                                                                                                |
| `keep()`                                      | Write the player's settings: asked by the page as it stops the game or closes, and by the worker as a menu or the console closes, where settings change, since a tab that closes cannot wait for its worker                                 |
| `disconnect()`                                | Leave the hosted game                                                                                                                                                                                                                       |

Anything `boot` or a tick throws ends the game, Emscripten's `ExitStatus` of 0 as Quit. The page's
services on `boot` are `log(line)`; `progress({ label, fraction })`, what the engine is doing as it
starts, for `onProgress`, merged into what it said before (`startEmscripten` adds the bytes its lazy
files fetch); `status(line)`, a line of the game's own while it runs, for `onStatus`;
`keep({ files, folder })`, files of the player's for `onKeep`;
`network`, when the game plays online, with `open(port)` (0 for a free port), `close`, `send(from,
ip, to, data)`, `recv(port)` and `waiting(port)`, as a `Network`'s, and in a relayed game `relay`,
who plays as the relay last said it (`you`, `host` and `players`, [Through the relay](#through-the-relay)),
which the page brings with the first tick after it changed, before that tick's datagrams, and
`onRoster(listener)` hears; `lobby`, when the game has one, the games hosted as `GameLobby` has them,
for the engine's menus (`servers`, `onServers`, `join(id)`, `leave()`, and `joined` and
`onJoined(listener)`, which hears the game joined or left, or why one could not be joined, after
`network.relay` has changed with it); `music`, when the page plays the
game's music, a `MusicSink`; and `end(error?)`, for an engine that ends outside a tick, as one whose
main loop runs on its own does.

For an engine built with Emscripten, `@games/engine` has the rest. Build it as an ES module
(`-sMODULARIZE -sEXPORT_ES6`) that does not run its `main` by itself (`-sINVOKE_RUN=0`), with `FS`
and the heap views it uses exported, and keep the glue and the wasm in the module's files, outside
the UI build. A module's worker may not evaluate a string as script, which EiN's Content Security
Policy forbids, so `emscripten_run_script` throws there: call JavaScript from C through `EM_JS` or a
`--js-library`.

| Helper                                           | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `startEmscripten(boot, { glue, wasm }, options)` | Loads the glue and compiles the wasm from its bytes, gives `Module` the page's services where the platform layer calls them (`print`, `printErr`, `einNet`, `einMusic`, and `einWrote(path)` with `options.written`), puts `lazy` and `files` in its file system, and answers the module. `options.canvas` is the canvas the engine draws on with WebGL, `options.module` more of `Module`'s options                                                                                                                                                                                                                                                   |
| `lazyFile(fs, path, url, size?, chunk?, hooks?)` | A file of the engine's file system read from EiN a megabyte at a time (`chunk`), each piece fetched once with a synchronous range request; `hooks` may have the pieces read before (`pieces`), keep those fetched (`keep`) and hear each fetch's bytes (`fetched`). `startEmscripten` gives it the pieces kept in the browser's IndexedDB, by the file's URL and size, so a game's next start fetches only what it has not read before. A read that goes on, 10 ms or more later, from where an earlier one ended, past the middle of its piece, is a stream's: the next piece is fetched in the background, and given up if the engine reads it first |
| `fetchAhead(path, from, to)`                     | Fetches in the background, between the engine's frames, the pieces of the lazy file at `path` holding its bytes from `from` up to `to`, those not here yet, and keeps them: for an engine that knows what it will read soon, such as a player's model it has been told of. The promise resolves once each is in, or given up                                                                                                                                                                                                                                                                                                                           |
| `FrameCanvas`                                    | The `OffscreenCanvas` frames come from: `take()` what the engine drew on `canvas` with WebGL, `rgba(pixels, width, height)` a frame of R, G, B, A bytes from the engine's memory                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `heapSound(module, render)`                      | An `Engine.sound` from a mixer that renders into the engine's memory                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `argv(module, args)`                             | A command line as a C program's `argv`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `ChangedFiles`, `keptPath(path, skip)`           | Which written files differ from what the page already has, so a settings file written again unchanged is not saved again; and a written path's name among the kept files, without its first folders                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

`einWrote(path)` hands the page the file the game wrote at `path`, when it changed, or a folder, a
save slot, with all its files; `written` says where the path is in the file system and its name
among the kept files.

### Saves

What the game keeps of a player is in their home, `~/.games/rover/<game id>`, a folder for each game,
so a save is only ever loaded into the game it was made in. A game whose entry names another game of
the module as its `saves` keeps them in that game's folder instead, as an expansion set up over its
game shares the game's saved games. The page makes the folder, reads the files
`kept` matches into `StartOptions.kept` before the game starts, and writes each `onKeep` hands it
in the order the game wrote them. A save slot written as a whole (`{ files, folder: 'save/s1' }`)
empties the slot's folder first. Files `kept.shared` matches as well are kept once for every game of
the module, in `~/.games/rover` itself: settings a player has whatever they play, as
`kept: { pattern: /^(rover\.cfg|save\/s\d+\/[^/]+)$/, depth: 2, shared: /^rover\.cfg$/ }` keeps the
key bindings in `~/.games/rover/rover.cfg`. Someone not signed in, as whoever opened a share link to the
game, keeps nothing past the page, and `start` is given no `name` for them: they play under the name
they give in the game. The controller and the touch controls are given the same files
(`KeptFiles`), and a key the **Keys** dialog changes is written among them.

### Dropped files

Each rule in `drops` is tried on each thing dropped on the Games page, a file or a folder, in the
browser, before anything is uploaded. Every condition a rule gives must hold, and it gives at least
one of `name`, `contains` and `magic`:

| Field      | What it is                                                                                                                                                                                                                                                                                                                                                                          |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `place`    | Where a match goes: `new`, a new game of the module, named after it, a file's name without its extension, a dropped file into it and a dropped folder's files below the folder; `each`, a dropped folder whose files at its top that one of the module's `new` rules with a `name` takes are each a new game (a console's folder of games); `game`, into an installed game's `path` |
| `label`    | What the match is, in the chooser and the notice: `a Star Rover map`. Required                                                                                                                                                                                                                                                                                                      |
| `name`     | A regular expression the file's or the folder's name matches, without regard to case                                                                                                                                                                                                                                                                                                |
| `contains` | A dropped folder: the name of a file at its top, without regard to case                                                                                                                                                                                                                                                                                                             |
| `magic`    | A dropped file: bytes it starts with, any one of a list of `{ "at": offset, "text": "RVR1" }` (printable ASCII) or `{ "at": offset, "hex": "52565231" }`                                                                                                                                                                                                                            |
| `into`     | With `game`: the folder under the game's `path` it goes into, such as `maps`                                                                                                                                                                                                                                                                                                        |
| `families` | With `game`: the families of the games that take it; every installed game of the module's when not given                                                                                                                                                                                                                                                                            |

A `game` rule is a place for each installed game it fits, and none when no game fits. When exactly
one place holds for a thing, it is uploaded there; when several do, across rules, games and modules,
or none, the person chooses: among those that hold, or, when none does, a new game of any module
and any installed game. Nothing starts by itself.

### Playing together

A game is hosted, joined and stopped by Games' commands, the same for every module:
`games-host <module> <game> [map] --max N --mode M [--bots <skill> --fill F] [--frags N --minutes T]`,
`games-servers [--game <path>]`, `games-join <id> [--game <path>]` and `games-stop <id>`. A hosted game is a folder in its game's
servers folder, `<game>/.servers/<id>`: a softlink in the game the service makes, as the
administrator, to the game's folder in `/var/lib/games/servers`, so hosted games are kept apart from
the archive and still reached from the game. It has its `server.json` (`ServerInfo`:
its game, where the game is, `path`, its servers folder, `servers`, map, mode, its bots
when it has them, `bots`, `{ skill, fill }`, what ends a match, `limits`, `{ frags, minutes }`, 0 for
none, those its module has for the game and mode, who hosted it, its state and players) and one socket node, `socket`, which each player's page connects to with `rw`
([Talk live with a page](#talk-live-with-a-page)). Reached from the game, it is shared as the game
is: a share link to the game made with `--sockets`, as **Access** makes it, lets whoever holds it join
it, since a softlink the administrator made in what a link opens leads its sockets on, and `--game`
looks in that game alone, which is all they may read. A hosted game's `server.json` is made its
writer's. A game hosted needs a place of its own, its entry's `path`. The service that runs the
module's games makes the servers folder of each game its list command answers installed and
`hostable`, open to every account and, for reading, to the share links that open the game, and lists
the games again when a game changes, a link made to it included. Nobody else reads what is in it, and
nobody but the administrator lists `/var/lib/games/servers`. It passes over a
game whose `.servers` is anything but the softlink to its own folder, and says so in its log; a link
that came with a game renamed or copied, or someone else's to the same folder, it makes anew.
Renaming a game stops what is hosted of it. It also makes a
folder for the module in `/var/lib/games/services`, which is how `games-host` knows the service runs.

The drop-in's `multiplayer` says how:

| Field            | What it is                                                                                                                                                                                                                                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `modes`          | The ways a game is hosted, `{ "value", "label" }`: `value` is what the module's server takes, `label` what the page says. The first is the default                                                                                                                                                                                                     |
| `maxPlayers`     | The most players a game is hosted for, from 2                                                                                                                                                                                                                                                                                                          |
| `defaultPlayers` | The players a host is offered first, from 2 to `maxPlayers`                                                                                                                                                                                                                                                                                            |
| `defaultMaps`    | The maps offered first, in order, when a game has them; else its first                                                                                                                                                                                                                                                                                 |
| `watchers`       | A relayed game: how many more than play may join to watch; the relay seats them too, and the engine says who plays                                                                                                                                                                                                                                     |
| `bots`           | The engine's bots, `{ "skills": [{ "value", "label" }], "modes": [...] }`, skills worst first, and the modes they play, every mode when left out: a host picks a skill and a fill, the `ServerInfo`'s `bots`                                                                                                                                           |
| `limits`         | What ends a match, when the engine has it, `{ "frags": true, "minutes": true, "modes": [...] }`: a player's frags reaching a number, minutes played, or both, in the modes listed, every mode when left out. A host sets each, 20 frags and no time limit at first, 0 for none, the `ServerInfo`'s `limits`, which the module's server is started with |
| `transport`      | `server`, the players play against a server the module's own service runs; `relay`, they play peer to peer, through Games' `games-relay`                                                                                                                                                                                                               |

Either way a link carries one datagram in each message. The engine's socket layer hands its
datagrams to a `Network` from `@games/net` in place of UDP, and reads them from it:
`open(port)` (0 for a free port), `close(port)`, `send(from, ip, to, data)`, `recv(port)`, which
answers `{ ip, port, data }` or nothing, and `waiting(port)`. An address is one number, as
`addressNumber('10.66.0.1')` and `addressText` turn it. A socket keeps 256 datagrams unread before
it drops the oldest, 16,384 in a relayed game, whose peers count on all of them arriving, those sent
while a level loads too; and a datagram for nobody is dropped, as UDP drops it.

#### Against a server

Each message is a frame: the port the datagram is from and the port it is for, two bytes each,
big-endian (`FRAME_HEADER`, 4 bytes), then its bytes, at most 65,535. `frame(from, to, data)` and
`unframe(message)` make and read one.

The page gives a game whose module plays against servers `servers`, a `Network` every running
server of the game is on, each at an address of its own, `10.66.1.1`, `10.66.2.1` and on, kept
while the game runs, whether or not the game joins one as it starts. A datagram for a server's
address goes up that server's link, which the page opens as the game first sends it anything; one
for `BROADCAST_ADDRESS`, `255.255.255.255`, goes up every server's; and every one that comes down
is from the address of the server it came from. So an engine's own search for local games, a
broadcast on its own port, hears every server answer, and connecting to an address plays there:
pass the broadcast on rather than drop it. Joining a server from the start, as the play button
does, `online` is the same network with that server's address.

The module's own service runs its games with `GameServers` from `@games/host` and a `ServerEngine`
of its own. The service is a command with `admin: true` and `daemon: true` in its `spec`, run by
`services/rover-server/start.sh`:

```ts
#!ts
/** rover-server — the rover-server service: runs every hosted Star Rover game until it is stopped. */
import type { CmdReturn, Command } from '@ein/client';
import { GameServers } from '@games/host';
import { roverEngine } from '@rover/server';

const roverServer = async (cmd: Command): CmdReturn => {
  const stopped = new Promise<void>((resolve) => cmd.onInterrupt(resolve));
  await new GameServers(cmd, ['rover'], roverEngine()).run(stopped);
  return 0;
};

roverServer.spec = {
  name: 'rover-server',
  admin: true,
  daemon: true,
  effect: 'write' as const,
  json: false,
  description: 'Run the Star Rover games hosted here (the rover-server service)',
  args: [],
  flags: [],
};

export default roverServer;
```

Its `start.sh` is the one line `rover-server`, and its `config.json` says what it is and how to
count what it runs, as Games' own `games-relay` does:

```json
{
  "description": "Runs the Star Rover games hosted here",
  "restartPolicy": "on-failure",
  "statusCommand": "games-servers --module rover --count"
}
```

`GameServers` does everything but the game: it makes each of the module's games' servers folders and
empties it as it starts, one for a game added since too, starts each game whose `server.json` says `starting` and marks it `running` once it runs,
stops one asked to stop (`games-stop` leaves a `stop` file in its folder) or whose folder has gone, stops one nobody has played for five
minutes, and keeps a failed one listed for a minute with why. It makes each game's socket and
listens on it. Whoever connects sits down at an address of the game's, `10.66.0.2`, `10.66.0.3` and
on (`playerAddress(n)`), kept by their seat's name, the account's or `visitor` for a share link's,
with `-2`, `-3` for another of the same, so a player who reloads the page is the same player to the
game. It hands the engine each player's port, or gives it every frame a player sends with their
address and sends every frame the engine gives for an address down that player's link.

```ts
type ServerEngine = { start(info: ServerInfo, io: ServerIo): Promise<HostedGame> };
```

- `start` resolves once the game runs, within two minutes, or rejects with why it did not start,
  which `games-host` and the page say. Run the game in a worker, so a slow frame never holds up EiN.
- `HostedGame` has its players' frames in one of two ways: `carry(ip, port)`, for a game in a worker,
  is given the `MessagePort` a player's frames come and go over, to pass to the worker, so a busy EiN
  never holds up the game; `deliver(ip, frame)`, for one in EiN's own thread, is given each frame a
  player sent, the engine's to keep. Beside it are `seated(ip,
  seat)`, called before anything a new player sends, which answers why they may not play when they
  may not, and the service then closes their link; `left(ip)`, their link closed; and `stop()`.
- `ServerIo` is what the game has of the service: `send(ip, frame)`, for a game with `deliver`, `log(line)`, `ended(error?)`
  when the game ends by itself, and `status(map, players)`. Call `status` every few seconds with the
  map and who plays, each by their address, with `name`, `frags` and `ping` as the game knows them:
  it is written into `server.json` when it changed, and a game whose status has listed nobody for
  five minutes is stopped.

A server in a worker can read its players' datagrams while it runs without returning, when no
`onmessage` could be called: `receiveMessageOnPort` from `node:worker_threads` takes the next message
waiting in a port, and the worker's `Network` calls its `pump`, given as the second argument, before
each read, to deliver them.

A server built with Emscripten needs none of that written: `startWasmServer` from
`@games/wasm-server` runs it in a worker of its own and answers its `HostedGame`.

```ts
import { startWasmServer } from '@games/wasm-server';

export const serverEngine = (cmd: Command): ServerEngine => ({
  start: async (info, io) =>
    startWasmServer(cmd, {
      glue: '/usr/modules/rover/assets/rover-server.js',
      wasm: '/usr/modules/rover/assets/rover-server.wasm',
      args: ['rover-server', '+map', info.map, '+maxplayers', String(info.maxPlayers)],
      files: [{ path: '/base/pak0.pak', data: await readPak(cmd, info) }],
    }, io),
});
```

The glue is built with `MODULARIZE` and `EXPORT_ES6`, and is given the network as `einNet`; the
files are written at their paths in its file system before `ein_start(argc, argv)` runs with
`args`. The server exports `ein_tick()`, which the worker calls every 5 milliseconds, `ein_status()`,
the JSON `{ "map": …, "players": [{ "name": …, "address": … }] }` it is asked for every two seconds
and `status` hears, and, to hear that a player's link closed, `ein_left(ip)`.

#### Through the relay

A module whose engine plays peer to peer needs no service: `games-relay`, Games' own, runs every
relayed game with no game on the server, seats as many players as it was hosted for, and passes
each datagram on. A relayed frame starts with an address, four bytes, big-endian, then is a frame as
above (`RELAY_HEADER`, 8 bytes, then the datagram):

- **Up a link**, from a player, the address is whom the datagram is for: another player's address,
  or `BROADCAST_ADDRESS`, `255.255.255.255`, for every other player. The relay drops a datagram for
  any other address, its sender's own included.
- **Down a link**, to a player, the address is whom it is from. The ports and the bytes are passed
  on as they came.

The relay's own word is JSON, in a frame from `SERVER_ADDRESS`, port `CONTROL_PORT` (0), to port 0,
where an engine's sockets never are (`RelayControl`):

```json
{
  "type": "roster",
  "you": "10.66.0.3",
  "host": "10.66.0.2",
  "players": [{ "address": "10.66.0.2", "seat": "anna" }, { "address": "10.66.0.3", "seat": "olle" }]
}
```

```json
{ "type": "refused", "reason": "the game has room for 4 players, and that many play" }
```

Every player is sent the roster when they sit down, with their own address as `you`, and again
whenever someone sits down or leaves. It lists every player, them too, by address, in the same
order for everyone, so peers that number their players agree on the numbers. `host` is the player
seated longest, for an engine whose peers play through one of them, as a star: it changes only when
that player leaves, to whoever has then been seated longest, so a player who comes back to the game
does not take it over. A player the game has no room for is sent `refused`, and their link is
closed.

The page gives a relayed game's engine a `RelayNetwork` as `online.network`, and the relay's
`SERVER_ADDRESS` as `address`; the host's engine starts the game `online.server` says, on its map
and in its mode. Once the first roster has come, which the page waits for before it starts the
game, `self` is the player's own address, `host` the host's, `players` who plays and `roster` all
of it, `seated` has settled, and `onRoster(listener)` hears each later roster. An engine in a worker
has the same in `boot.network.relay`.

A relayed game is also given `lobby`, a `GameLobby`, so its own menus list the games hosted of it
and join one while it runs, as a game played against servers finds them on `servers`: `servers()`
are the running ones as the page last heard them and `onServers(listener)` hears each change;
`join(id)` opens the relay's link to that game, leaving the one played in before, and answers its
`RelayNetwork` and `ServerInfo` once the player is seated, or rejects with why; `leave()` leaves it.
The page shows the game joined as it shows one joined from the start, and stops the game when its
relay ends. In a worker, the kit carries it all: `boot.lobby` asks the page to join or leave, and
the game's sockets are opened on the network of the game joined. `send` sends each datagram to the address it is
for, or `BROADCAST_ADDRESS`; one to the player's own address comes back without leaving, and `recv`
gives each with the address it is from. `relayFrame`, `unrelayFrame` and `controlFrame` make and
read the frames, for an engine or a test that speaks to the relay itself.

An engine whose messages may be longer than a datagram carries, a game's whole state handed to a
player who joins, sends them with `RelayMessages` from `@games/engine` on one port of its
`EngineNetwork`: each message's first byte says what it is, one of the module's kinds, all but
`PART` (255). `send(address, message)` sends one, a long one as `PART` datagrams one after the
other, and `receive((address, message) => …)` hands over every whole one that came, in order;
`forget()` lets go of a message not yet whole, as the players change. `relayMessage(kind, body)`
makes one. The relay loses nothing and keeps the order, so nothing is acknowledged or sent again.

## Write documentation for it

A module's documentation in EiN comes from what it already declares: each command's `spec` or
`arg` lines, each setting's `label` and `description`, and in `mod.json` its `nodeTypes` and the
environment variables it reads other than its settings, under `environment`. `docs commands`,
`docs node-types` and `docs env` read them from the installed modules, and so do the reference pages
of this site.

A guide for the people who use the module, written for them rather than for developers, goes in its
repository, beside `mod.json`. The modules published with EiN have theirs here, in this site's
**Modules** part, which EiN carries offline in **Documentation**.

## Use another module

A module shares files by naming them in `exports`, and another module imports them only if it
lists the first in `dependencies`:

```json
"dependencies": { "archive": "^0.1.0" }
```

With that, `recipes` may import what the Archive exports, as `@archive/<name>`, and run its
commands. Nothing else of the Archive's is reachable. A dependency is checked at setup: it must be
installed, at a version in the range, and it is set up first. `mod install` installs a missing
dependency along with the module. `mod info archive` lists what the Archive exports and which
installed modules depend on it.

To share your own files, export them: `"exports": { "./api": "./lib/api.ts" }` is imported
elsewhere as `@recipes/api`. By convention `./api` holds the types of what your commands answer as
JSON, imports nothing but other such files, and is what your own pages import too.

Your pages may import a dependency's exports too, components and code as well as types: the
exported file and what it imports are bundled into your pages, so a page of yours can be drawn by
another module's component, as a [game module's](#offer-games) is. When that module is updated,
your pages are bundled again with it. This came with core's module contract 0.15.75: give a module
that does it `"coreApi": "^0.15.75"`.

## Test it

A module's tests run inside a checkout of core, with the module in its `modules/` folder; see
[Building from source](source.md). There, `deno task sync:modules` writes the module's
`deno.jsonc` from its `mod.json` (never edit that file), `deno task check` type-checks it, and
`deno task test:one modules/recipes/test/` runs its tests.

A test imports `@ein/testing` and runs commands in an EiN with the module set up:

```ts
import { assertEquals } from '@std/assert';
import { createTestContext } from '@ein/testing';

const testCtx = createTestContext({ modules: ['recipes'], boot: true });

Deno.test({ name: 'recipes', sanitizeResources: false, sanitizeOps: false }, async () => {
  await testCtx.setup();
  const client = await testCtx.server.createShellClient();
  await client.exec("recipe-add 'Apple cake' --serves 8");
  const recipes = await client.execJson<{ title: string }[]>('recipe-list');
  assertEquals(recipes.map((recipe) => recipe.title), ['Apple cake']);
});
```

What depends on the day is tested with `testInZone(import.meta.url, 'Europe/Stockholm', name, run)`,
which runs a test in a time zone of its own, and `atClock('2026-07-14T22:30:00Z', run)`, which sets
the clock while `run` runs.

The tests in core check what every module must keep to: a module imports from core only
`@ein/client`, `@ein/api`, `@ein/paths` and, in pages, the interface's parts, and runs another
module's commands only when it depends on it.

## Publish it

1. Push the module to a repository named `module-recipes`, with `mod.json` at its top. Commit the
   commands with their execute bit (`git update-index --chmod=+x bin/*`): EiN installs each file
   with the mode the repository gives it.

2. Release versions as tags `v<version>`, such as `v0.1.0`, and raise `version` in `mod.json` with
   each: the minor when you add something another module may come to rely on, the major when
   something they use changes. Without a ref, `mod install` takes the highest of them, and the
   default branch only while there is none.

3. Install it on any EiN by its address, with a branch, tag or commit after `@` if you want one:

   ```bash
   # in EiN's terminal, as the administrator
   mod install https://forge.example:3000/wrenfield/module-recipes@v0.1.0
   ```

   EiN fetches the commit from the forge, checks the module as setup would, puts it in place, sets it
   up and starts its services.

4. To let administrators install it by name, they add your organisation to **Module sources**,
   `CFG_MODULE_SOURCES`. Then `mod install recipes` finds it, `mod search` lists it and
   **Settings → Modules** offers **Install** and **Update**. [Modules](../admin/modules.md#modules-from-other-places)
   covers sources that need a token.

When EiN's module API changes in a way that breaks modules, a module whose `coreApi` range the new
EiN does not satisfy is refused at setup with `needs @ein/client ^0.5.0, this core provides 0.6.0`.
Publish a version written for the new API, with its `coreApi` raised. An EiN that is older than the
API a release asks for still installs your module by name: `mod install` without a ref takes the
newest release whose `coreApi` it satisfies.

## Remove it

`mod remove recipes` asks before it removes anything, runs the module's `uninstall.sh` if it has
one, then takes back what setup did: its commands leave `PATH`, its services are stopped and
removed, its pipelines, settings, navigation and guide are unlinked, and its pages are rebuilt
without it. The module's content stays: its roots under `/archive`, and the values of its settings
in `/etc/config`, which come back if the module is installed again.

## If something goes differently

`mod setup` names each problem; `mod list --long` and the module's panel in **Settings → Modules**
show them afterwards.

| What you see                                                                  | What to do                                                                                                             |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `mod setup: module not found: /usr/modules/recipes`                           | The link in `/usr/modules` is missing; make it as in [Try the module](#try-the-module-on-your-ein)                     |
| `mod setup: no mod.json found in /usr/modules/recipes`                        | `mod.json` must be at the folder's top                                                                                 |
| `recipes: needs @ein/client ^0.7.0, this core provides 0.6.0`                 | `coreApi` asks for another version of the module API than this EiN has                                                 |
| `recipes: requires module 'archive' (^0.1.0), which is not installed`         | Install the dependency, or remove it from `dependencies`                                                               |
| `recipes: export './api' points at a missing file: ./lib/api.ts`              | Fix the path in `exports`                                                                                              |
| `recipes: ui.routes['/recipes'] must be a .tsx page: ui/pages/recipes.ts`     | A page is a `.tsx` file                                                                                                |
| `ui-build: recipes: …: '…' is neither lent by the shell nor the module's own` | The page imports a package the interface does not lend; see the table in [Add a page](#add-a-page-and-a-sidebar-entry) |
| `ui-build: recipes: …: '…' is not the module's own; a worker imports …`       | A worker imports only its module's files and its dependencies' exports; see [A Web Worker](#a-web-worker-for-a-page)   |
| `recipe-list: command not found`                                              | `mod setup` has not run since `bin/` was made, or the file is not in `bin/`; run `mod setup recipes`                   |
| `Access denied` when someone else runs a command                              | The file has no execute bit; `chmod 755` it, and commit the mode                                                       |
| The sidebar entry does not appear                                             | Run `ui-nav` and read its warnings: a missing field or an unknown section leaves an entry out                          |
| A page shows an error inside the frame                                        | Its bundle failed to load or the page threw; run `ui-build recipes` and read its output, then the browser's console    |

[Troubleshooting](../admin/troubleshooting.md) covers problems that are not the module's.

## Related pages

- [The module manifest](manifest.md): every field of `mod.json`
- [Writing a driver](drivers.md): bringing a kind of device to EiN
- [Teaching the assistant](../assistant/teaching.md): making the assistant use your module's commands
- [Games](../games/index.md): the page a game module's games are played on
- [Building from source](source.md): a checkout of core to type-check and test modules in
- [Modules](../admin/modules.md): installing, updating and removing modules as an administrator
- [The shell language](../shell/bash.md): the language bash commands and services are written in
- [Changes and pipelines](../concepts/pipelines.md): how work follows a change in the tree
- [Nodes and node types](../concepts/nodes.md): what a node and its attributes are
- [Core commands](../reference/commands-core.md#mod-setup): `mod setup` and the other `mod` commands

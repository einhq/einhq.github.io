# The module manifest

Every module has a `mod.json` at its root: who the module is, what it shares with other modules, and what it adds to what core already has. This page is the reference for each field, for the developer writing a module. [Writing a module](modules.md) explains how a module is put together; this page is what to look up while you write its manifest.

Nothing in a manifest is code. What a module does lives in its folders (`bin/`, `services/`, `pipelines/`, `ui/`, `etc/`), and `mod setup` finds those by where they are. The manifest names the module, lists its settings and node types, and declares what core should create or register for it.

## A small manifest

A module that adds a few commands, one setting and one page needs little more than this:

```json
{
  "name": "letters",
  "version": "0.1.0",
  "description": "Letters: scanned letters, who wrote them and to whom",
  "coreApi": "^0.7.0",
  "dependencies": { "archive": "^0.1.0" },
  "exports": { "./api": "./lib/api.ts" },
  "imports": {
    "@letters/parse": "./lib/parse.ts",
    "@std/path": "jsr:@std/path@^1.1.3"
  },
  "config": {
    "options": [
      {
        "key": "CFG_LETTERS_OCR_LANGUAGE",
        "scope": "system",
        "type": "select",
        "choices": ["en", "sv"],
        "default": "en",
        "label": "Letter language",
        "description": "The language a scanned letter is read in.",
        "group": "Letters"
      }
    ]
  },
  "ui": { "routes": { "/letters": "ui/pages/letters.tsx" } }
}
```

`letters` is an invented module, shown for the shape. The `ems` module's manifest is a real one with the same parts and no dependencies: a name, a version, a description, `coreApi`, four exports, its imports, seven settings and three pages.

## The fields at a glance

| Field                          | What it is                                                      | When it matters             |
| ------------------------------ | --------------------------------------------------------------- | --------------------------- |
| `name`                         | the module's name, its directory and its alias prefix           | always                      |
| `version`                      | its semver version, checked against dependents' ranges          | `mod setup`                 |
| `description`                  | one sentence shown wherever the module is listed                | display                     |
| `author`, `license`            | free text                                                       | display                     |
| `coreApi`                      | the range of core's module contract it is written against       | `mod setup`                 |
| `exports`                      | the files other modules may import                              | loading, type checks        |
| `imports`                      | its own private aliases and external packages                   | loading, type checks        |
| `dependencies`                 | the modules it needs, with version ranges                       | `mod setup`                 |
| `services`, `optionalServices` | the services beside EiN it needs, and those it works without    | install, `mod setup`        |
| `config.options`               | the settings it owns                                            | `mod setup`                 |
| `dropIns`                      | the drop-in folders its services read, and which to restart     | `mod install`, `mod remove` |
| `etcVersions`                  | earlier versions of its `etc/` files, by checksum               | `mod setup`                 |
| `environment`                  | environment variables it reads that are not settings            | documentation               |
| `nodeTypes`                    | the node types it defines; with a `root`, what `@` completes to | documentation, runtime      |
| `roots`                        | folders directly under `/archive` its content lives in          | `mod setup`                 |
| `indexes`                      | database indexes on node attrs its queries need                 | `mod setup`                 |
| `repairs`                      | what mends data an earlier release of it stored wrong           | the `repairs` service       |
| `ui.routes`                    | its pages, by route                                             | `ui-build`                  |
| `ui.open`                      | which route opens a node of a type                              | `ui-build`, browser         |
| `ui.shareLinks`                | which nodes the Access dialog offers a link for                 | browser                     |
| `ui.workers`                   | Web Workers its pages start, by name                            | `ui-build`                  |

EiN runs `mod setup --all` at every start, for every installed module in dependency order, so a field read by `mod setup` takes effect the next time EiN starts or the next time you run `mod setup <name>`. "Loading, type checks" means the field is read when the module's TypeScript is loaded, and by `deno task check` through the module's generated `deno.jsonc`. `ui-build` bundles the modules' pages; `mod setup` runs it after it has set modules up.

## Identity

### `name`

The module's name. It must be the name of the directory the module is installed in, `/usr/modules/<name>`, because dependencies and import aliases are both found by directory name. Use lower case letters, digits and hyphens: only such a name can be imported as `@<name>/…`.

The name is also the owner shown beside the module's settings, node types and commands, the prefix of its aliases (everything `archive` shares is imported as `@archive/…`), and the name its navigation, settings and documentation are linked under.

### `version`

The module's version, in semver: `"0.1.0"`. A module that depends on this one names a range, and `mod setup` refuses the dependent when the installed version is outside it. Step it as a caret range reads it: below 1.0.0, raise the minor when something a dependent uses changes or goes, and the patch for anything else; from 1.0.0, the major and the minor. Tag each released version `v<version>` in the module's repository, such as `v0.1.0`, which is what `mod install <name>@v0.1.0` installs. A prerelease, such as `0.2.0-dev.3`, meets the ranges its release meets: a dependent asking for `^0.2.0` takes it, so a range names releases alone.

### `description`, `author`, `license`

Free text. `description` is shown by `mod list --long` and `mod info`, on **Settings → Modules** and on the documentation's modules page. Write it as what the module is, for a reader: the Assistant's is "Assistant: answers questions by running EiN's commands for the user, with what the installed modules offer it".

### `coreApi`

The range of core's module contract the module is written against, as a semver range: `"^0.7.0"`. Core's side of it is `MODULE_API_VERSION` in `src/modules/types.ts`, at present `0.12.4`; `system-info` shows it on its `api` line.

The contract is what a module may use from core: `@ein/client`, `@ein/api`, `@ein/paths` and the Web UI's kit, `@ein/ui/*`. Core's `src/client/contract.snapshot` lists every symbol in it, and a test fails when the contract changes without the version and the snapshot changing too. Below 1.0.0 the minor is the breaking part: `^0.6.0` accepts 0.6.x and nothing else.

`mod setup` checks the range:

| Manifest                      | What `mod setup` says                                                         |
| ----------------------------- | ----------------------------------------------------------------------------- |
| no `coreApi`                  | `letters: no coreApi declared, assuming 0.6.0`, and it goes on                |
| a range that does not parse   | `letters: coreApi is not a valid semver range: …`, and it refuses             |
| a range core does not satisfy | `letters: needs @ein/client ^0.6.0, this core provides 0.5.0`, and it refuses |

## What a module shares and uses

`exports`, `imports` and `dependencies` decide what the module's TypeScript may import and which other modules' commands it may run. One function in core, `src/modules/resolve.ts`, applies the rule for the loader that runs `#!ts` commands, for `deno task sync:modules` and for the boundary test, so what type-checks, what runs and what the test allows are the same.

A bare specifier in a module's source is looked up in this order:

1. the module's own `imports`, longest key first, the way an import map resolves;
2. the module's own `exports`, under `@<name>/…`;
3. the `exports` of a module listed in `dependencies`, under `@<dependency>/…`;
4. core's own map: `@ein/client`, `@ein/api`, `@ein/paths` and `@ein/testing`, which no manifest restates.

In a core checkout, each module is a Deno workspace member with a `deno.jsonc` that `deno task sync:modules` writes from its `mod.json`. Never edit that file: change `mod.json` and run the task again. [Building from source](source.md) covers the checkout.

### `exports`

The module's public interface, `"./<name>": "./<file>"`. Another module imports the file as `@<module>/<name>`, and only when it lists this module in its `dependencies`. Nothing else in the module can be reached from outside it. An export is also usable inside the module under the same alias.

```json
"exports": {
  "./people/api": "./lib/people/api.ts",
  "./people/genealogy": "./lib/people/genealogy.ts",
  "./paths": "./lib/paths.ts"
}
```

A key is `./<name>`, or `./<area>/<name>` in a module made of several areas as the Archive is, in lower case with hyphens. The target is a path inside the module, starting with `./`, and the file must exist: `mod setup` refuses `export './api' points at a missing file: ./lib/api.ts`.

Exports the modules use by convention:

- `./api`, or `./<area>/api` in a module with areas: the types of what the module's commands answer under `JSON_OUTPUT=1`, for its own pages and for other modules. These files import only other API files, so a page can import them without type-checking the whole module.
- `./testing`: a stand-in other modules' tests may use. The media service client exports its fake media service this way.

### `imports`

What the module's own code uses: private aliases into its own files, and external packages.

```json
"imports": {
  "@assistant/agent": "./lib/agent.ts",
  "@std/assert": "jsr:@std/assert@^1.0.16",
  "mdast-util-from-markdown": "npm:mdast-util-from-markdown@^2.0.3"
}
```

Name a private alias after the module, `@<name>/…`, as you would an export; it is private because it is not in `exports`. A target is a path inside the module starting with `./`, or a package: `jsr:`, `npm:`, `node:`, `http:`, `https:` or `data:`. It is never a path into another module; that is what `dependencies` and the other module's `exports` are for.

An alias reaches below itself only when its key ends in `/` or it maps to a `jsr:` or `npm:` package. `@archive/timeline` mapped to a file says nothing about `@archive/timeline/facets`, which needs an entry of its own. Deno applies the same rule.

### `dependencies`

The other modules this one needs, as name and semver range: `"dependencies": { "ems": "^0.1.0" }`. A dependency is:

- checked by `mod setup`: it must be installed, at a version in the range;
- set up first, since modules are set up in dependency order; a cycle is reported as `mod setup: dependency cycle, skipping: a -> b -> a` and none of its modules is set up;
- the only way to import another module's `exports`;
- required to run another module's commands. Core's boundary test reads command names from `execute(…)` calls, pipeline `command:` lines and shell scripts, and fails on a call into a module that is not listed.

| Problem                                    | What `mod setup` says                                                      |
| ------------------------------------------ | -------------------------------------------------------------------------- |
| the module is not installed                | `letters: requires module 'archive' (^0.1.0), which is not installed`      |
| the range does not parse                   | `letters: dependency 'archive' has an invalid semver range: …`             |
| the installed version is outside it        | `letters: requires 'archive' ^0.2.0, but 0.1.0 is installed`               |
| the dependency's own version is not semver | a warning, `… has an unparseable version '…', not checked`, and it goes on |

An import of another module's file gets a message of its own when the module runs or is checked: `… imports '@archive/paths' but does not list 'archive' in its dependencies`, or `… '@archive/x' is not exported by 'archive' (exports: …)`, which lists what it does export.

### `services` and `optionalServices`

The services that run beside EiN, each in a container of its own, which the module talks to:

```json
"services": { "ems": "^0.6.1" },
"optionalServices": { "nominatim": "Looks addresses up on this machine." }
```

`services` names what the module needs, each with a caret range of the version it takes: the installation
runs the newest release in that range, and EiN lists one that is not installed as missing.
`optionalServices` names what the module works without and does more with, each with a sentence on what the
service does for it, which **Settings → Modules** shows with **Install** beside it. See
[Services a module needs](../admin/modules.md#services-a-module-needs).

## Settings

### `config.options`

The settings the module owns. `mod setup` adds them to EiN's table of settings and `mod remove` takes them out, so they appear on **Settings → System**, under **Profile → Preferences** for personal ones, and in `config list`, without core knowing them. [Configuration](../admin/configuration.md) describes how an administrator sees and changes them.

The values are never in the manifest. They live in `/etc/config` for system settings and in each person's `~/.config` for personal ones, and every shell sees them as environment variables.

```json
{
  "key": "CFG_MODEL_SLOTS",
  "scope": "system",
  "type": "number",
  "default": "2",
  "label": "Model requests in flight",
  "description": "How many model-bound media steps (faces, picture vectors, text in pictures, text vectors, transcripts, voices) EiN keeps in flight against the media service at once. …",
  "group": "Processing",
  "restarts": ["models"]
}
```

| Key           | What it is                                                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `key`         | the environment variable: `CFG_…` for a system setting, `CFG_USER_…` for a personal one                                                                             |
| `scope`       | `system` (one value, set by an administrator) or `user` (each person their own)                                                                                     |
| `type`        | `string`, `number`, `boolean`, `select`, `mode`, `user`, `group`, `secret` or `locale` (a language tag such as `en-SE`): the control, and what `config set` accepts |
| `choices`     | the allowed values, required for `select`                                                                                                                           |
| `default`     | what applies when nothing is set; always a string, never written to a file                                                                                          |
| `label`       | the setting's name on the Settings page                                                                                                                             |
| `description` | what the setting does, for the person reading the Settings page; say what changes, not how it is implemented                                                        |
| `group`       | the category it is listed under on the Settings page                                                                                                                |
| `restarts`    | the services that read it when they start, restarted when it changes                                                                                                |
| `restartNote` | shown instead of restarting, for a service that cannot be restarted from a page                                                                                     |
| `emptyMeans`  | what an empty value means, when empty is a choice rather than "not set"                                                                                             |

The example is the Media module's [`CFG_MODEL_SLOTS`](../reference/settings.md#cfg_model_slots). [Settings](../reference/settings.md) lists every setting the installed modules declare, with its default.

The names and the scope must agree:

- a `user` setting is named `CFG_USER_…` (the one exception is `HISTSIZE`, which bash owns), and a `system` setting is not;
- a `secret` is a key to another service. It is named `CFG_…_KEY`, a name only a secret may have, it is a `system` setting, and its `default` is `""`. No shell sees it, and the Settings page says only whether it is set. The Assistant's `CFG_LLM_KEY` is one.

A malformed setting does not stop the module. `mod setup` prints a warning such as `letters: option 'CFG_LETTERS_X': type 'select' needs choices` and leaves that setting out. A key that core or another module already registered is also left out, and the first owner keeps it. When that owner drops the setting, by an update that no longer declares it or by being removed, the module that was left out gets it: a setting moves from one module to another that way, whichever of the two is set up first.

### A module's own choice of values

A module that wants a setting, its own or core's, to have a value of its choosing writes it in `etc/config`, a shell file of `export KEY='value'` lines. `mod setup` links it as `/etc/config.d/<name>` and `mod remove` removes the link. The Archive's is:

```bash
# Read what is typed into the search box as filters: people, locations, years, kinds.
export CFG_SEARCH_PARSER='archive-parse'

# Give a phone that signs in with Nextcloud's app a staging category of its own for its photos.
export CFG_PHONE_UPLOADS='phone-uploads'
```

The file is read before the administrator's `/etc/config`, so a value set on the Settings page wins, and the Settings page shows a value that came from the file as the module's.

## Drop-ins

### `dropIns`

A module can read a folder the other modules put files in: `mod setup` links each module's `etc/<x>.d/` as `/etc/<x>.d/<module>`, and the module that reads `/etc/<x>.d` takes what is there. A service that reads such a folder as it starts names it here, with the services to restart when what is there changes:

```json
"dropIns": {
  "media-worker.d": { "restarts": ["media-worker"] },
  "media-models.d": { "restarts": ["models", "models-second"] }
}
```

The example is the Media module's: its workers take the kinds of work the modules name in `/etc/media-worker.d` and `/etc/media-models.d`. `mod install` restarts the services named that run once it has put in place a module whose drop-ins in the folder are new or changed, after every module is set up, so they find them linked; an update that leaves its drop-ins as they were leaves them running. `mod remove` restarts them when it removes a module that had some there. A drop-in changed by hand needs `service restart`. The field needs core's module contract 0.12.4 or later.

## Files in /etc

### `etcVersions`

`mod setup` records the checksum of each `etc/` file it copies into `/etc`, and replaces the copy with a new version of the module's for as long as it still has that checksum. Before module contract 0.16.34 core kept no record. A module that shipped such a file to an older core lists the SHA-256 checksums of those versions, so that a copy nobody has changed is recognised:

```json
"etcVersions": {
  "letters.yaml": ["1f0e6b0c5b0e7a3a4c1d9b8e2f7a6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b"]
}
```

With `coreApi` at `^0.16.34` or later, versions shipped from then on need no entry. A copy that is neither recorded nor listed counts as changed: it is left as it is, with a warning.

## Reference

These two fields describe; they do not change what EiN does, apart from `root` below. `mod setup` warns about an entry it cannot use and leaves it out of the documentation.

### `environment`

Environment variables the module reads that are not its settings, documented for `docs env` and the [Environment variables](../reference/environment.md) page:

```json
{
  "key": "SMHI_METOBS_URL",
  "kind": "option",
  "default": "https://opendata-download-metobs.smhi.se/api/version/1.0",
  "description": "Where weather asks SMHI's meteorological observations for the weather stations and their hourly values."
}
```

`key`, `kind` and `description` are required, `default` is what the reader falls back to when the variable is not set, and `kind` says how the variable reaches whatever reads it:

| `kind`       | How it is set                                                                |
| ------------ | ---------------------------------------------------------------------------- |
| `option`     | nobody sets it for you; export it in a shell to change how a command behaves |
| `deployment` | the EiN process's own environment, read once at start                        |
| `session`    | set for every shell by the server that opened it                             |
| `path`       | the tree's layout, exported at start                                         |
| `system`     | the rest of what EiN exports at start for scripts                            |
| `pipeline`   | set for a pipeline step by the event that started it                         |

A module almost always means `option`.

### `nodeTypes`

The node types the module defines, described for `docs node-types` and the [Node types](../reference/node-types.md) page. A node type exists as soon as a node carries it; one that is used but described nowhere is still listed, with its count and no description.

```json
{
  "type": "album",
  "label": "Album",
  "category": "content",
  "root": "/archive/albums",
  "description": "A collection of photos and videos that behaves as a directory. …"
}
```

`type`, `label`, `description` and `category` are required. `category` is `content` (what the archive holds), `structure` (what organises it) or `system`. `plural` names several of them ("People"; the label with an `s` when it is left out), and `searchable: true` offers the type on the Search page as a choice of what to show, which needs a `root`; words find its nodes once a `search-*` command of the module names the type in its `--kinds` answer, as `search-recipe` does `recipe`.

On the Search page, where kinds of things stand side by side, these say how the type's nodes look:

| Field        | What it gives                                                                                                                                                                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`       | The name of a [Tabler icon](https://tabler.io/icons), such as `chef-hat`: before the kind's name, and before a line in the list                                                                                                                                      |
| `color`      | One of `red`, `pink`, `grape`, `violet`, `indigo`, `blue`, `cyan`, `teal`, `green`, `lime`, `yellow` and `orange`: the ground under a card's name. Taken already are `blue` (albums), `grape` (people), `teal` (locations), `green` (cameras) and `orange` (devices) |
| `facts`      | What is said beside its name, from the node's attributes                                                                                                                                                                                                             |
| `coverWhole` | `true` draws its cover whole, over itself blurred, instead of filling the card with it: for box art, which comes in every shape                                                                                                                                      |

`facts` is a list, of which the first that the node has is said. An attribute inside another is written with a dot, as `autoAlbum.timeStart`:

| Fact                                          | Says, for example        |
| --------------------------------------------- | ------------------------ |
| `{ "when": "timeStart", "until": "timeEnd" }` | 12–14 Jun 1998           |
| `{ "born": "born", "died": "died" }`          | 1931 – 2004, or b. 1983  |
| `{ "minutes": "totalMinutes" }`               | 1 h 10 min               |
| `{ "text": "city" }`                          | What the attribute holds |

```json
{
  "type": "recipe",
  "label": "Recipe",
  "category": "content",
  "root": "/archive/recipes",
  "searchable": true,
  "icon": "chef-hat",
  "color": "red",
  "facts": [{ "minutes": "totalMinutes" }],
  "description": "One dish: its title and how many it serves."
}
```

A type whose nodes live directly under one folder names that folder as `root`, and that makes it something an `@` in the search box completes to. Typing `@hel` lists the names, matching what you typed, of the nodes of every such type directly under its root, so Helen Okafor's person node comes up. `mod setup` registers the types with a root and `mod remove` drops them. When two modules give the same type a root, the first one set up keeps it. Core's own `device`, under `/dev`, is no module's to take.

## The archive

### `roots`

The folders directly under `/archive` that the module's content lives in. The Archive's are:

```json
"roots": ["/archive/people", "/archive/locations", "/archive/cameras", "/archive/albums", "/archive/sources"]
```

Each must be `/archive/` followed by one name of lower case letters, digits, `_` and `-`, starting with a letter. `mod setup` creates a missing one, owned by the administrator and the users group, with mode 1771: anyone else, someone holding a link included, reaches what is shared with them under it but cannot list it, and its sticky bit keeps a member from removing what they may not change. Nothing removes one, so removing a module does not delete its content. Name the roots in your module's own code too, so its dependents can use them: the Archive exports them as `@archive/paths`.

### `indexes`

Database indexes on node attributes, for the queries the module's data is asked. `mod setup` creates each one that is missing.

```json
"indexes": [
  { "name": "camera_taken_utc", "on": ["cameraPath", "takenAtUtc"], "partial": "cameraPath" },
  { "name": "spoken_text", "on": ["text"], "partial": "text", "using": "trigram" },
  { "name": "duplicate_deferred", "on": ["duplicate.deferred"], "using": "statistics" }
]
```

| Key         | What it is                                                                                                                       |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `name`      | lower case letters, digits and `_`, starting with a letter; the index is named `<attrs table>_<name>_idx`                        |
| `on`        | the attributes, in order; a dotted path reaches into a nested attribute (`relation.from`)                                        |
| `partial`   | index only the nodes where this attribute is set: small and cheap for an attribute few nodes have                                |
| `collation` | `bytes` (the default), `en` or `sv`: the order the values are kept in, which must be the order a query asks for to use the index |
| `using`     | `trigram` or `statistics`, below                                                                                                 |

`using: "trigram"` makes a trigram index over one attribute's text instead. It serves a search for a substring anywhere in the text, and no order, so it takes one attribute in `on` and no `collation`. `using: "statistics"` makes no index at all, only the database's statistics on one attribute, for a condition no index serves that the planner would otherwise misjudge, such as asking for nodes that lack an attribute few nodes have. It takes one attribute and neither `collation` nor `partial`.

If any of `nodeTypes`' roots, `roots` or `indexes` is malformed, `mod setup` warns, for example `letters: index 'Taken': invalid name 'Taken' (lower case, digits, _)`, and none of the three is used: no root is created, no index is made and no type completes after `@`.

### `repairs`

Commands that mend what an earlier release of the module stored wrong. EiN runs each one once by itself on every
installation, after the update that brings it ([Repairs after an update](../admin/updating.md#repairs-after-an-update)).

```json
"repairs": [
  {
    "id": "servings",
    "description": "Gives the recipes that 0.2.3 and earlier saved without servings the number their text says",
    "command": "recipes-servings-repair --apply"
  }
]
```

| Field         | What it is                                                                                                                                                              |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`          | Its name in the module: lower case letters, digits and `-`. EiN remembers by it what has run, so one that must run again everywhere gets a new one                      |
| `description` | What it mends, in a sentence                                                                                                                                            |
| `command`     | The command as it is typed to write. Stopped, it exits 130, and it must bear being run again                                                                            |
| `after`       | Repairs that go first, as `["media/deinterlace"]`; one that is not there is not waited for                                                                              |
| `everyDays`   | How many days after it was done it runs again, for one that cannot reach everything at once, such as what is in a trash                                                 |
| `asks`        | For what only a person can decide: `{ "command": "…", "count": "…" }`, a command that only looks, and the field of its JSON answer that says how many there are to mend |

It runs as the administrator, after the repairs of the modules this one depends on. Exit 0 means done.
Exit 75 (`STEP_EXIT_TEMPORARY`) means that what it needs is away: it is tried again every hour. Any other exit is a
failure, tried again after 1, 6 and 24 hours and then shown on the Status page.

## Pages

### `ui.routes`

The module's pages: each route with the file that draws it, relative to the module's root.

```json
"ui": {
  "routes": {
    "/cameras": "ui/camera/pages/cameras.tsx",
    "/cameras/:id": "ui/camera/pages/camera.tsx"
  }
}
```

A route is a path below `/` made of literal and `:param` segments; `/` itself is the home page, which belongs to the Web UI. The page is a `.tsx` file inside the module, and its default export is the page's component. If `ui.routes` is present it must hold at least one route.

`ui-build` bundles the pages inside the running EiN whenever modules are set up or removed, and the browser loads a module's bundle the first time one of its routes is opened. When two modules give the same route, the module whose name sorts later is left out: its pages are not served and `ui-build` reports `/cameras is archive's route already`. A route at the exact path of one of the Web UI's own pages is never reached, since the interface's own is matched first.

How a route is shown, as a page, in a dialog, in the side drawer or full screen, is decided by the entry that opens it in the module's `ui/nav.json`, not by the route. [Writing a module](modules.md) covers navigation entries.

### `ui.workers`

Web Workers the module's pages start: each worker's name with its script, relative to the module's root.

```json
"ui": {
  "routes": { "/solver": "ui/pages/solver.tsx" },
  "workers": { "solver": "ui/solver/worker.ts" }
}
```

A name is made of letters, digits, `-` and `_`, and the script is a `.ts` or `.js` file inside the module. The module needs `ui.routes` too, as its pages are what start its workers. `ui-build` bundles each worker into a script of its own, from what it imports of the module's files and of what the modules it depends on export; the Web UI lends a worker nothing, so it imports no React, Mantine or `@ein/ui/*`, and no CSS. A page starts one with `moduleWorker` from `@ein/ui/lib` ([A Web Worker for a page](modules.md#a-web-worker-for-a-page)). The field needs core's module contract 0.15.77 or later.

### `ui.open`

Which route opens a node of a type, so the Web UI can link nodes it finds but does not know: search results, completions in the header, and **Open** in the node explorer.

```json
"open": {
  "person": "/people/{name}",
  "album": "/albums/{path}",
  "camera": "/cameras/{name}"
}
```

| Placeholder | Replaced by                  |
| ----------- | ---------------------------- |
| `{name}`    | the node's last path segment |
| `{parent}`  | the segment before it        |
| `{path}`    | the node's whole path        |

Each is URI-encoded. A route must start with `/` and use no other placeholder. A type that no installed module names is shown without a link.

A key that is a folder, starting and ending with `/`, opens whatever is under it, whatever its type: a module's own files that are plain files to EiN, such as YAML it keeps under `/etc`. It may also use `{rest}`, the path below the folder without its extension, and the longest folder a node is under wins over its type:

```json
"open": { "/etc/automations/": "/automations/{rest}" }
```

`/etc/automations/hall-light.yaml` then opens at `/automations/hall-light`, and a deeper
`/etc/automations/upstairs/hall.yaml` at `/automations/upstairs%2Fhall`. Core opens a `device` at its page itself, and a `log`, `track` or `control` directly under a device at its device's page, so a module names no route for those; a module adds a tab to the device page with a `device.tabs` panel instead ([A tab on the device page](drivers.md#a-tab-on-the-device-page)).

When a folder's page is not for everything under it, give the route with the node types it is for. A page for one document is for its file, not for a subfolder of the library:

```json
"open": { "/archive/documents/": { "route": "/documents?document={path}", "types": ["file"] } }
```

Such an object names `route` and at least one of `types`, `depth` and `extension`. `types` needs core's module contract 0.16.60 or later. From that contract on, what a file keeps in its own `metadata/` and `thumbnails/` has no folder's route.

`depth` says how many levels below the folder the route's nodes are, when not at any: 1 is what is right in the folder. An automation is a file right in `/etc/automations`, and its own scripts are files below it, which **Open** is to show in the editor:

```json
"open": { "/etc/automations/": { "route": "/automations/{rest}", "types": ["file"], "depth": 1 } }
```

It needs core's module contract 0.16.62 or later.

`extension` says what the names of the route's nodes end with, when not anything, so a README kept beside a module's files is not taken for one of them:

```json
"open": { "/etc/automations/": { "route": "/automations/{rest}", "types": ["file"], "depth": 1, "extension": ".yaml" } }
```

An object may name `extension` alone, and `ui.shareLinks` takes it too. It needs core's module contract 0.16.68 or later.

A folder with `false` is left out of a shorter one, for files the module's page does not show. **Open** then does what it does for any other file, such as opening a text file in the editor. It needs core's module contract 0.16.59 or later:

```json
"open": {
  "/archive/documents/": { "route": "/documents?document={path}", "types": ["file"] },
  "/archive/documents/types/": false
}
```

### `ui.shareLinks`

Which nodes the **Access** dialog offers a link for, and how the link opens them. Keys are as `ui.open`'s: a node type, or a folder ending with `/`.

```json
"shareLinks": {
  "album": { "shows": "node", "noun": "album" },
  "/archive/dashboards/": { "shows": "account", "noun": "dashboard" },
  "/archive/documents/": { "shows": "node", "noun": "document", "types": ["file"] }
}
```

| Field       | What it is                                                                                                                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `shows`     | `node`: the link shows the node and what it holds, as an album's does. `account`: the link signs in read-only as an account the person sharing picks, a display link, as a dashboard's does on a wall screen |
| `noun`      | What the dialog calls the node: "Anyone with the link can see this album"                                                                                                                                    |
| `types`     | The node types under a folder's key the link is offered for, when not all of them: a document, but not the folder it is in. Core's module contract 0.16.54 or later                                          |
| `extension` | What the names under a folder's key end with for the link to be offered, as in `ui.open`: `".yaml"`. Core's module contract 0.16.68 or later                                                                 |

A folder with `false` is left out of a shorter one's links: `"/archive/documents/types/": false`. It needs core's module contract 0.16.56 or later.

A node no installed module names here is shared with people and groups only. [Access](../guide/access.md) describes both kinds of link, and [Show a dashboard on a screen](../dashboard/screens.md) a display link. The field needs core's module contract 0.14.18 or later.

## What `mod setup` finds without a field

Some of what a module brings is found by where it is in the module, not by a field in `mod.json`:

| In the module             | What `mod setup` does with it                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `bin/`                    | adds it to every shell's `PATH`; each file is a command, a shell script or `#!ts` TypeScript                 |
| `services/<name>/`        | registers and enables a service from its `start.sh`; a service the module no longer ships is retired         |
| `pipelines/*.yaml`        | defines each pipeline; one the module no longer ships is undefined                                           |
| `ui/nav.json`             | links it as `/etc/ui/nav.d/<name>.json`: its sidebar, top-bar and panel entries, each opening a route        |
| `ui/index.html`           | links `ui/` as a site under `/var/www/<name>`                                                                |
| `etc/config`              | links it as `/etc/config.d/<name>`: the module's own choice of setting values                                |
| `etc/<x>.d/`              | links it as `/etc/<x>.d/<name>`, for whichever module reads `/etc/<x>.d/*` (`assistant.d`, `dashboard.d`)    |
| the rest of `etc/`        | copies each entry into `/etc`; a file nobody has changed there is updated, a changed one left with a warning |
| `lib/`, `types/`, `test/` | ordinary source, reached through `imports` and `exports`                                                     |
| `deno.jsonc`              | generated from `mod.json` by `deno task sync:modules`; never edited                                          |

Commands are also found by name. Core runs a module's command when it is named after a role: `members-<type>` for what a node of that type holds, `subject-<kind>` for `search --subject`, `search-*` providers for the search box, `news-<x>`, `events-<x>` and `onthisday-<x>` for the home page's sections, `renamed-<x>` for a new username or group name, and `moved-<x>` for nodes that were moved. [Writing a module](modules.md) gives each role's arguments and answer. [Teaching the assistant](../assistant/teaching.md) covers what a module gives the assistant through `etc/assistant.d`.

## Check a manifest

`mod setup` checks the manifest before it changes anything, since the commands, services and pipelines it registers are live the moment they land.

1. Put the module in place, or change its `mod.json`.
2. In EiN's terminal, as an administrator, set it up again:

   ```bash
   # in EiN's terminal
   mod setup letters
   ```

3. Read what it prints. On success it lists what it did and ends with `Module 'letters' setup complete`.

What goes wrong falls in two kinds:

| Kind    | What it covers                                                                                                                                                                                    | What happens                                                                        |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Error   | the directory name, `coreApi`, `dependencies`, `exports`, `imports`, `ui`, and a field of the wrong shape (`config.options`, `nodeTypes`, `environment`, `indexes` or `roots` that is not a list) | the module is not set up at all; each problem is printed as `mod setup: letters: …` |
| Warning | a missing `coreApi`, a malformed setting, node type, environment variable, index or root                                                                                                          | the module is set up without the entry; the warning is printed                      |

A module installed under another directory name is refused with `letters: must be installed as /usr/modules/letters, the directory named after it`. When a later step fails, for example a service that cannot be added, `mod setup` ends with `mod setup: module 'letters' setup incomplete`.

`mod list` shows afterwards how each module's last setup went, and **Settings → Modules** shows the same for each module. [Modules](../admin/modules.md) describes both, and [`mod-setup`](../reference/commands-core.md#mod-setup) and [`mod-info`](../reference/commands-core.md#mod-info) the commands.

In a core checkout, `deno task check` type-checks the modules against their manifests, and core's tests include the boundary test and a check that each `deno.jsonc` matches its `mod.json`.

---
date: 2026-12-16
summary: 'What a small EiN module looks like: Recipes with one node type, a scraper that fills it, and Todo, whose lists are folders and Markdown files.'
cover: recipe@2x.webp
---

# Recipes and Todo: what a small module is

Some of EiN's modules are large: the Archive, with its pipelines and media. Others are **just an application**: a node type or a few files, some commands, and a page or two. This post walks through three of the small ones, **Recipes**, its **recipe scraper** and **Todo**, and ends with **Documents**, which shows where a module stops being small. All of them are built from the parts that [the post about the core](../meet-ein/index.md) describes.

## What a small module brings

| Module         | Its data                               | Commands | Routes | TypeScript   | Depends on |
| -------------- | -------------------------------------- | -------- | ------ | ------------ | ---------- |
| Recipes        | A node type, `recipe`                  | 7        | 4      | ~1,300 lines | Media      |
| Recipe scraper | None of its own                        | 2        | 0      | ~700 lines   | Recipes    |
| Todo           | Folders and Markdown files             | 19       | 9      | ~5,700 lines | Nothing    |
| Documents      | Files with attributes, plus YAML files | 19       | 2      | ~5,000 lines | Media, EMS |

The line counts leave out tests. None of the four runs a service. More than half of Todo is its pages.

## Recipes: one node type

A module's manifest, `mod.json`, says what the module adds to the core's own machinery. This is the part of the Recipes manifest that shapes the module:

```json
"roots": [
  "/archive/recipes"
],
"nodeTypes": [
  {
    "type": "recipe",
    "label": "Recipe",
    "plural": "Recipes",
    "category": "content",
    "root": "/archive/recipes",
    "searchable": true
  }
],
"ui": {
  "routes": {
    "/recipes": "ui/pages/recipes.tsx",
    "/recipes/new": "ui/pages/new-recipe.tsx",
    "/recipes/edit": "ui/pages/edit-recipe.tsx",
    "/recipes/:name": "ui/pages/recipe.tsx"
  },
  "open": {
    "recipe": "/recipes/{name}"
  }
}
```

A recipe is **one node** in `/archive/recipes`, named after its title. Its attributes hold everything that is written about it: servings, time, categories, ingredients, steps. There is no table and no schema to migrate. The pictures are ordinary files in its `pictures/` directory, and one of them is its cover. `ui.open` makes every `recipe` node a link to its page, wherever EiN shows it.

The whole interface is also available as **seven commands**:

```bash
recipe-create 'Wrenfield apple cake' --serves 8 --categories 'Baking, Dessert' \
  --ingredients $'4 apples\n2 dl sugar\n200 g butter' \
  --steps $'Slice the apples.\nBake for 45 minutes.'
recipe-list --category Baking
recipe-show wrenfield-apple-cake
recipe-set wrenfield-apple-cake --rating 5
recipe-categories
recipe-cover wrenfield-apple-cake
search-recipe 'apple cake'
```

Nobody types the last one. `search` asks every command on `PATH` that is named `search-…`. So the top bar finds recipes by title and description, and the core does not need to know that recipes exist.

Recipes use the access rules of the tree itself. A new recipe gets the mode `0775` and belongs to the group `users`. Everyone who is signed in can read it, and members of `users` can change it.

Otherwise, the recipe pictures would be mixed with the family's photos. So the module marks `/archive/recipes` as **unlisted**, which keeps the pictures off the Media page and the map. The module also says that the folder only needs **renditions**, which are the thumbnails. No pipeline looks for faces or text in a picture of a cake. The module depends on Media because of the thumbnails.

### Ingredients: a line as written, an amount as read

An ingredient is stored as **the line you wrote**, plus what EiN can read from that line: a quantity, a unit and a name. `2 dl sugar` is `2`, `dl`, `sugar`. A line without an amount, such as `salt and pepper`, keeps only its text. The code that reads a line understands `1 1/2`, `1½`, `1,5` and ranges, and Swedish and English units. It also skips a remark in parentheses or an `or …` alternative. A line that starts with `#` names a section.

A recipe's page scales the recipe by multiplying the quantities. At the number of servings that the recipe was written for, the page shows each line exactly as it was typed. At any other number, it builds the line from the parts. It also rounds the amount the way a cook reads it:

- from ten, to a whole number
- from one, to one decimal
- below one, to two decimals

The units are not converted, and you can get half an egg. Try it. This figure runs the module's own code:

<figure class="demo" id="scale"><p class="demo-fallback">Written for 8 and shown for 12, <code>4 apples</code> becomes <code>6 apples</code>, <code>200 g butter</code> becomes <code>300 g butter</code>, <code>3 eggs</code> becomes <code>4.5 eggs</code>, and <code>a pinch of salt</code> stays as written.</p></figure>

![The page of the Wrenfield apple cake, scaled from 8 servings to 12: ingredients under Batter and Topping on the left, numbered steps on the right, the first one struck through.](recipe.webp "Scaled to twelve. Tap a step to strike it through, so that you keep your place. Neither the scaling nor the strike is saved.")

## The scraper: a second module that writes the first one's recipes

The **recipe scraper** is a module of its own. It has two commands and no pages:

```bash
# as a user in the users group
recipe-import https://www.example.org/recipes/barley-soup
recipe-crawl koket --limit 20
```

The scraper's manifest names Recipes as a dependency, and the scraper imports what Recipes chose to share:

```json
"dependencies": {
  "recipes": "^0.7.0"
}
```

```json
"exports": {
  "./api": "./lib/api.ts",
  "./store": "./lib/store.ts",
  "./ingredients": "./lib/ingredients.ts"
}
```

The first excerpt is from the scraper's `mod.json`, and the second is from Recipes. A module can import **only what is exported by a module that it depends on**. So the scraper creates recipes with the same function as `recipe-create`, and it reads ingredient lines with the same code as the page.

- **Any page with a [schema.org Recipe](https://schema.org/Recipe)** in its JSON-LD can be imported. Two Swedish sites, ICA and Köket, give more than the JSON-LD says, such as the sections of the ingredient list, and the scraper reads that too. For a flat list from another site, the scraper guesses the sections. It takes a short line with no amount, followed by a line with an amount, as the start of a section.
- If a recipe already has the address of a page, the page is **not fetched again**.
- `recipe-crawl` imports from ICA's or Köket's own list of recipes, 20 at a time unless told otherwise. If you run it again, it continues where it stopped.
- The scraper sends requests to a site **at most once a second**. When a site answers that it is busy, the scraper waits and then tries again.
- The scraper **refuses** an address on the local network. Otherwise, a member could make EiN fetch from EiN's own services or from a device in the house. The administrator can allow local addresses with `CFG_RECIPE_IMPORT_PRIVATE`.

## Todo: no node type at all

Todo adds **no node type, no root and no index**. A list is a folder, and an item is a Markdown file in it:

```markdown
---
due: 2026-12-24
assignee: david
---

# Leeks and carrots
```

The first heading is the title, the text after it is the description, and the front matter holds the rest. So you can edit an item with any editor, over SFTP, or on the Todo page. `ls` on a list shows the items that are not started. A list is a **board**:

- The list's own folder is the **Todo** column.
- Every folder in it is a column, so `mkdir` makes a new column.
- `done/` is the **Done** column. Moving an item there also writes `done:` and `done-by:` into its front matter.

To change an item, a command rewrites its file. The commands therefore change the items of a list **one at a time**. So nothing is lost when two people add or move items at the same moment.

![The Shopping list as a board: four items in Todo, one of them due on 24 December and given to David, two in the column In the basket, and Milk in Done.](board.webp "A shared list. The column In the basket is a folder.")

A list can also do more, for a project with several parts. It can number its items and sort them into kinds. Items can also be placed under other items, and they can hold comments. You turn on numbers and kinds for each list separately, in the folder's attributes, so a shopping list stays a plain folder.

### How a group makes a list shared

A list is in one of two places:

```bash
todo-list-create 'Before the trip'          # ~/todos, your own
todo-list-create Shopping --group users     # /groups/users/todos, everyone's
```

Todo has **no sharing settings** and checks no membership when it reads a list. The difference between your own list and a shared one is where the folder is. `~/todos` is made with mode `0700`. A group's shared home, `/groups/users`, belongs to the group and has mode `0770`. In EiN, every new node also gets the **group of its parent**. By default, its mode comes from the parent's mode:

```ts
export const modeUnder = (parentMode: number): number => 0o750 | (parentMode & 0o025);
```

This works like a setgid directory in Linux, but it applies everywhere. A new folder inside a folder with mode `0770` also gets `0770`. So the `todos/` folder, the list and each item David adds all belong to `users`, and Helen can change them:

| Node                              | Group   | Mode   |
| --------------------------------- | ------- | ------ |
| `/groups/users`                   | `users` | `0770` |
| `/groups/users/todos`             | `users` | `0770` |
| `/groups/users/todos/Shopping`    | `users` | `0770` |
| An item in it, whoever added it   | `users` | `0770` |
| `/home/helen/todos`, for contrast | `helen` | `0700` |

When David runs `ls /home/helen/todos`, the answer is _Access denied_, and search never shows him what is in that folder. To share a list with another group, you give that group a shared home. The module adds only one rule of its own: an item can only be **given to** a member of the list's group.

### Where else the list shows

Todo also appears outside its own page, although no other part of EiN names it. Home runs every `events-…` command to list the items that are falling due, and `events-todo` is one of those commands. The [Dashboards](../../docs/dashboard/index.md) module finds a **Todo list** card in Todo's `etc/dashboard.d/cards.json`. The [Assistant](../../docs/assistant/index.md) finds the commands that it may run in `etc/assistant.d/tools`, and it asks before any of those commands changes something.

## Writing one like it

This is the whole Recipes module:

```text
module-recipes/
├── mod.json
├── bin/          recipe-create, recipe-list, recipe-show, …
├── lib/          the store, the ingredient reader, the types
├── ui/
│   ├── nav.json  the sidebar entry and the Create menu
│   └── pages/    the list, one recipe, new and edit
└── test/
```

A command is a TypeScript file whose default export carries a `spec`: its arguments, its examples and whether it reads or writes. That one object gives the command its `--help`, its completion and an entry in the reference. It also tells the Assistant whether to ask before it runs the command.

A page gets its data by **running a command**. This is the edit page, without the code for its empty states:

```tsx
const [params] = useSearchParams();
const path = params.get('path') ?? '';
const recipe = useCommand<Recipe>(`recipe-show ${shq(path)}`);
if (recipe.loading && !recipe.data) return <PageLoader />;
return <RecipeForm recipe={recipe.data} />;
```

Saving the form runs `recipe-set`. You do not write an API in addition to the commands. The commands run as the person who reads the page, so the page does not need access checks of its own. `ui/nav.json` adds the ways to reach the module: a sidebar entry, and a row in the **Create** menu that opens `/recipes/new` in a dialog. [Writing a module](../../docs/develop/modules.md) builds a smaller recipes module from an empty folder. EiN bundles the pages itself, so there is no build step.

## Documents: where small stops

The **Documents** module files a household's paperwork by sender, kind and date. Its data is still simple. A document is an ordinary file under `/archive/documents`, and its attributes hold what is known about it. Each correspondent and document type is a small YAML file.

Documents is more than an application because it **acts on its own**. It has four [pipelines](../meet-ein/index.md):

- When you drop photos of pages in the inbox, they become a document, with the pages flattened and evenly lit.
- A batch scan is split into separate letters at the separator sheets.
- The text of a new document is used to suggest its correspondent, type and date.
- A scanned document gets a searchable PDF.

The pipelines need Media and the media service, so the module needs a container that runs next to EiN. The commands and the page are only a small part of the module.

## Read more

The documentation covers [Recipes](../../docs/recipes/index.md), [Todo](../../docs/todo/index.md) and [Documents](../../docs/documents/index.md) from the user's side. `mod install recipe-scraper` installs the scraper and the modules that it depends on, and `mod install todo` installs the lists. The source of [Recipes](https://github.com/einhq/module-recipes), [the scraper](https://github.com/einhq/module-recipe-scraper), [Todo](https://github.com/einhq/module-todo) and [Documents](https://github.com/einhq/module-documents) is on GitHub, and it is short enough to read.

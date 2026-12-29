# Recipes

The Recipes module keeps the household's recipes: their ingredients and steps, how many they serve,
how long they take, and pictures of the dish. A recipe's page scales the ingredients to the number
of servings you want.

## Install it

Install it from **Settings → Modules**, or in EiN's terminal:

```bash
# in EiN's terminal, as the administrator
mod install recipes
```

**Recipes** is then in the sidebar, under **Browse**, and **Recipe** in the top bar's **Create**
menu. It brings the [Media](../media/index.md) module, which reads the recipes' pictures and makes
their thumbnails through the [media service](../ems/index.md); the Archive is not needed.
[Modules](../admin/modules.md) covers installing and removing modules.

## Where recipes are

Every recipe is in `/archive/recipes`, one node of type `recipe` each. Everyone with an account can
read the recipes, add to them and change them. Someone who is not signed in sees a recipe only when it
is [shared with them](../guide/access.md), by a link say, and then that one alone.

A recipe's address is made from its title: the words with a capital each and `_` between them,
accented letters written without the accent, and signs left out. Wrenfield apple cake is
`/archive/recipes/Wrenfield_Apple_Cake`. A second recipe with that title gets a number after it,
`Wrenfield_Apple_Cake-2`, and a long title is cut after a whole word.

**When you change the title, the address follows**, in the dialog or in the terminal, and links to
the recipe and its pictures follow with it. A bookmark to the old address, or one you sent somebody,
stops working. To give a recipe an address other than its title's, use `recipe-rename`:

```bash
# in EiN's terminal
recipe-rename Wrenfield_Apple_Cake --slug Sunday_Cake
```

Without `--slug`, the recipe gets the address of its title again.

Recipes added by an older EiN have addresses in lower case with hyphens, such as
`wrenfield-apple-cake`. They go on working until you change the title. `recipe-rename --all` writes
them all as above; see what it would do with `--dry-run` first.

A recipe's pictures are files in its `pictures/` folder, and one of them is its cover. They are not
part of the library: `/archive/recipes` is marked unlisted, so the library's own views (the Media
page, the map, On this day, search's pictures) leave them out, and it
[wants only renditions](../concepts/pipelines.md#which-processing-a-folder-wants), so the pictures
get their thumbnails and nothing else, also when the Archive is installed: no dates, faces, text or
picture search. The recipes themselves are found by search, by their title and description.

### Recipes from an earlier version

Up to version 0.7.2 of the module, the recipes could also be read by someone who had opened any share
link, an album's say, and knew EiN's commands. The update closes the recipes to them by itself, once, within minutes of the
start; with thousands of them it takes some minutes more. Everyone with an account reads what they read
before, and a link to a recipe still opens it. In EiN's terminal, as the administrator, `recipes-repair`
says how many recipes, files and folders are still open that way, and `recipes-repair --apply` closes
them. Run it after restoring a backup or a recipe from the trash from before the update, or after
moving in files from elsewhere that anyone may read. A recipe you had shared with **Visitors who are
not signed in** is closed to them too: share it again in its **Access** tab. So are the recipes on a
screen that shows things as a group other than **Users**, until they are shared with that group.

What is [mounted](../concepts/files.md#mounts-parts-of-the-tree-kept-elsewhere) in the recipes folder is closed too, except where EiN cannot do it:
a mount that is read-only, or a host folder or an SFTP server, which keeps no access lists, so that closing
it would close it to everyone with an account too, or a mount whose disk or machine is away. The rest is closed all the same, and `recipes-repair --apply`
says how much is left and the first of it, and after four tries the
[**Status** page](../admin/monitoring.md) says so too. Change the permissions where
the files are, or leave it be with `repairs skip recipes/others`.

## Write a recipe

Choose **Create → Recipe** in the top bar, or **New recipe** on the Recipes page. Only **Title** is
needed; fill in what you know:

- **Serves**: how many servings the amounts are written for. A recipe's page can scale them only
  when this is said.
- **Time in minutes**, **Difficulty** and **Rating**.
- **Categories**: separated by commas, such as `Baking, Dessert`. The Recipes page narrows to one.
- **Ingredients** and **Steps**: one per line. A line starting with `#` names a section, and the
  lines after it belong to it until the next such line:

  ```
  4 apples
  # Batter
  2 dl sugar
  100 g butter
  ```

- **Language**: the language the recipe is written in, such as `sv` for Swedish. EiN's own words
  stay in yours; a recipe's amounts are written the way its language writes numbers.
- **Taken from**: the address of the page the recipe came from. Its page links back to it.

The **Access** tab says who sees the recipe and may change it; left alone, everyone with an account
may do both, as with the others.

Choose **Create**. **Edit** on a recipe's page opens the same dialog; a field you empty is taken away.

## Cook from a recipe

Open **Recipes** in the sidebar and pick a recipe. The page has the three tabs that
[every page of things](../guide/interface.md#start-cards-and-list) has:

- **Start** has the **Newest** recipes, those **Ready within half an hour**, and a shelf for each
  category with at least four recipes, whose title opens all of it.
- **Cards** and **List** have every recipe. A card says how long the recipe takes and how many it serves.

Type in **Filter recipes…** to narrow them by title, and use **Category** and **Sort** beside it.
**Sort** offers **Title (A-Z)**, **Newest first** and **Quickest first**, which has only the recipes
that say how long they take.

On a recipe's page:

- The **−** and **+** beside **Ingredients** change the number of servings, and every amount EiN
  could read changes with them: `2 dl sugar` for four becomes `3 dl sugar` for six. A line without an
  amount, such as `salt and pepper`, stays as written.
- Tap an ingredient or a step to strike it through, to keep your place while cooking. Neither the
  servings nor what is struck through is saved.
- **Upload** in the page's header adds pictures, or drop them on the page. The first becomes the
  recipe's cover; under the recipe, the star on another makes it the cover instead.
- **Move to trash** under ⋮ takes the recipe, with its pictures, into your trash.

## From the terminal

The [Recipes commands](commands.md) do the same from EiN's terminal: `recipe-create`, `recipe-set`,
`recipe-show`, `recipe-list`, `recipe-categories`, `recipe-cover` and `recipe-rename`.

```bash
recipe-create 'Wrenfield apple cake' --serves 8 --categories 'Baking, Dessert' \
  --ingredients $'4 apples\n2 dl sugar\n100 g butter' --steps $'Slice the apples.\nBake for 40 minutes.'
recipe-list --category Baking
recipe-show Wrenfield_Apple_Cake
```

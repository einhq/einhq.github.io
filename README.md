# einhq.github.io

EiN's presentation page, in five chapters that are the top bar's links. It opens on the hero, whose
field wears the interface's mixed pattern as its home page does, and how to install comes right
under it. Core is EiN itself, naming no module: nodes and the core's node types, the tree, the
shell, the Web UI, pipelines and modules. Assistant is the chat and what it does on any
installation, ending where it has a real purpose, the Archive. Archive is the first module, with the
screenshots from the demo archive, its media types and pipelines, asking the assistant about the
family, and the media service. Screenshots is a gallery of almost every page, and the system
requirements and the source follow it, Getting started's like the install. Each chapter opens on a
band of hats in the colour of the interface's pages it is about.
It is the GitHub Pages site of the [einhq](https://github.com/einhq) organisation, served at
<https://einhq.eu> (`CNAME`).

It is static: what is in the repository is what is served. The documentation under `docs/`, at
<https://einhq.eu/docs/>, and the blog under `blog/`, at <https://einhq.eu/blog/>, are written in
Markdown and their HTML is made from it with `make docs` and committed beside it
([The documentation](#the-documentation), [The blog](#the-blog)).

```
index.html          the page
assets/site.css     its styles
assets/site.js      the hero's field, the tour's tabs, the screenshots' viewer, the copy button
assets/page.js      what every page has: the top bar, its links and a phone's menu of them, and the bands of hats
assets/hat-tiling.js  the einstein hat and a patch of its tiling, as EiN's Web UI lays them
assets/docs.css     the documentation's pages, over site.css
assets/docs.js      the documentation's search, its pages' drawer on a phone, the code blocks' copy buttons
assets/blog.css     the blog's pages, over site.css and docs.css, light unless the reader turns them dark
assets/blog.js      the blog's pages: docs.js, the hats behind a page's header, and the bar's light and dark button
docs/               the documentation: Markdown, and the HTML and search.json made from it
docs/diagrams/      the documentation's diagrams, SVG
docs/SUMMARY.md     the documentation's pages, in the order of its sidebar
blog/<slug>/        a post: its Markdown in index.md, its pictures and clips, and the HTML made from it
assets/shots/       screenshots of the demo instance, 1x and 2x WebP, and thumbs/ for the gallery
assets/nodes/       the faces and the album and camera covers the hero's tiles show, and their names (manifest.json)
assets/fonts/       Familjen Grotesk, Fragment Mono, Mochiy Pop One (the wordmark's and the headings') and Source Serif 4 (running text), served from here
assets/og.jpg       the link preview: the page's own hero at 1200 × 630, screenshotted from `make serve`
assets/icon-180.png the home-screen icon, the mark rendered from assets/favicon.svg
install.sh          what the page's install command fetches: it checks the machine, then fetches ein/deploy into ~/ein and runs its setup.sh
ATTRIBUTION.md      who took each real photo in the demo, and under which licence: the demo archive's own, copied
tools/capture.ts    takes the screenshots and the node pictures from a running demo instance
tools/markdown.ts   the Markdown the documentation and the blog are written in, to HTML, and the top bar of their pages
tools/docs.ts       makes the documentation's HTML pages and search index from its Markdown, and checks its links
tools/blog.ts       makes the blog's posts, its page and its feed (blog/feed.xml) from the posts' Markdown, and checks them
tools/cards.ts      draws each post's link card from tools/card.html, in a browser (tools/card.ts: what both share)
tools/reference.ts  writes the reference pages (commands, settings, environment, node types) from a running EiN
```

`make help` lists the targets.

## Previewing

`make serve` serves the site on <http://localhost:4507>.

## The documentation

Each page is a Markdown file under `docs/`, listed in `docs/SUMMARY.md`, whose `##` headings are the
sidebar's sections. `make docs` writes an HTML file beside each, in the page's frame, and
`docs/search.json`, which the search box reads; commit both with the Markdown. It fails on a link to
a page, file or heading that is not there, and on a page `SUMMARY.md` leaves out. `make check` fails
when the HTML is not what the Markdown makes.

A page that moves keeps its former address: `MOVED` in `tools/docs.ts` maps its old `.md` file to
the new one, and `make docs` writes the old `.html` as a page that sends the browser on.

The Markdown reads the same on a forge: link a page by its `.md` file (`[Modules](../admin/modules.md#updating)`),
put a diagram in `docs/diagrams/` as an SVG (`![What a node is made of](../diagrams/node.svg "Caption")`),
which the HTML draws inline so it takes the page's fonts, and write a callout as GitHub does (`> [!NOTE]`, `TIP`,
`IMPORTANT`, `WARNING`, `CAUTION`). Screenshots are the site's own, `../assets/shots/<id>.webp`, with
their 2x file used where there is one. Examples use invented people and places, never real ones.

A diagram is drawn for the dark page: the ground `#1a1e27` with a `#12151c` frame, text in
`Familjen Grotesk` (`#eceff4`, `#a2abbb` for the quieter), lines in `rgb(255 255 255 / .16)`, and
colour only for node types and pages, as `site.css` names them (person `#da77f2`, album `#339af0`,
place `#38d9a9`, track `#22b8cf`, camera `#51cf66`, device `#ffa94d`, label `#f06595`, media
`#748ffc`, system `#a9e34b`, documentation `#b197fc`).

EiN shows the same Markdown on its own **Documentation** page, offline: its image bundles `docs/**/*.md`,
`docs/diagrams/`, the screenshots the pages name and the diagrams' fonts from this repository's `main`,
and renders them itself, its sidebar from `SUMMARY.md`. So the Markdown stays what both read:
GitHub's flavour, relative links, the callouts above, and no HTML but `<kbd>`. A section in a part after
the first (Core) is a module's, in a folder named after it. EiN draws the generated pages from the
installation instead (the reference pages, and a module's `commands.md`), and a link to one opens
its live page there. A change here reaches an installation with its next image.

The pages under `docs/reference/` that list commands, settings, environment variables and node types,
and each module's `commands.md`, are written by `make reference` from a running EiN that has every
module, over its SSH:

```bash
make reference SSH='ssh -p 2222 admin@ein.local'
```

It keeps what describes EiN (a setting's default, never its value there), and formats the pages as the
pre-commit hook checks them, so a changed command changes only its own lines. Run it when a command,
a setting, a variable or a node type changes, and commit what it writes; never edit those pages by hand.
When the EiN it asks lacks a published module (`MODULES` in `tools/reference.ts`), it names the module and
writes nothing.

## The blog

The blog, at <https://einhq.eu/blog/>, holds guides to setting up and using EiN, with screenshots and
clips, and notes on how it is made. Every post is signed **The EiN team**, never by a person.

A post is a folder `blog/<slug>/`, its slug lowercase words joined by `-`, which is its address
(`einhq.eu/blog/<slug>/`). Its Markdown is in `index.md`, written as the documentation's is
(links to the `.md` files, callouts, `<kbd>`), and opens on front matter:

```markdown
---
date: 2026-12-01
summary: 'What a link to it says, in 200 characters or fewer.'
cover: cover.webp
---

# The post's title

The first paragraph.
```

`summary`, optional, is what a link to the post says in a chat or a feed, and its card on the blog's
page; quote it when it holds a colon. Without it, the opening sentences of the first paragraph stand
in. `cover`, optional, is the picture of its card on the blog's page.

A link to a post shows its **link card**, `card.jpg` beside its Markdown: 1200 × 630, its title over the
site's hats, drawn from `tools/card.html` by `make docs` in Playwright's chromium
(`npx playwright install chromium`) whenever it is missing or the title, the date or the template has
changed. The page names it for Open Graph, which Facebook, WhatsApp, LinkedIn, Slack, Signal and the
rest read, and for X's large card, with its size, its date and the summary. `make check` fails on a
card drawn for another title or date. Once a post is live, Facebook's Sharing Debugger and LinkedIn's
Post Inspector show what they read, and fetch it again after a change. Pictures, animations (an
animated WebP or GIF) and clips go in the post's folder beside `index.md`, and the Markdown shows them
as images: `![What it shows](upload.webp "Caption")`. A picture with a `@2x` file beside it is shown
sharp on a dense screen, as a screenshot is. An `.mp4` or `.webm` plays in place with its controls,
and one named `*.loop.mp4` plays by itself, silent and over and over, as an animation does, at a
fraction of a GIF's size. The site's own screenshots can be shown too, as `../../assets/shots/<id>.webp`.
Pictures follow the documentation's rule: the demo archive's invented family, never real people.

A post can draw and animate figures of its own, as an interactive diagram: its Markdown holds their
HTML (`<figure class="demo" id="tree"></figure>`), and a `post.js` beside `index.md` is loaded by its
page as a module, with what it imports from beside it (`import … from './x.js'`), and a `post.css`
as styles. A figure takes its colours from the page's variables
(`--text`, `--muted`, `--line`, `--accent`, the node types' `--album` and the rest), so it reads on
the blog's light page and its dark one, and it shows something useful before its script runs or
where it does not. On a forge the Markdown shows such a figure as nothing; the preview of drafts
shows it as einhq.eu will.

The blog's pages are light, with a button in the bar that turns them dark, as the rest of the site
is; the reader's choice is kept for every post.

`make docs` writes each post's `index.html`, the blog's page `blog/index.html`, listing the posts
newest first, and `blog/feed.xml`; commit them with the Markdown. It fails on a broken link or a
missing picture, and on a file in a post's folder that the post never shows, so nothing leaves
with a post but what it shows. The top bar links the blog once there is a post: `make docs` puts the
link in the documentation's pages, and `index.html`'s own (`<a class="ch-blog" href="blog/">Blog</a>`)
is checked to be there then, and only then.

### Nothing is published before it is approved

A post is drafted on a branch, never on `main`: `blog/<slug>`, with a pull request into `main` on
Forgejo. The person who approves posts reads it there, or as einhq.eu will show it in the preview of
drafts, asks for changes in the pull request, and approves it by merging it. A change under `blog/`
that reaches `main` any other way holds the site's next publish to GitHub until a person approves
it; the way of working (`wow`) has the preview and that check.

The screenshots come from an EiN instance holding the demo archive: an invented family, so nothing
on the page is a real person's. With Playwright's chromium installed (`npx playwright install chromium`):

```bash
EIN_ADMIN_PASSWORD=… make capture URL=http://demo.example:8080   # every shot and the node pictures, into build/
make capture URL=… ONLY=lightbox,family                           # some of them
make images                                                       # build/ into assets/, as WebP, and the thumbnails
```

The demo archive alone is not all the shots show: they also need the assistant, todo, recipes and
dashboard modules, a shared todo list Shopping and a dashboard Kitchen with its cards. The public demo
(demo.einhq.eu) has none of these, so take those shots from an instance of your own, such as a copy
of the demo with them added.

The instance must be fully processed for every shot to show what the page says. `search` and
`postcard` need its media service answering, `chat` needs the assistant's language model, and
`dashboard` says Healthy only once nothing waits. Look at each shot before committing it.
`make capture NODES=1` takes the node pictures alone (`ONLY` takes none): the faces and covers
`HERO` in `tools/capture.ts` names. When the demo's content changes, copy its `ATTRIBUTION.md` here
again.

## Publishing on GitHub

Create `einhq/einhq.github.io` on GitHub, push `main` to it, and in the
repository's Settings → Pages choose "Deploy from a branch", `main`, `/ (root)`. `.nojekyll` makes
GitHub serve the files as they are. A push mirror from Forgejo keeps it in step afterwards.

The custom domain, einhq.eu, is set in the same settings, which commit it as `CNAME`. Keep that file:
the mirror's push makes GitHub's `main` this repository's, and a `main` without it unsets the domain.

## Formatting

`make fmt` formats everything deno fmt knows, as the shared pre-commit hook checks; `make check`
also type-checks the capture tool.

## Licences

- The page, its scripts and styles: MIT (`LICENSE`).
- The hat tiling comes from ein/core, whose author gives it to this site under MIT; core builds it as isohedral/hatviz (BSD-3-Clause) does.
- Familjen Grotesk, Fragment Mono, Mochiy Pop One (the wordmark, as EiN's Web UI draws it, and the headings) and Source Serif 4 (running text): SIL Open Font License 1.1 (`assets/fonts/OFL-*.txt`).
- The screenshots and node pictures show the demo archive. Its story and generated media are CC0;
  the real photos in it keep their own licences, credited one by one in `ATTRIBUTION.md`. Map data
  © OpenStreetMap contributors.

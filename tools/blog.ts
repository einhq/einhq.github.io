#!/usr/bin/env -S deno run --allow-read=. --allow-write=blog
/**
 * Builds the blog served at einhq.eu/blog: each post, a folder blog/<slug>/ with its Markdown in
 * index.md and its pictures and clips beside it, to an index.html beside that; the blog's own page,
 * blog/index.html, listing them newest first; and blog/feed.xml, an Atom feed of them.
 *
 *   deno task blog            write the pages
 *   deno task blog --check    write nothing; fail when a page is stale
 *
 * A post opens on front matter, then its `# title`:
 *
 *   ---
 *   date: 2026-12-01
 *   summary: …              optional: what a link to it says in a chat or a feed, and its card on the
 *                           blog's page, in 200 characters or fewer; else its first paragraph's opening
 *   cover: cover.webp       optional: the picture its card on the blog's page shows, in its folder or
 *                           the site's own (../../assets/shots/home@2x.webp)
 *   ---
 *
 * A link to a post shows its link card, card.jpg beside it, which `deno task cards` draws (tools/card.ts).
 *
 * A post.js beside it is loaded as a module by its page, with what it imports from beside it, and a
 * post.css as styles, for figures the post draws and animates itself: the Markdown holds their HTML,
 * such as <figure class="demo" id="…">.
 *
 * Either way it fails on a broken link or a missing image, on a link card that is missing or was drawn
 * for another title or date, on a file in a post's folder the post never
 * names (a post publishes only what it shows), and on a presentation page that does not link the blog
 * while there are posts, or does while there are none. With no post it writes nothing, and removes
 * what it wrote before.
 */
import { parseArgs } from '@std/cli/parse-args';
import { join, normalize } from '@std/path';
import { CARD, cardStamp, cardText, jpegComment } from './card.ts';
import { bar, escape, exists, headLinks, postSlugs, render, type Rendered, SITE } from './markdown.ts';

const BLOG = 'blog';
const SOURCE = 'https://github.com/einhq/einhq.github.io/blob/main';
/** Who every post is by. */
const AUTHOR = 'The EiN team';
/** What the blog says it is, on its page and in its feed. */
const ABOUT = 'Guides to setting up and using EiN, and notes on how it is made, from the people making it.';
/** Words a minute, for a post's reading time. */
const PACE = 220;
/** The longest summary, in characters: what a link's preview shows of it before cutting it off. */
const SUMMARY_MAX = 200;
/** The picture a link to the blog's own page shows: the presentation page's. */
const SITE_CARD = { url: `${SITE}/assets/og.jpg`, width: 1200, height: 630, alt: 'The EiN blog: guides to setting up and using EiN, and notes on how it is made' };

type Post = Rendered & { slug: string; date: string; summary: string; cover?: string; minutes: number; file: string; script: boolean; style: boolean };
type Image = { url: string; width: number; height: number; alt: string };

const flags = parseArgs(Deno.args, { boolean: ['check'] });
const problems: string[] = [];

/** The front matter's `key: value` lines and the Markdown after it. */
function frontMatter(file: string, text: string): { meta: Record<string, string>; body: string } {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) {
    problems.push(`${file}: no front matter (---, date: YYYY-MM-DD, ---) at its top`);
    return { meta: {}, body: text };
  }
  const meta: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const field = line.match(/^([a-z]+):\s*(.*?)\s*$/);
    if (field) meta[field[1]] = field[2].replace(/^(['"])(.*)\1$/, '$2');
    else if (line.trim()) problems.push(`${file}: front matter line "${line}" is no key: value`);
  }
  for (const key of Object.keys(meta)) if (!['date', 'summary', 'cover'].includes(key)) problems.push(`${file}: unknown front matter ${key}`);
  return { meta, body: text.slice(match[0].length) };
}

const long = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function read(slug: string, used: Set<string>): Post {
  const file = join(BLOG, slug, 'index.md');
  const { meta, body } = frontMatter(file, Deno.readTextFileSync(file));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? '') || isNaN(Date.parse(meta.date))) problems.push(`${file}: date must be YYYY-MM-DD`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) problems.push(`${file}: the folder's name, ${slug}, is not lowercase words joined by -`);
  if (meta.cover) {
    const cover = join(BLOG, slug, meta.cover);
    if (!exists(cover)) problems.push(`${file}: no cover ${meta.cover}`);
    used.add(cover);
  }
  const rendered = render(file, body, `blog-${slug}`, problems, used);
  // A post's own script and styles, for the figures it draws and animates itself.
  const [script, style] = ['post.js', 'post.css'].map((name) => exists(join(BLOG, slug, name)));
  if (script) {
    used.add(join(BLOG, slug, 'post.js'));
    // What it imports from beside it leaves with it, as a picture the Markdown shows does.
    const source = Deno.readTextFileSync(join(BLOG, slug, 'post.js'));
    for (const [, path] of source.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)['"](\.\/[^'"]+)['"]/g)) {
      const target = normalize(join(BLOG, slug, path));
      if (exists(target)) used.add(target);
      else problems.push(`${join(BLOG, slug, 'post.js')}: imports ${path}, which is not there`);
    }
  }
  if (style) used.add(join(BLOG, slug, 'post.css'));
  if (!rendered.description) problems.push(`${file}: no first paragraph`);
  if (meta.summary && meta.summary.length > SUMMARY_MAX) problems.push(`${file}: the summary is ${meta.summary.length} characters, more than ${SUMMARY_MAX}`);
  const card = join(BLOG, slug, CARD.file);
  used.add(card);
  const words = rendered.html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const summary = meta.summary ?? opening(rendered.description);
  return { ...rendered, slug, file, script, style, summary, date: meta.date ?? '1970-01-01', cover: meta.cover, minutes: Math.max(1, Math.round(words / PACE)) };
}

/** The opening of a paragraph, whole sentences up to SUMMARY_MAX characters: what a post says of itself without a summary. */
function opening(text: string): string {
  let out = '';
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if ((out ? out.length + 1 : 0) + sentence.length > SUMMARY_MAX) break;
    out = out ? `${out} ${sentence}` : sentence;
  }
  if (out) return out;
  const cut = text.slice(0, SUMMARY_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

/** Whether a post's link card is there and was drawn for its title and date as they are. */
async function cardIsCurrent(post: Post): Promise<boolean> {
  const { title, date } = cardText(Deno.readTextFileSync(post.file));
  const bytes = await Deno.readFile(join(BLOG, post.slug, CARD.file)).catch(() => undefined);
  return !!bytes && jpegComment(bytes) === await cardStamp(title, date);
}

// --- the pages ---

/**
 * The head every page of the blog has, from `root`, the site's root, with `own` a post's own script
 * and styles after the site's. Its first script sets the light or dark page the reader chose (blog.js)
 * before anything is drawn. A link to the page shows `heading`, `description` and `image` in a chat
 * or a feed (Open Graph, and X's card), and a post's `published` date.
 */
function head(
  root: string,
  page: { title: string; heading: string; description: string; url: string; image: Image; type: string; published?: string },
  own = '',
): string {
  const { title, heading, description, url, image, type, published } = page;
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <script>try { document.documentElement.dataset.theme = localStorage.getItem('ein-blog-theme') || 'light'; } catch { document.documentElement.dataset.theme = 'light'; }</script>
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}">
    <meta name="color-scheme" content="light dark">
    <link rel="canonical" href="${url}">
    <link rel="alternate" type="application/atom+xml" title="The EiN blog" href="${SITE}/blog/feed.xml">
    <meta property="og:title" content="${escape(heading)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:image" content="${image.url}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="${image.width}">
    <meta property="og:image:height" content="${image.height}">
    <meta property="og:image:alt" content="${escape(image.alt)}">
    <meta property="og:type" content="${type}">
    <meta property="og:site_name" content="EiN">
    <meta property="og:url" content="${url}">${published ? `\n    <meta property="article:published_time" content="${published}">` : ''}
    <meta name="twitter:card" content="summary_large_image">
    ${headLinks(root, ['docs.css', 'blog.css'], 'blog.js')}${own}
  </head>
  <body class="blog">
    <a class="skip" href="#main">Skip to the content</a>

    ${bar(root, 'blog', true)}
`;
}

const byline = (post: Post) => `<p class="byline"><span>${AUTHOR}</span><time datetime="${post.date}">${long(post.date)}</time><span>${post.minutes} min read</span></p>`;

function postPage(post: Post, newer: Post | undefined, older: Post | undefined): string {
  const url = `${SITE}/blog/${post.slug}/`;
  const image = { url: `${url}${CARD.file}`, width: CARD.width, height: CARD.height, alt: `${post.title}, on the EiN blog` };
  const link = (p: Post | undefined, rel: string, label: string) =>
    p ? `<a class="${rel}" href="../${p.slug}/" rel="${rel}"><span>${label}</span>${escape(p.title)}</a>` : '<span></span>';
  const own = (post.style ? '\n    <link rel="stylesheet" href="post.css">' : '') + (post.script ? '\n    <script type="module" src="post.js"></script>' : '');
  const page = { title: `${post.title} – the EiN blog`, heading: post.title, description: post.summary, url, image, type: 'article', published: post.date };
  return head('../../', page, own) + `
    <main id="main" class="blog-main">
      <header class="blog-head">
        <div class="blog-band" data-head-hats aria-hidden="true"></div>
        <p class="crumb"><a href="../">Blog</a></p>
        <h1>${escape(post.title)}</h1>
        ${byline(post)}
      </header>
      <article class="prose">
${post.html}
      </article>
      <footer class="docs-foot">
        <nav class="pager" aria-label="Newer and older post">${link(older, 'prev', 'Older')}${link(newer, 'next', 'Newer')}</nav>
        <p class="page-source"><a href="../">Every post</a> · <a href="${SOURCE}/${post.file}">This post's source</a> · <a href="../feed.xml">Feed</a></p>
      </footer>
    </main>
  </body>
</html>
`;
}

function card(post: Post): string {
  const cover = post.cover
    ? `<img src="${escape(`${post.slug}/${post.cover}`)}" alt="" loading="lazy" decoding="async">`
    : '<span class="card-hats" data-band="mixed" aria-hidden="true"></span>';
  return `<li class="card">
          <a href="${post.slug}/">
            <span class="card-cover">${cover}</span>
            <span class="card-text">
              <time datetime="${post.date}">${long(post.date)}</time>
              <strong>${escape(post.title)}</strong>
              <span class="card-summary">${escape(post.summary)}</span>
            </span>
          </a>
        </li>`;
}

function blogPage(posts: Post[]): string {
  return head('../', { title: 'The EiN blog', heading: 'The EiN blog', description: ABOUT, url: `${SITE}/blog/`, image: SITE_CARD, type: 'website' }) + `
    <main id="main" class="blog-main blog-list">
      <header class="blog-head">
        <div class="blog-band" data-head-hats aria-hidden="true"></div>
        <h1>Blog</h1>
        <p class="lede">${escape(ABOUT)}</p>
      </header>
      <ul class="cards">
        ${posts.map(card).join('\n        ')}
      </ul>
      <footer class="docs-foot">
        <p class="page-source"><a href="feed.xml">Feed</a> · <a href="../docs/">Documentation</a> · <a href="../">einhq.eu</a></p>
      </footer>
    </main>
  </body>
</html>
`;
}

function feed(posts: Post[]): string {
  const xml = (text: string) => escape(text).replace(/'/g, '&apos;');
  const entries = posts.map((post) =>
    `  <entry>
    <title>${xml(post.title)}</title>
    <link href="${SITE}/blog/${post.slug}/"/>
    <id>${SITE}/blog/${post.slug}/</id>
    <published>${post.date}T00:00:00Z</published>
    <updated>${post.date}T00:00:00Z</updated>
    <summary>${xml(post.summary)}</summary>
  </entry>
`
  ).join('');
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>The EiN blog</title>
  <subtitle>${xml(ABOUT)}</subtitle>
  <link href="${SITE}/blog/"/>
  <link rel="self" href="${SITE}/blog/feed.xml"/>
  <id>${SITE}/blog/</id>
  <updated>${posts[0].date}T00:00:00Z</updated>
  <author><name>${AUTHOR}</name></author>
${entries}</feed>
`;
}

// --- the build ---

function walk(dir: string): string[] {
  const out: string[] = [];
  try {
    for (const entry of Deno.readDirSync(dir)) {
      const path = join(dir, entry.name);
      if (entry.isDirectory) out.push(...walk(path));
      else out.push(path);
    }
  } catch {
    // No blog/ yet.
  }
  return out.sort();
}

const slugs = postSlugs();
const used = new Set<string>();
const posts = slugs.map((slug) => read(slug, used)).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
for (const post of posts) {
  if (!(await cardIsCurrent(post))) problems.push(`${join(BLOG, post.slug, CARD.file)}: missing, or drawn for another title or date: run make docs`);
}

// A link to a page is to its Markdown: a documentation page or another post, which has its HTML.
const postFiles = new Map(posts.map((post) => [post.file, post]));
for (const post of posts) {
  for (const link of post.links) {
    if (link.target.endsWith('.md')) {
      const page = postFiles.get(link.target);
      if (!exists(link.target)) problems.push(`${link.from}: link to ${link.raw}, which is no page`);
      else if (!page && !exists(link.target.replace(/\.md$/, '.html'))) problems.push(`${link.from}: link to ${link.raw}, which has no HTML page`);
      else if (page && link.hash && !page.ids.has(link.hash)) problems.push(`${link.from}: link to ${link.raw}, which has no heading #${link.hash}`);
    } else if (link.target === link.from) {
      if (link.hash && !post.ids.has(link.hash)) problems.push(`${link.from}: link to #${link.hash}, which this post has no heading for`);
    } else if (!exists(link.target) && !exists(join(link.target, 'index.html'))) {
      problems.push(`${link.from}: link to ${link.raw}, which is no file`);
    } else {
      used.add(normalize(link.target));
    }
  }
}

const outputs = new Map<string, string>();
posts.forEach((post, i) => outputs.set(join(BLOG, post.slug, 'index.html'), postPage(post, posts[i - 1], posts[i + 1])));
if (posts.length) {
  outputs.set(join(BLOG, 'index.html'), blogPage(posts));
  outputs.set(join(BLOG, 'feed.xml'), feed(posts));
}

// What leaves with a post is what it shows: anything else in its folder, or in blog/, is a leftover.
// What this tool wrote before and writes no more (a post's page whose post is gone) is removed.
const written = (path: string) => /^blog\/([^/]+\/index\.html|index\.html|feed\.xml)$/.test(path);
const orphans: string[] = [];
for (const path of walk(BLOG)) {
  if (outputs.has(path) || used.has(path) || /^blog\/[^/]+\/index\.md$/.test(path)) continue;
  if (written(path)) orphans.push(path);
  else problems.push(`${path}: ${slugs.includes(path.split('/')[1]) ? 'the post never names it; remove it, or show it' : "in no post's folder"}`);
}

const linked = /href="blog\/"/.test(Deno.readTextFileSync('index.html'));
if (posts.length && !linked) problems.push('index.html: the top bar has no Blog link (<a class="ch-blog" href="blog/">Blog</a>), though there are posts');
if (!posts.length && linked) problems.push('index.html: the top bar links the blog, which has no post');

const stale: string[] = [];
for (const [path, content] of outputs) {
  let current: string | undefined;
  try {
    current = Deno.readTextFileSync(path);
  } catch {
    current = undefined;
  }
  if (current === content) continue;
  stale.push(path);
  if (!flags.check) Deno.writeTextFileSync(path, content);
}
if (flags.check) problems.push(...orphans.map((path) => `${path}: no post writes it`));
else for (const path of orphans) Deno.removeSync(path);

if (flags.check && stale.length) problems.push(...stale.map((path) => `${path}: stale, run make docs`));
for (const problem of problems) console.error(problem);
if (!flags.check) console.log(`${posts.length} posts, ${stale.length} written, ${orphans.length} removed`);
if (problems.length) Deno.exit(1);

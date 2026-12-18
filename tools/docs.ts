#!/usr/bin/env -S deno run --allow-read=. --allow-write=docs
/**
 * Builds the documentation served at einhq.eu/docs: each page docs/SUMMARY.md lists, from its Markdown
 * under docs/ to an HTML file beside it, and docs/search.json, the index the pages' search reads.
 *
 *   deno task docs            write the pages
 *   deno task docs --check    write nothing; fail when a page is stale
 *
 * Either way it fails on a broken link: a page, file or heading that is not there, or a link to the
 * site's root, which reads neither on a forge nor in EiN, which shows the same Markdown. It fails too on a
 * Markdown file SUMMARY.md leaves out, and in --check on an HTML file no page writes.
 *
 * The Markdown reads on a forge as it does here: links between pages name the .md files, which become
 * .html, a diagram is an SVG under docs/diagrams/, inlined into the HTML so it is drawn in the page's
 * own fonts, and a callout is GitHub's `> [!NOTE]`.
 */
import { parseArgs } from '@std/cli/parse-args';
import { dirname, join, normalize, relative } from '@std/path';
import { bar, escape, exists, type Heading, headLinks, type Link, postSlugs, render as renderMarkdown, SITE } from './markdown.ts';

const DOCS = 'docs';
const SOURCE = 'https://github.com/einhq/einhq.github.io/blob/main';

type Entry = { title: string; path: string; section: string; depth: number };
type Section = { title: string; part: string; pages: Entry[] };
type Page = Entry & {
  html: string;
  description: string;
  headings: Heading[];
  ids: Set<string>;
  links: Link[];
};

/**
 * Pages that have moved, from their former Markdown file to the one that has them now. Each former
 * address keeps a small HTML page that sends the browser on, with the heading it asked for.
 */
const MOVED: Record<string, string> = {
  'guide/sharing.md': 'guide/access.md',
};

const flags = parseArgs(Deno.args, { boolean: ['check'] });
const problems: string[] = [];

// --- the contents ---

/**
 * docs/SUMMARY.md, in mdBook's form: a link before any heading is a page outside the sections (the
 * welcome page), each `#` heading a part that groups the sections after it (Core, then the
 * modules), each `##` heading a section of the sidebar, and each list item under it a page,
 * indented two spaces for a page under the one above.
 */
function contents(text: string): { sections: Section[]; pages: Entry[] } {
  const sections: Section[] = [{ title: '', part: '', pages: [] }];
  let part = '';
  for (const line of text.split('\n')) {
    const heading = line.match(/^(#{1,2})\s+(.+)$/);
    if (heading?.[1] === '#') {
      // The file's own title, "# Contents", comes before any section and names no part.
      if (sections.length > 1 || sections[0].pages.length) part = heading[2].trim();
      continue;
    }
    if (heading) {
      sections.push({ title: heading[2].trim(), part, pages: [] });
      continue;
    }
    const item = line.match(/^(\s*)(?:[-*]\s+)?\[([^\]]+)\]\(([^)]+\.md)\)\s*$/);
    if (!item) continue;
    const current = sections.at(-1)!;
    current.pages.push({ title: item[2], path: normalize(item[3]), section: current.title, depth: Math.floor(item[1].length / 2) });
  }
  return { sections: sections.filter((s) => s.pages.length), pages: sections.flatMap((s) => s.pages) };
}

// --- rendering one page ---

function render(entry: Entry, markdown: string): Page {
  const rendered = renderMarkdown(join(DOCS, entry.path), markdown, entry.path.replace(/\W+/g, '-'), problems);
  return { ...entry, ...rendered, title: rendered.title || entry.title };
}

// --- the page around it ---

/** The site's root from a page at `path` under docs/, as a relative URL that works on a forge's preview as on the site. */
const rootOf = (path: string) => '../'.repeat(path.split('/').length);

function sidebar(sections: Section[], current: Page, root: string): string {
  const href = (p: Entry) => relative(dirname(join(DOCS, current.path)), join(DOCS, p.path)).replace(/\.md$/, '.html');
  const item = (p: Entry) => `<li${p.depth ? ' class="nested"' : ''}><a href="${href(p)}"${p.path === current.path ? ' aria-current="page"' : ''}>${escape(p.title)}</a></li>`;
  return sections.map((s, i) =>
    (s.part && s.part !== sections[i - 1]?.part ? `<p class="docs-part">${escape(s.part)}</p>` : '') +
    (s.title
      ? `<section${s.pages.some((p) => p.path === current.path) ? ' class="here"' : ''}><h2>${escape(s.title)}</h2><ul>${s.pages.map(item).join('')}</ul></section>`
      : `<ul class="top">${s.pages.map(item).join('')}</ul>`)
  ).join('\n') + `\n<p class="side-foot"><a href="${root}">einhq.eu</a> · <a href="https://github.com/einhq">GitHub</a></p>`;
}

function outline(page: Page): string {
  // A long reference page lists its letters or groups, not every entry under them.
  const all = page.headings.filter((h) => h.depth <= 3);
  const items = all.length > 40 ? all.filter((h) => h.depth === 2) : all;
  if (items.length < 2) return '';
  return `<aside class="docs-toc" aria-labelledby="toc-title"><p id="toc-title">On this page</p><ul>` +
    items.map((h) => `<li${h.depth === 3 ? ' class="nested"' : ''}><a href="#${h.id}">${escape(h.text)}</a></li>`).join('') +
    `</ul></aside>`;
}

function neighbours(order: Page[], page: Page): string {
  const at = order.indexOf(page);
  const href = (p: Page) => relative(dirname(join(DOCS, page.path)), join(DOCS, p.path)).replace(/\.md$/, '.html');
  const link = (p: Page | undefined, rel: string, label: string) =>
    p ? `<a class="${rel}" href="${href(p)}" rel="${rel}"><span>${label}</span>${escape(p.title)}</a>` : '<span></span>';
  return `<nav class="pager" aria-label="Previous and next page">${link(order[at - 1], 'prev', 'Previous')}${link(order[at + 1], 'next', 'Next')}</nav>`;
}

function document(page: Page, order: Page[], sections: Section[]): string {
  const root = rootOf(page.path);
  const url = `${SITE}/docs/${page.path.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')}`;
  const title = page.path === 'index.md' ? 'EiN documentation' : `${page.title} – EiN documentation`;
  const description = escape(page.description || 'How to install, run and use EiN.');
  const crumb = page.section ? `<p class="crumb">${escape(page.section)}</p>` : '';
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)}</title>
    <meta name="description" content="${description}">
    <meta name="theme-color" content="#12151c">
    <meta name="color-scheme" content="dark">
    <link rel="canonical" href="${url}">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${SITE}/assets/og.jpg">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="EiN">
    <meta property="og:url" content="${url}">
    ${headLinks(root, ['docs.css'], 'docs.js')}
  </head>
  <body class="docs" data-search="${root}docs/search.json">
    <a class="skip" href="#main">Skip to the content</a>

    ${bar(root, 'docs', blog)}

    <div class="docs-layout">
      <div class="docs-band" data-band="mixed" data-jagged aria-hidden="true"></div>
      <aside class="docs-side" id="docs-side" aria-label="Documentation">
        <form class="docs-search" role="search" action="https://duckduckgo.com/" method="get">
          <label class="visually-hidden" for="docs-q">Search the documentation</label>
          <input id="docs-q" name="q" type="search" placeholder="Search the docs" autocomplete="off" spellcheck="false">
          <input type="hidden" name="sites" value="einhq.eu">
          <kbd aria-hidden="true">/</kbd>
          <div class="docs-results" role="listbox" aria-label="Results" hidden></div>
        </form>
        <nav class="docs-nav" aria-label="Pages">
${sidebar(sections, page, root)}
        </nav>
      </aside>

      <main id="main" class="docs-main">
        <button class="docs-menu" type="button" aria-controls="docs-side" aria-expanded="false" hidden>Contents<span class="docs-menu-page">${
    escape(page.title)
  }</span></button>
        <header class="docs-head">
          ${crumb}
          <h1>${escape(page.title)}</h1>
        </header>
        <article class="prose">
${page.html}
        </article>
        <footer class="docs-foot">
          ${neighbours(order, page)}
          <p class="page-source"><a href="${SOURCE}/docs/${page.path}">This page's source</a> · <a href="${root}">einhq.eu</a></p>
        </footer>
      </main>
      ${outline(page)}
    </div>
  </body>
</html>
`;
}

// --- the search index ---

/**
 * The page cut at its h2 and h3 headings, each part as plain text: what a search matches and where a
 * result leads. Diagrams are left out, their captions kept.
 */
function searchEntry(page: Page) {
  const url = `docs/${page.path.replace(/\.md$/, '.html')}`;
  const text = (html: string) =>
    html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const parts = page.html.split(/(?=<h[23] id=")/);
  return {
    u: url,
    t: page.title,
    s: page.section,
    p: parts.map((part) => {
      const heading = part.match(/^<h[23] id="([^"]+)">([\s\S]*?)<\/h[23]>/);
      return heading ? { a: heading[1], h: text(heading[2]), x: text(part.slice(heading[0].length)) } : { a: '', h: '', x: text(part) };
    }).filter((p) => p.h || p.x),
  };
}

// --- the build ---

function walk(dir: string, ext: string): string[] {
  const out: string[] = [];
  for (const entry of Deno.readDirSync(dir)) {
    const path = join(dir, entry.name);
    if (entry.isDirectory) out.push(...walk(path, ext));
    else if (entry.name.endsWith(ext)) out.push(path);
  }
  return out.sort();
}

const { sections, pages: entries } = contents(Deno.readTextFileSync(join(DOCS, 'SUMMARY.md')));
const seen = new Set<string>();
for (const entry of entries) {
  if (seen.has(entry.path)) problems.push(`${DOCS}/SUMMARY.md: ${entry.path} is listed twice`);
  seen.add(entry.path);
}
for (const file of walk(DOCS, '.md')) {
  const path = relative(DOCS, file);
  if (path !== 'SUMMARY.md' && path !== 'README.md' && !seen.has(path)) problems.push(`${file}: not in SUMMARY.md`);
}

const pages = entries.filter((e) => {
  if (exists(join(DOCS, e.path))) return true;
  problems.push(`${DOCS}/SUMMARY.md: no page ${e.path}`);
  return false;
}).map((e) => render(e, Deno.readTextFileSync(join(DOCS, e.path))));

const byFile = new Map(pages.map((p) => [join(DOCS, p.path), p]));
for (const page of pages) {
  for (const link of page.links) {
    if (link.target.endsWith('.md')) {
      const target = byFile.get(link.target);
      if (!target) problems.push(`${link.from}: link to ${link.raw}, which is no page`);
      else if (link.hash && !target.ids.has(link.hash)) problems.push(`${link.from}: link to ${link.raw}, which has no heading #${link.hash}`);
    } else if (link.target === link.from) {
      if (link.hash && !page.ids.has(link.hash)) problems.push(`${link.from}: link to #${link.hash}, which this page has no heading for`);
    } else if (!exists(link.target) && !exists(join(link.target, 'index.html'))) {
      problems.push(`${link.from}: link to ${link.raw}, which is no file`);
    }
  }
}

// The top bar links the blog once it has a post.
const blog = postSlugs().length > 0;
const outputs = new Map<string, string>();
for (const page of pages) outputs.set(join(DOCS, page.path.replace(/\.md$/, '.html')), document(page, pages, sections));
for (const [from, to] of Object.entries(MOVED)) {
  if (!byFile.has(join(DOCS, to))) problems.push(`${from} has moved to ${to}, which is no page`);
  const target = relative(dirname(from), to).replace(/\.md$/, '.html');
  outputs.set(
    join(DOCS, from.replace(/\.md$/, '.html')),
    `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Moved</title>\n<meta name="robots" content="noindex">\n` +
      `<link rel="canonical" href="${escape(target)}">\n<meta http-equiv="refresh" content="0; url=${escape(target)}">\n` +
      `<script>location.replace(${JSON.stringify(target)} + location.hash);</script>\n</head>\n` +
      `<body><p>This page has moved to <a href="${escape(target)}">${escape(target)}</a>.</p></body>\n</html>\n`,
  );
}
outputs.set(join(DOCS, 'search.json'), JSON.stringify(pages.map(searchEntry)) + '\n');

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
  if (!flags.check) {
    Deno.mkdirSync(dirname(path), { recursive: true });
    Deno.writeTextFileSync(path, content);
  }
}
const orphans = walk(DOCS, '.html').filter((path) => !outputs.has(path));
for (const path of orphans) {
  if (flags.check) problems.push(`${path}: no page writes it`);
  else Deno.removeSync(path);
}

if (flags.check && stale.length) problems.push(...stale.map((path) => `${path}: stale, run make docs`));
for (const problem of problems) console.error(problem);
if (!flags.check) console.log(`${pages.length} pages, ${stale.length} written, ${orphans.length} removed`);
if (problems.length) Deno.exit(1);

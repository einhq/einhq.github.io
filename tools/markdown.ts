/**
 * The site's Markdown, to HTML: what the documentation's pages (tools/docs.ts) and the blog's posts
 * (tools/blog.ts) are written in, rendered the same way, and the top bar every page of the site has.
 *
 * Links between pages name the .md files, which become .html; an SVG image is drawn into the page, so
 * it takes the page's fonts; a video plays in place; a callout is GitHub's `> [!NOTE]`. What a page
 * names that is not there (an image, a link to the site's root) is added to the build's `problems`.
 */
import { dirname, join, normalize } from '@std/path';
import { Marked, Renderer, type Token, type Tokens } from 'marked';
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import ini from 'highlight.js/lib/languages/ini';
import json from 'highlight.js/lib/languages/json';
import shell from 'highlight.js/lib/languages/shell';
import typescript from 'highlight.js/lib/languages/typescript';
import yaml from 'highlight.js/lib/languages/yaml';

export const SITE = 'https://einhq.eu';

hljs.registerLanguage('bash', bash);
hljs.registerLanguage('shell', shell);
hljs.registerLanguage('json', json);
hljs.registerLanguage('yaml', yaml);
hljs.registerLanguage('ini', ini);
hljs.registerLanguage('typescript', typescript);
/** A code block's language as written after the fence, to the grammar that colours it; others are left plain. */
const LANGUAGES: Record<string, string> = {
  bash: 'bash',
  sh: 'bash',
  console: 'shell',
  json: 'json',
  jsonc: 'json',
  yaml: 'yaml',
  yml: 'yaml',
  ini: 'ini',
  env: 'ini',
  dotenv: 'ini',
  ts: 'typescript',
  typescript: 'typescript',
};

const ALERTS: Record<string, string> = { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' };

/** A video plays in place: an image whose file is one of these. */
const VIDEO = /\.(mp4|webm)$/i;

export type Heading = { id: string; text: string; depth: number };
export type Link = { from: string; target: string; hash: string; raw: string };
export type Rendered = {
  /** The page's `#` title, as plain text. */
  title: string;
  /** Everything under the title. */
  html: string;
  /** The first paragraph, as plain text: the page's description. */
  description: string;
  headings: Heading[];
  ids: Set<string>;
  /** Links to files of the site, for the build to check once it knows every page. */
  links: Link[];
};

export const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A heading's plain text, from its inline tokens: what its anchor is made of and what the outline shows. */
export function plain(tokens: Token[] | undefined): string {
  return (tokens ?? []).map((t) => {
    if ('tokens' in t && t.tokens) return plain(t.tokens);
    if (t.type === 'codespan' || t.type === 'text' || t.type === 'escape') return (t as Tokens.Text).text;
    return '';
  }).join('');
}

/** A heading's anchor as GitHub makes it, so a link to `page.md#heading` works on the forge and here. */
function slugger() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = text.toLowerCase().trim().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n ? `${base}-${n}` : base;
  };
}

/**
 * Width and height of a PNG, WebP, GIF or JPEG, from its header, so the page keeps the image's room
 * while it loads.
 */
export function imageSize(bytes: Uint8Array): { width: number; height: number } | undefined {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tag = (at: number, n: number) => String.fromCharCode(...bytes.subarray(at, at + n));
  if (tag(1, 3) === 'PNG') return { width: view.getUint32(16), height: view.getUint32(20) };
  if (tag(0, 3) === 'GIF') return { width: view.getUint16(6, true), height: view.getUint16(8, true) };
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    // A JPEG's size is in its first start-of-frame segment (SOF0 to SOF15, but DHT, JPG and DAC).
    for (let at = 2; at + 9 < bytes.length;) {
      if (bytes[at] !== 0xff) return undefined;
      const marker = bytes[at + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: view.getUint16(at + 7), height: view.getUint16(at + 5) };
      }
      at += 2 + view.getUint16(at + 2);
    }
    return undefined;
  }
  if (tag(0, 4) !== 'RIFF' || tag(8, 4) !== 'WEBP') return undefined;
  const chunk = tag(12, 4);
  if (chunk === 'VP8 ') return { width: view.getUint16(26, true) & 0x3fff, height: view.getUint16(28, true) & 0x3fff };
  if (chunk === 'VP8L') {
    const bits = view.getUint32(21, true);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') {
    const u24 = (at: number) => bytes[at] | (bytes[at + 1] << 8) | (bytes[at + 2] << 16);
    return { width: u24(24) + 1, height: u24(27) + 1 };
  }
  return undefined;
}

export const exists = (path: string) => {
  try {
    return Deno.statSync(path).isFile;
  } catch {
    return false;
  }
};

/**
 * An SVG drawn into the page: its ids (and what refers to them) prefixed with `prefix`, so two
 * diagrams on one page keep their own gradients and markers, and labelled with `alt` for a screen
 * reader. The diagram's own width and height give way to the page's CSS.
 */
function inlineSvg(source: string, prefix: string, alt: string): string {
  let svg = source.replace(/<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '').trim();
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of ids) {
    const quoted = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    svg = svg
      .replace(new RegExp(`(\\sid=")${quoted}"`, 'g'), `$1${prefix}-${id}"`)
      .replace(new RegExp(`url\\(#${quoted}\\)`, 'g'), `url(#${prefix}-${id})`)
      .replace(new RegExp(`((?:xlink:)?href=")#${quoted}"`, 'g'), `$1#${prefix}-${id}"`);
  }
  return svg.replace(/<svg\b([^>]*)>/, (_, attributes: string) => {
    const kept = attributes.replace(/\s(width|height|role|aria-label)="[^"]*"/g, '');
    return `<svg${kept} role="img" aria-label="${escape(alt)}">`;
  });
}

/**
 * The Markdown of the page in `file` (a path from the site's root), rendered. `prefix` keeps the ids
 * of its diagrams apart from another page's. Every image it names is added to `used`, when given.
 */
export function render(file: string, markdown: string, prefix: string, problems: string[], used?: Set<string>): Rendered {
  const dir = dirname(file);
  const slug = slugger();
  const headings: Heading[] = [];
  const ids = new Set<string>();
  const links: Link[] = [];
  let svgs = 0;

  const marked = new Marked({ gfm: true });
  const base = new Renderer();
  marked.use({
    renderer: {
      heading(this: Renderer, token: Tokens.Heading) {
        const text = plain(token.tokens);
        const id = slug(text);
        ids.add(id);
        const inner = this.parser.parseInline(token.tokens);
        if (token.depth === 1) return `<h1 id="${id}">${inner}</h1>\n`;
        if (token.depth <= 3) headings.push({ id, text, depth: token.depth });
        return `<h${token.depth} id="${id}">${inner}<a class="anchor" href="#${id}" aria-label="Link to this section"></a></h${token.depth}>\n`;
      },
      link(this: Renderer, token: Tokens.Link) {
        const inner = this.parser.parseInline(token.tokens);
        const title = token.title ? ` title="${escape(token.title)}"` : '';
        const href = token.href;
        if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return `<a href="${escape(href)}"${title}>${inner}</a>`;
        if (href.startsWith('/')) {
          problems.push(`${file}: link to the site's root, ${href}: link to the page's file instead`);
          return `<a href="${escape(href)}"${title}>${inner}</a>`;
        }
        const [path, hash = ''] = href.split('#');
        const target = path ? normalize(join(dir, decodeURIComponent(path))) : file;
        links.push({ from: file, target, hash, raw: href });
        const out = path.endsWith('.md') ? path.replace(/\.md$/, '.html') : path;
        return `<a href="${escape(out)}${hash ? `#${escape(hash)}` : ''}"${title}>${inner}</a>`;
      },
      image(token: Tokens.Image) {
        const path = normalize(join(dir, decodeURIComponent(token.href)));
        const caption = token.title ? `<figcaption>${marked.parseInline(token.title)}</figcaption>` : '';
        if (!exists(path)) {
          problems.push(`${file}: no image ${token.href}`);
          return '';
        }
        used?.add(path);
        if (path.endsWith('.svg')) {
          svgs += 1;
          return `<figure class="diagram">${inlineSvg(Deno.readTextFileSync(path), `${prefix}-${svgs}`, token.text)}${caption}</figure>`;
        }
        if (VIDEO.test(path)) {
          // A clip whose name ends in .loop plays by itself, silent and over and over, as an animation;
          // any other has its controls and waits to be played.
          const loop = /\.loop\.\w+$/i.test(path);
          const how = loop ? 'autoplay loop muted playsinline' : 'controls playsinline preload="metadata"';
          return `<figure class="clip"><video src="${escape(token.href)}" ${how} aria-label="${escape(token.text)}"></video>${caption}</figure>`;
        }
        const size = imageSize(Deno.readFileSync(path));
        const double = path.replace(/(\.\w+)$/, '@2x$1');
        if (exists(double)) used?.add(double);
        const srcset = exists(double) ? ` srcset="${escape(token.href)} 1x, ${escape(token.href.replace(/(\.\w+)$/, '@2x$1'))} 2x"` : '';
        const dims = size ? ` width="${size.width}" height="${size.height}"` : '';
        return `<figure class="shot"><a href="${escape(exists(double) ? token.href.replace(/(\.\w+)$/, '@2x$1') : token.href)}">` +
          `<img src="${escape(token.href)}"${srcset} alt="${escape(token.text)}"${dims} loading="lazy" decoding="async"></a>${caption}</figure>`;
      },
      paragraph(this: Renderer, token: Tokens.Paragraph) {
        // A paragraph that is only an image is a figure, which a <p> may not hold.
        const meaningful = token.tokens.filter((t) => !(t.type === 'text' && !t.raw.trim()));
        if (meaningful.length === 1 && meaningful[0].type === 'image') return this.parser.parseInline(token.tokens) + '\n';
        return `<p>${this.parser.parseInline(token.tokens)}</p>\n`;
      },
      blockquote(this: Renderer, token: Tokens.Blockquote) {
        const alert = token.text.match(/^\[!(\w+)\][^\S\n]*\n?/);
        if (!alert || !ALERTS[alert[1]]) return `<blockquote>\n${this.parser.parse(token.tokens)}</blockquote>\n`;
        const body = marked.lexer(token.text.slice(alert[0].length));
        return `<aside class="callout callout-${alert[1].toLowerCase()}"><p class="callout-title">${ALERTS[alert[1]]}</p>\n` +
          `${this.parser.parse(body)}</aside>\n`;
      },
      code(token: Tokens.Code) {
        const lang = (token.lang ?? '').trim().split(/\s/)[0].toLowerCase();
        const grammar = LANGUAGES[lang];
        const body = grammar ? hljs.highlight(token.text, { language: grammar }).value : escape(token.text);
        const label = lang && lang !== 'text' ? ` data-lang="${escape(lang)}"` : '';
        return `<div class="code"${label}><pre tabindex="0"><code>${body}</code></pre></div>\n`;
      },
      table(this: Renderer, token: Tokens.Table) {
        return `<div class="table-scroll" role="region" tabindex="0">${base.table.call(this, token)}</div>\n`;
      },
    },
  });

  const tokens = marked.lexer(markdown);
  const h1 = tokens.findIndex((t) => t.type === 'heading' && (t as Tokens.Heading).depth === 1);
  const titleToken = h1 >= 0 ? tokens.splice(h1, 1)[0] as Tokens.Heading : undefined;
  if (!titleToken) problems.push(`${file}: no # title`);
  const first = tokens.find((t) => t.type === 'paragraph') as Tokens.Paragraph | undefined;
  const description = first ? plain(first.tokens).replace(/\s+/g, ' ').trim() : '';
  return { title: titleToken ? plain(titleToken.tokens) : '', html: marked.parser(tokens), description, headings, ids, links };
}

/** GitHub's mark, as Primer's Octicons (MIT) draw it; the presentation page draws the same. */
const GITHUB =
  'M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z';

/** The blog's button for a light or a dark page (blog.js), shown once its script runs: a moon and a sun, Lucide's (ISC). */
const THEME = '<button class="bar-theme" type="button" aria-label="Dark page" hidden>' +
  '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>' +
  '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>' +
  '</button>';

/** The blog's posts, by the names of their folders: each blog/<slug>/ with an index.md. */
export function postSlugs(): string[] {
  try {
    return [...Deno.readDirSync('blog')].filter((entry) => entry.isDirectory && exists(join('blog', entry.name, 'index.md'))).map((entry) => entry.name).sort();
  } catch {
    return [];
  }
}

/**
 * The notice of work in progress and the top bar of a page that is not the presentation page, with
 * `root` the site's root from it and `here` the link of the part it is in marked. The bar links the
 * blog when it has a post (`blog`).
 */
export function bar(root: string, here: 'docs' | 'blog', blog: boolean): string {
  const current = (part: string) => part === here ? ' aria-current="true"' : '';
  return `<p class="notice">
      <strong>Work in progress</strong>
      <span class="notice-long">EiN runs, but nothing is released yet, and what these pages describe may change.</span>
      <span class="notice-short">Nothing is released yet.</span>
    </p>

    <header class="bar" data-strip>
      <div class="bar-hats" aria-hidden="true"></div>
      <a class="brand" href="${root}" aria-label="EiN, the presentation page">
        <img src="${root}assets/favicon.svg" alt="" width="26" height="26">
        <span>EiN</span>
      </a>
      <nav id="chapters" aria-label="Chapters">
        <a class="ch-core" href="${root}#top">Core</a>
        <a class="ch-assistant" href="${root}#assistant">Assistant</a>
        <a class="ch-archive" href="${root}#archive">Archive</a>
        <a class="ch-screenshots" href="${root}#screenshots">Screenshots</a>
        <a class="ch-start" href="${root}#start">Getting started</a>
        <a class="ch-docs" href="${root}docs/"${current('docs')}>Docs</a>
${blog ? `        <a class="ch-blog" href="${root}blog/"${current('blog')}>Blog</a>\n` : ''}      </nav>
${here === 'blog' ? `      ${THEME}\n` : ''}      <a class="bar-source" href="https://github.com/einhq">
        <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="${GITHUB}" />
        </svg>
        <span class="bar-source-label">GitHub</span>
      </a>
      <button class="bar-menu" type="button" aria-label="Chapters" aria-controls="chapters" aria-expanded="false" hidden><span></span></button>
    </header>`;
}

/** The head's links every page of the site has: its icons, its font, its styles after site.css, and its script. */
export function headLinks(root: string, styles: string[], script: string): string {
  return `<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="${root}assets/icon-180.png">
    <link rel="preload" href="${root}assets/fonts/familjen-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="${root}assets/site.css">
${styles.map((style) => `    <link rel="stylesheet" href="${root}assets/${style}">\n`).join('')}    <script type="module" src="${root}assets/${script}"></script>`;
}

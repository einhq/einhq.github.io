#!/usr/bin/env -S deno run -A
/**
 * Draws each blog post's link card, `blog/<slug>/card.jpg` (tools/card.ts), that is missing or no
 * longer matches its post's title and date or the template, tools/card.html. It serves the site from
 * here, opens the template in Playwright's chromium from ~/.cache/ms-playwright, saves the page as a
 * PNG and has ImageMagick's `convert` make the JPEG, with the stamp in its comment.
 *
 *   deno task cards    draw the cards that are missing or stale
 *
 * With no card to draw it starts no browser.
 */
import { serveDir } from '@std/http/file-server';
import { join } from '@std/path';
import { chromium } from 'playwright';
import { CARD, cardStamp, cardText, jpegComment } from './card.ts';
import { postSlugs } from './markdown.ts';

const due: { slug: string; title: string; date: string; stamp: string }[] = [];
for (const slug of postSlugs()) {
  const { title, date } = cardText(Deno.readTextFileSync(join('blog', slug, 'index.md')));
  const stamp = await cardStamp(title, date);
  const current = await Deno.readFile(join('blog', slug, CARD.file)).then(jpegComment, () => undefined);
  if (current !== stamp) due.push({ slug, title, date, stamp });
}
if (!due.length) {
  console.log('every card is current');
  Deno.exit(0);
}

/** Playwright's chromium, the newest revision installed (as tools/capture.ts finds it). */
function findChromium(): string {
  const root = `${Deno.env.get('HOME')}/.cache/ms-playwright`;
  let revisions: string[] = [];
  try {
    revisions = [...Deno.readDirSync(root)].map((d) => d.name).filter((n) => n.startsWith('chromium-')).sort().reverse();
  } catch {
    // none installed
  }
  for (const revision of revisions) {
    for (const sub of Deno.readDirSync(`${root}/${revision}`)) {
      const candidate = `${root}/${revision}/${sub.name}/chrome`;
      try {
        Deno.statSync(candidate);
        return candidate;
      } catch {
        // keep looking
      }
    }
  }
  throw new Error(`no chromium under ${root}: run npx playwright install chromium`);
}

const server = Deno.serve({ port: 0, hostname: '127.0.0.1', onListen() {} }, (request) => serveDir(request, { fsRoot: '.', quiet: true }));
const browser = await chromium.launch({ executablePath: findChromium(), args: ['--no-sandbox'] });
try {
  const page = await browser.newPage({ viewport: { width: CARD.width, height: CARD.height }, deviceScaleFactor: 1 });
  for (const card of due) {
    const query = new URLSearchParams({ title: card.title, date: card.date });
    await page.goto(`http://127.0.0.1:${server.addr.port}/${CARD.template}?${query}`);
    await page.waitForSelector('body[data-ready]');
    const png = await Deno.makeTempFile({ suffix: '.png' });
    await page.screenshot({ path: png, type: 'png' });
    const out = join('blog', card.slug, CARD.file);
    const converted = await new Deno.Command('convert', { args: [png, '-strip', '-quality', '86', '-set', 'comment', card.stamp, out] }).output();
    await Deno.remove(png);
    if (!converted.success) throw new Error(`convert: ${new TextDecoder().decode(converted.stderr)}`);
    console.log(`${out}: ${card.title}`);
  }
} finally {
  await browser.close();
  await server.shutdown();
}

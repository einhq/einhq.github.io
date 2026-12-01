/**
 * The blog's pages: what the documentation's pages do (docs.js: the bar, the code blocks' copy
 * buttons), the hats behind a page's header, and the bar's button that turns the page light or dark.
 * The choice is remembered for every post; the page's head reads it back before the page is drawn,
 * so it does not flash. Light is the default.
 */
import './docs.js';
import { COVERED, HAT_WIDTH } from './hat-tiling.js';
import { hatsIn, noise, OUTLINE, paintOf, smooth, svg, tint } from './page.js';

const KEY = 'ein-blog-theme';

function themeButton() {
  const button = document.querySelector('.bar-theme');
  if (!button) return;
  const root = document.documentElement;
  const label = () => button.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Light page' : 'Dark page');
  button.hidden = false;
  label();
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(KEY, root.dataset.theme);
    } catch {
      // A browser that keeps nothing keeps the choice for this page alone.
    }
    label();
  });
}

/**
 * The hats behind a page's header, from the window's top edge, behind the bar, to under the header.
 * The header stands on the dark ground (`--head-ground`), which does not end in a line or a
 * gradient: under the header it goes on as whole hats, each flat and each a little more transparent
 * than the row above, until over the band's last `--fade` pixels they are gone. The paint and the
 * ground are CSS variables, so the band follows the page from light to dark without being laid again.
 */
function layHead(host) {
  const width = host.clientWidth;
  const height = host.clientHeight;
  if (!width || !height) return;
  const fade = parseFloat(getComputedStyle(host).getPropertyValue('--fade')) || 120;
  const seam = height - fade;
  const hatPx = Math.min(52, Math.max(36, width / 28));
  const scale = hatPx / HAT_WIDTH;
  const spare = { x: Math.max(0, COVERED.width - width / scale), y: Math.max(0, COVERED.height - height / scale) };
  const cut = { x: COVERED.x + noise(3, 11) * spare.x, y: COVERED.y + noise(3, 12) * spare.y };
  const tiles = hatsIn(width, height, cut, scale);

  const root = svg('svg', { viewBox: `0 0 ${width} ${height}` });
  const defs = svg('defs', {});
  root.append(defs);
  const paint = paintOf('mixed', defs, width, 'blog-head-paint');
  /** How much of a hat is there: all of it above the seam, then less row by row, a little at random. */
  const there = (tile) => {
    if (tile.cy < seam) return 1;
    // Gone a hat's height before the band ends, so that none is cut by its edge.
    const left = 1 - smooth(0, fade - 0.7 * hatPx, tile.cy - seam);
    return Math.min(1, Math.max(0, left + (noise(tile.index, 5) - 0.5) * 0.3 * left));
  };
  // The ground: whole down to a hat's height above the seam, which a hat that reaches higher covers,
  // then hat by hat. A whole hat's stroke closes the hairline between it and the next.
  root.append(svg('rect', { x: 0, y: 0, width, height: Math.max(0, seam - 1.2 * hatPx), style: 'fill: var(--head-ground)' }));
  for (const tile of tiles) {
    const a = there(tile);
    if (a < 0.02) continue;
    const ground = { d: tile.d, style: 'fill: var(--head-ground)', 'fill-opacity': a.toFixed(3) };
    if (a === 1) Object.assign(ground, { style: 'fill: var(--head-ground); stroke: var(--head-ground)', 'stroke-width': 1.5 });
    root.append(svg('path', ground));
  }
  for (const tile of tiles) {
    const a = there(tile);
    if (a < 0.02) continue;
    // Lit from the upper right, and quieter behind the title.
    const light = Math.max(0, 1 - Math.hypot((tile.cx - 0.86 * width) / (0.62 * width), (tile.cy + 0.3 * seam) / (1.5 * seam)));
    const shade = 1 - 0.5 * smooth(0.2, 1, Math.min(tile.cy, seam) / seam);
    root.append(svg('path', {
      d: tile.d,
      fill: paint,
      'fill-opacity': (tint(tile, light, shade) * a).toFixed(3),
      stroke: paint,
      'stroke-opacity': (OUTLINE * shade * a).toFixed(3),
      'stroke-linejoin': 'round',
    }));
  }
  host.replaceChildren(root);
  host.toggleAttribute('data-laid', true);
}

function heads() {
  const observer = new ResizeObserver((entries) => entries.forEach(({ target }) => layHead(target)));
  for (const host of document.querySelectorAll('[data-head-hats]')) observer.observe(host);
}

for (const part of [themeButton, heads]) {
  Promise.resolve().then(part).catch((error) => console.error(error));
}

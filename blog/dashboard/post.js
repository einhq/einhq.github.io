/**
 * The post's figure, drawn into <figure class="demo" id="layout">: a dashboard's cards laid out as
 * the module lays them out, to move, resize and see on another width. It replaces the figure's
 * fallback text.
 */

/** An element: `tag` with `attrs` (`on…` handlers, the rest as attributes) and `children`. */
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === false) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  el.append(...children.flat());
  return el;
}

/** The Kitchen dashboard's cards: size and smallest size in cells, and a node type's colour. */
const CARDS = [
  { name: 'Clock', size: [4, 3], min: [2, 2], c: 'system' },
  { name: 'Camera', size: [5, 5], min: [2, 2], c: 'camera' },
  { name: 'Todo list', size: [3, 5], min: [3, 3], c: 'track' },
  { name: 'Reading', size: [4, 3], min: [2, 2], c: 'device' },
  { name: 'Birthdays', size: [4, 3], min: [3, 3], c: 'person' },
  { name: 'Picture', size: [4, 3], min: [3, 2], c: 'album' },
  { name: 'Coffee', size: [2, 2], min: [1, 1], c: 'device' },
  { name: 'Porch', size: [2, 2], min: [1, 1], c: 'device' },
];

/** Every card's place, in order, and the rows they take: module-dashboard's `pack`. */
function pack(sizes, columns) {
  const taken = [];
  const free = (x, y, w, h) => {
    for (let row = y; row < y + h; row++) {
      for (let col = x; col < x + w; col++) if (taken[row]?.[col]) return false;
    }
    return true;
  };
  const placements = sizes.map(([width, h]) => {
    const w = Math.min(width, columns);
    for (let y = 0;; y++) {
      for (let x = 0; x + w <= columns; x++) {
        if (!free(x, y, w, h)) continue;
        for (let row = y; row < y + h; row++) {
          taken[row] ??= [];
          for (let col = x; col < x + w; col++) taken[row][col] = true;
        }
        return { x, y, w, h };
      }
    }
  });
  return { placements, rows: Math.max(...placements.map(({ y, h }) => y + h)) };
}

/** A card's size on a phone, two cells across: module-dashboard's `narrowSize`. */
function narrowSize([w, h], columns) {
  const across = w * 4 <= columns ? 1 : 2;
  return [across, Math.max(1, Math.round((h * across) / w))];
}

/** The widths to show it in: the cells across, and the words of its button. */
const WIDTHS = [
  { id: 12, label: '12 columns' },
  { id: 8, label: '8' },
  { id: 6, label: '6' },
  { id: 'phone', label: 'Phone' },
];

function draw(body) {
  let cards = CARDS.map((card) => ({ ...card }));
  let chosen = cards[3];
  let width = 12;

  const grid = h('div', { class: 'layout-grid', role: 'group', 'aria-label': 'The cards. Choose one to move or resize it' });
  const caption = h('p', { class: 'layout-said', 'aria-live': 'polite' });
  const tiles = new Map(CARDS.map(({ name, c }) => [
    name,
    h('button', { type: 'button', class: 'layout-card', style: `--c: var(--${c})`, onclick: () => choose(name) }, h('b', {}, name), h('small', {})),
  ]));
  grid.append(...tiles.values());

  const choose = (name) => {
    chosen = cards.find((card) => card.name === name);
    show();
  };
  const move = (by) => () => {
    const at = cards.indexOf(chosen);
    cards.splice(at, 1);
    cards.splice(at + by, 0, chosen);
    show();
  };
  const resize = (axis, by) => () => {
    chosen.size = chosen.size.map((n, i) => (i === axis ? n + by : n));
    show();
  };
  const tool = (label, onclick, can) => ({ el: h('button', { type: 'button', onclick }, label), can });
  const tools = [
    tool('Earlier', move(-1), () => cards.indexOf(chosen) > 0),
    tool('Later', move(1), () => cards.indexOf(chosen) < cards.length - 1),
    tool('Narrower', resize(0, -1), () => chosen.size[0] > chosen.min[0]),
    tool('Wider', resize(0, 1), () => chosen.size[0] < (width === 'phone' ? 12 : width)),
    tool('Shorter', resize(1, -1), () => chosen.size[1] > chosen.min[1]),
    tool('Taller', resize(1, 1), () => chosen.size[1] < 8),
  ];
  const reset = h('button', {
    type: 'button',
    onclick: () => {
      cards = CARDS.map((card) => ({ ...card }));
      width = 12;
      choose(chosen.name);
    },
  }, 'Start over');
  const widths = WIDTHS.map(({ id, label }) => ({
    id,
    el: h('button', {
      type: 'button',
      onclick: () => {
        width = id;
        show();
      },
    }, label),
  }));

  function show() {
    const phone = width === 'phone';
    const across = phone ? 2 : width;
    const { placements, rows } = pack(cards.map(({ size }) => (phone ? narrowSize(size, 12) : size)), across);
    grid.style.aspectRatio = `${across} / ${rows * 0.62}`;
    grid.classList.toggle('phone', phone);
    placements.forEach(({ x, y, w, h }, at) => {
      const tile = tiles.get(cards[at].name);
      tile.style.left = `${(x / across) * 100}%`;
      tile.style.top = `${(y / rows) * 100}%`;
      tile.style.width = `${(w / across) * 100}%`;
      tile.style.height = `${(h / rows) * 100}%`;
      tile.setAttribute('aria-pressed', String(cards[at] === chosen));
      tile.querySelector('small').textContent = `${w} × ${h}`;
    });
    const at = cards.indexOf(chosen);
    const place = placements[at];
    caption.textContent = `${chosen.name} is number ${at + 1} of ${cards.length} and takes ${place.w} × ${place.h} cells. ` +
      `The first place it fits is column ${place.x + 1}, row ${place.y + 1}. The dashboard is ${rows} rows tall.`;
    for (const { el, can } of tools) el.disabled = !can();
    for (const { id, el } of widths) el.setAttribute('aria-pressed', String(id === width));
  }

  body.append(
    h('div', { class: 'chips' }, widths.map(({ el }) => el)),
    grid,
    caption,
    h('div', { class: 'chips' }, tools.map(({ el }) => el), reset),
  );
  show();
}

const figure = document.getElementById('layout');
if (figure) {
  try {
    const body = h('div', { class: 'demo-body' });
    draw(body);
    figure.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

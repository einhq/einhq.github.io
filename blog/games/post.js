/**
 * The post's figures. In <figure class="demo" id="pieces">: the pieces of LibreQuake's paks a
 * browser fetched as it started two levels, in the order it asked for them. It replaces the
 * figure's fallback text, and fills at once when the reader asks for less motion. The
 * others (`compare`) hold pictures of one view, shown one at a time in the same place.
 */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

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

/** The paks, and how many pieces of 1 MiB each is. */
const PAKS = [{ name: 'pak0.pak', pieces: 42 }, { name: 'pak1.pak', pieces: 6 }];

/** The pieces each start fetched, as recorded: the pak's number and the piece's, in the order asked for. */
const FIRST = '0:0 0:41 1:0 1:5 1:1 0:13 0:8 0:5 0:6 0:11 0:1 0:2 0:33 0:14 0:15 0:38 0:37 0:34 0:39 0:40 1:4 1:3 0:29 0:23 0:18 0:4 0:10 0:9 0:3 0:12'.split(' ');
const SECOND = '0:26 0:27 0:28 1:2 0:36 0:24 0:7 0:30'.split(' ');

const STEPS = [
  {
    label: 'First level',
    fetched: FIRST,
    says: 'A browser that has never played the game starts on lq_e0m1. The engine reads the paks’ directories, its own pictures and sounds, then the level.',
  },
  {
    label: 'The same again',
    fetched: [],
    says: 'The page is loaded again and the same level is started. IndexedDB already has every piece that the engine asks for.',
  },
  {
    label: 'Second level',
    fetched: SECOND,
    says: 'The game starts on lq_e0m2. Only the pieces that the first level did not use are fetched.',
  },
];

function draw(body) {
  let step = 0;
  let timers = [];

  const cells = new Map();
  const paks = PAKS.map(({ name, pieces }, pak) =>
    h(
      'div',
      { class: 'pak' },
      h('code', {}, name),
      h(
        'div',
        { class: 'pak-pieces', 'aria-hidden': 'true' },
        Array.from({ length: pieces }, (_, piece) => {
          const cell = h('i', { title: `piece ${piece}` });
          cells.set(`${pak}:${piece}`, cell);
          return cell;
        }),
      ),
    )
  );
  const said = h('p', { class: 'pieces-said', 'aria-live': 'polite' });

  const show = (to) => {
    step = to;
    timers.forEach(clearTimeout);
    timers = [];
    const { fetched, says } = STEPS[step];
    const kept = new Set(STEPS.slice(0, step).flatMap((before) => before.fetched));
    for (const [id, cell] of cells) cell.className = kept.has(id) ? 'kept' : '';
    fetched.forEach((id, at) => {
      const fill = () => cells.get(id).className = 'fetched';
      if (still) fill();
      else timers.push(setTimeout(fill, 60 * at));
    });
    const never = cells.size - kept.size - fetched.length;
    said.replaceChildren(
      h('strong', {}, `${fetched.length} pieces fetched from EiN, ${kept.size} kept here from before, ${never} not read.`),
      ` ${says}`,
    );
    numbers.forEach((button, at) => button.setAttribute('aria-pressed', String(at === step)));
    back.disabled = step === 0;
    next.disabled = step === STEPS.length - 1;
  };

  const numbers = STEPS.map(({ label }, at) => h('button', { type: 'button', onclick: () => show(at) }, label));
  const back = h('button', { type: 'button', onclick: () => show(step - 1) }, 'Back');
  const next = h('button', { type: 'button', onclick: () => show(step + 1) }, 'Next');

  body.append(
    h('div', { class: 'chips' }, back, next, numbers),
    ...paks,
    h(
      'p',
      { class: 'pieces-key' },
      [['fetched', 'fetched now'], ['kept', 'kept in the browser'], ['', 'not read']].map(([state, label]) => h('span', {}, h('i', { class: state }), label)),
    ),
    said,
  );
  show(0);
}

const figure = document.getElementById('pieces');
if (figure) {
  const body = h('div', { class: 'demo-body' });
  draw(body);
  figure.querySelector('.demo-fallback')?.replaceWith(body);
}

/**
 * Gathers the pictures that follow <figure id="…"> into it, shown one at a time in the same place:
 * each by its label's button, with its caption beneath.
 */
function compare(id, labels) {
  const figure = document.getElementById(id);
  if (!figure) return;
  const shots = labels.map(() => {
    const shot = figure.nextElementSibling;
    shot.remove();
    return { picture: shot.querySelector('img'), says: shot.querySelector('figcaption').textContent };
  });
  const said = h('p', { class: 'compare-said', 'aria-live': 'polite' });
  const show = (at) => {
    shots.forEach(({ picture }, i) => picture.classList.toggle('shown', i === at));
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === at)));
    said.textContent = shots[at].says;
  };
  const buttons = labels.map((label, at) => h('button', { type: 'button', onclick: () => show(at) }, label));
  const view = h('div', { class: 'compare-view' }, shots.map(({ picture }) => picture));
  figure.append(h('div', { class: 'demo-body' }, h('div', { class: 'chips' }, buttons), view, said));
  show(0);
}

compare('looks', ['Software', 'WebGL, nearest', 'WebGL, linear']);
compare('water', ['Opaque', 'Level’s own list', 'Longer list']);

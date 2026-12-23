/**
 * The post's figure, drawn into <figure class="demo" id="rule">: the motion light's nodes and wires,
 * stepped through one visit to the hall. It replaces the figure's fallback text.
 */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SVG = 'http://www.w3.org/2000/svg';

/** An element: `tag` with `attrs` (`class`, `on…` handlers, the rest as attributes) and `children`. */
function h(tag, attrs = {}, ...children) {
  const el = tag.startsWith('svg:') ? document.createElementNS(SVG, tag.slice(4)) : document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === false) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  el.append(...children.flat().filter((child) => child !== undefined && child !== null && child !== false));
  return el;
}
const s = (tag, attrs, ...children) => h(`svg:${tag}`, attrs, ...children);

const BOX = { w: 135, h: 62 };
/** The automation's nodes; `c` is a node type's colour. */
const NODES = {
  motion: { x: 10, y: 20, c: 'device' },
  linger: { x: 172, y: 20, c: 'system' },
  lux: { x: 10, y: 150, c: 'device' },
  dark: { x: 172, y: 150, c: 'system' },
  'dark-and-moving': { x: 334, y: 85, c: 'system' },
  'lamp-on': { x: 495, y: 20, c: 'album' },
  'lamp-off': { x: 495, y: 150, c: 'album' },
};

/** Each wire: its name, and its path. */
const WIRES = {
  motion: 'M145,51 L172,51',
  lux: 'M145,181 L172,181',
  linger: 'M307,51 C325,51 318,106 334,106',
  dark: 'M307,181 C325,181 318,126 334,126',
  on: 'M469,116 C488,116 478,51 495,51',
  off: 'M290,82 C310,225 420,215 495,190',
};

/**
 * Each step: the nodes it lights, the wires it sends along, what each node says from then on, and
 * what happens.
 */
const STEPS = [
  {
    on: ['lux', 'dark'],
    wires: ['lux', 'dark'],
    says: { lux: '12 lx', dark: 'true' },
    text:
      'The light sensor reads <code>12</code>. That is below 30, so <code>dark</code> says true. The <code>and</code> node has heard nothing from the timer, and counts that as false.',
  },
  {
    on: ['motion'],
    wires: ['motion'],
    says: { motion: 'on' },
    text: 'Motion starts. The <code>motion</code> node sends the reading along its wire.',
  },
  {
    on: ['linger'],
    wires: ['linger'],
    says: { linger: 'true' },
    text: 'The timer says <strong>true</strong> at once, to the <code>and</code> node.',
  },
  {
    on: ['dark-and-moving', 'lamp-on'],
    wires: ['on'],
    says: { 'dark-and-moving': 'true', 'lamp-on': 'writes on' },
    text: 'Both of its inputs are true, so <code>dark-and-moving</code> says true. <code>lamp-on</code> writes <code>on</code> to <code>/dev/hall-lamp/switch-0</code>.',
  },
  {
    on: ['motion', 'linger'],
    wires: ['motion'],
    says: { motion: 'off', linger: 'off in 5m' },
    text: 'Motion ends. The timer starts to count five minutes and sends nothing. Its deadline is saved.',
  },
  {
    on: ['linger', 'dark-and-moving', 'lamp-off'],
    wires: ['off', 'linger'],
    says: { linger: 'false', 'dark-and-moving': 'false', 'lamp-off': 'writes off' },
    text: 'Five minutes later the timer says <strong>false</strong>. Its <code>false</code> wire reaches <code>lamp-off</code>, which writes <code>off</code>.',
  },
];

function draw(body) {
  const svg = s('svg', { viewBox: '0 0 640 232', class: 'rule-svg', role: 'group', 'aria-label': 'The nodes of the motion light. Choose one to go to its step' });
  const caption = h('p', { class: 'rule-step', 'aria-live': 'polite' });
  const back = h('button', { type: 'button' }, 'Back');
  const play = h('button', { type: 'button' }, 'Play');
  const next = h('button', { type: 'button' }, 'Step');
  const numbers = STEPS.map((_, i) => h('button', { type: 'button', class: 'step-number', 'aria-label': `Step ${i + 1}`, onclick: () => go(i) }, String(i + 1)));
  let at = -1;
  let playing = false;
  let run = 0;

  /** Go to step `i` (-1 is the start), stopping a play under way. */
  function go(i) {
    playing = false;
    run++;
    at = Math.max(-1, Math.min(STEPS.length - 1, i));
    show();
  }

  function show() {
    const step = STEPS[at];
    const says = Object.assign({}, ...STEPS.slice(0, at + 1).map((each) => each.says));
    svg.replaceChildren(
      s(
        'defs',
        {},
        s(
          'marker',
          { id: 'rule-head', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' },
          s('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill: var(--muted)' }),
        ),
      ),
      ...Object.entries(WIRES).map(([name, d]) => s('path', { d, class: `wire${step?.wires.includes(name) ? ' lit' : ''}`, 'marker-end': 'url(#rule-head)' })),
      ...Object.entries(NODES).map(([name, p]) => {
        const first = STEPS.findIndex((each) => each.on.includes(name));
        const choose = () => go(first);
        const x = p.x + BOX.w / 2;
        return s(
          'g',
          {
            class: `part${step?.on.includes(name) ? ' on' : ''}`,
            style: `--c: var(--${p.c})`,
            tabindex: 0,
            role: 'button',
            'aria-label': `${name}: go to step ${first + 1}`,
            onclick: choose,
            onkeydown: (event) => (event.key === 'Enter' || event.key === ' ') && (event.preventDefault(), choose()),
          },
          s('rect', { x: p.x, y: p.y, width: BOX.w, height: BOX.h, rx: 10, class: 'box' }),
          s('text', { x, y: p.y + 26 }, name),
          s('text', { x, y: p.y + 46, class: 'sub' }, says[name] ?? '–'),
        );
      }),
    );
    caption.innerHTML = step ? `${at + 1} of ${STEPS.length}. ${step.text}` : 'To follow one visit to the hall, press Play, step through it, or choose a node.';
    numbers.forEach((button, i) => (i === at ? button.setAttribute('aria-current', 'step') : button.removeAttribute('aria-current')));
    back.disabled = at < 0;
    play.textContent = playing ? 'Pause' : at >= STEPS.length - 1 ? 'Again' : 'Play';
  }

  play.addEventListener('click', async () => {
    if (playing) return go(at);
    if (at >= STEPS.length - 1) at = -1;
    playing = true;
    const mine = ++run;
    while (mine === run && at < STEPS.length - 1) {
      at++;
      show();
      await new Promise((done) => setTimeout(done, still ? 600 : 3200));
    }
    if (mine !== run) return;
    playing = false;
    show();
  });
  back.addEventListener('click', () => go(at - 1));
  next.addEventListener('click', () => go(at >= STEPS.length - 1 ? 0 : at + 1));
  body.append(h('div', { class: 'figure-scroll' }, svg), caption, h('div', { class: 'chips' }, back, play, next, h('span', { class: 'step-numbers' }, numbers)));
  show();
}

const figure = document.getElementById('rule');
if (figure) {
  try {
    const body = h('div', { class: 'demo-body' });
    draw(body);
    figure.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

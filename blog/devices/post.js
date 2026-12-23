/**
 * The post's figure, drawn into <figure class="demo" id="reading">: one temperature reading, from
 * the sensor to the broker, the driver, its node and the readers. It replaces the figure's fallback
 * text, and works without motion when the reader asks for less of it.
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

/** The parts a reading passes through; `c` is a node type's colour. */
const PARTS = {
  sensor: { x: 20, y: 30, c: 'device', name: 'greenhouse', sub: 'the sensor' },
  broker: { x: 175, y: 30, c: 'system', name: 'Mosquitto', sub: 'in the sidecar' },
  driver: { x: 330, y: 30, c: 'media', name: 'ha-discovery', sub: 'devices-bridge' },
  node: { x: 485, y: 30, c: 'album', name: 'temperature', sub: 'a log node' },
  reader: { x: 485, y: 170, c: 'camera', name: 'a reader', sub: 'tail -f, the page' },
  bus: { x: 330, y: 170, c: 'label', name: 'routing key', sub: 'dev.greenhouse…' },
  queue: { x: 175, y: 170, c: 'track', name: 'a queue', sub: 'bound to the key' },
};
const BOX = { w: 135, h: 62 };

/** Each step: the part it lights, the part it comes from, and what happens. */
const STEPS = [
  ['sensor', null, 'The sensor publishes <code>21.4</code> to the state topic it named when it announced itself, <code>greenhouse/sensor/temperature/state</code>.'],
  ['broker', 'sensor', 'The broker passes the message to every subscriber of the topic. One of them is EiN, signed in as <code>ein</code>.'],
  [
    'driver',
    'broker',
    'The <strong>ha-discovery</strong> driver knows the topic from the announcement. It turns the message into a state of the entity <code>temperature</code>.',
  ],
  [
    'node',
    'driver',
    'Core compares it with the last value and the endpoint’s <code>minInterval</code>. It appends <code>{"value":21.4}</code> to <code>/dev/greenhouse/temperature</code>.',
  ],
  ['reader', 'node', 'Whoever follows the log gets the new entry: <code>tail -f</code>, or the device’s page. To read it, they need <strong>r</strong> on the node.'],
  ['bus', 'node', 'The same reading is published on <code>dev.greenhouse.temperature</code>, with the device, the endpoint, the unit and the time.'],
  ['queue', 'bus', 'A queue or log bound to <code>dev.*.temperature</code> keeps a copy, whether or not anyone is reading. Automations listen to these keys too.'],
];

function draw(body) {
  const svg = s('svg', { viewBox: '0 0 640 262', class: 'reading-svg', role: 'group', 'aria-label': 'The parts a reading passes through. Choose one to go to its step' });
  const caption = h('p', { class: 'reading-step', 'aria-live': 'polite' });
  const back = h('button', { type: 'button' }, 'Back');
  const play = h('button', { type: 'button' }, 'Play');
  const next = h('button', { type: 'button' }, 'Step');
  const numbers = STEPS.map((_, i) => h('button', { type: 'button', class: 'step-number', 'aria-label': `Step ${i + 1}`, onclick: () => go(i) }, String(i + 1)));
  let at = -1;
  let playing = false;
  let run = 0;

  const centre = (p) => ({ x: p.x + BOX.w / 2, y: p.y + BOX.h / 2 });
  /** The arrow from one part's edge to the next's. */
  function arrow(from, to) {
    const a = PARTS[from], b = PARTS[to];
    if (a.y !== b.y) return `M${centre(a).x},${a.y + BOX.h} C${centre(a).x},${a.y + BOX.h + 40} ${centre(b).x},${b.y - 40} ${centre(b).x},${b.y}`;
    const right = b.x > a.x;
    const y = a.y + BOX.h / 2;
    return `M${right ? a.x + BOX.w : a.x},${y} L${right ? b.x : b.x + BOX.w},${y}`;
  }

  /** Go to step `i` (-1 is the start), stopping a play under way. */
  function go(i) {
    playing = false;
    run++;
    at = Math.max(-1, Math.min(STEPS.length - 1, i));
    show();
  }

  function show() {
    const done = new Set(STEPS.slice(0, Math.max(0, at)).map(([part]) => part));
    const current = at >= 0 ? STEPS[at][0] : undefined;
    const arrows = STEPS.filter(([, from]) => from).map(([to, from], i) =>
      s('path', { d: arrow(from, to), class: `arrow${i + 1 <= at ? ' lit' : ''}`, 'marker-end': 'url(#reading-head)' })
    );
    svg.replaceChildren(
      s(
        'defs',
        {},
        s(
          'marker',
          { id: 'reading-head', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' },
          s('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill: var(--muted)' }),
        ),
      ),
      ...arrows,
      ...Object.entries(PARTS).map(([key, p]) => {
        const step = STEPS.findIndex(([part]) => part === key);
        const choose = () => go(step);
        return s(
          'g',
          {
            class: `part ${key === current ? 'on' : done.has(key) ? 'done' : ''}`,
            style: `--c: var(--${p.c})`,
            tabindex: 0,
            role: 'button',
            'aria-label': `${p.name}: go to step ${step + 1}`,
            onclick: choose,
            onkeydown: (event) => (event.key === 'Enter' || event.key === ' ') && (event.preventDefault(), choose()),
          },
          s('rect', { x: p.x, y: p.y, width: BOX.w, height: BOX.h, rx: 10, class: 'box' }),
          s('text', { x: centre(p).x, y: p.y + 26 }, p.name),
          s('text', { x: centre(p).x, y: p.y + 45, class: 'sub' }, p.sub),
        );
      }),
    );
    caption.innerHTML = at >= 0 ? `${at + 1} of ${STEPS.length}. ${STEPS[at][2]}` : 'To follow one reading, press Play, step through it, or choose a part.';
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

const figure = document.getElementById('reading');
if (figure) {
  try {
    const body = h('div', { class: 'demo-body' });
    draw(body);
    figure.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

/**
 * The post's figures, each drawn into its <figure class="demo" id="…"> in the Markdown, in the
 * page's colours (blog.css), so they read light or dark:
 *
 *   #mounts   a path, walked a folder at a time, from the VFS of one mount to the next
 *   #types    what writing and reading do to a queue, a log, a router, a stream, a socket and /dev/null
 *   #parse    a line of bash, parsed by EiN's own parser (bash-parser.js) into its tree
 *   #change   one change to the tree, from the command to the pipelines it sets going
 *
 * Each replaces the figure's fallback text, and each works without motion when the reader asks for
 * less of it.
 */
import { parse } from './bash-parser.js';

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
const wait = (ms) => new Promise((done) => setTimeout(done, still ? 0 : ms));

/** Mount a figure: `draw` fills the figure, whose fallback it replaces; a failure leaves the fallback. */
function figure(id, draw) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    const body = h('div', { class: 'demo-body' });
    draw(body);
    el.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

// --- #mounts: walking a path, from VFS to VFS ---

/** The mount points every EiN makes at its start, and an SFTP mount an administrator added, with the store of each. */
const MOUNTS = {
  '/': 'pg',
  '/usr/bin': 'command',
  '/usr/lib': 'filesystem',
  '/etc/files': 'filesystem',
  '/tmp': 'memory',
  '/tmp/dev-modules': 'filesystem',
  '/var/lib/modules': 'filesystem',
  '/usr/docs/guide': 'filesystem',
  '/mnt/nas': 'sftp',
};

const STORES = {
  root: { colour: 'neutral', says: 'the root VFS, which holds nothing but the mount on /' },
  pg: { colour: 'album', says: 'PostgreSQL: a row per node, with its type, owner, group, mode and attributes' },
  command: { colour: 'system', says: "EiN's built-in commands, one read-only node of type command each" },
  filesystem: { colour: 'place', says: 'a folder of the machine, mirrored: EiN stores nothing about it' },
  memory: { colour: 'device', says: "EiN's memory, empty again after every restart" },
  sftp: { colour: 'person', says: 'a folder on another machine over SFTP, mirrored' },
};

/** What the last node of each example is, and where its content comes from. */
const ENDS = {
  '/archive/albums/summer-2019/IMG_0412.jpg':
    'a file: its node is a row in the pg store, and its bytes come from the file registry, on the disk tier with the other originals',
  '/usr/bin/ls': "a command node, made by the command store from the code of EiN's ls",
  '/tmp/scratch.txt': 'a file kept in memory, gone at the next restart',
  '/var/lib/modules/archive/mod.json': "the Archive module's manifest, a file on the machine's disk",
  '/mnt/nas/2004/DSC_0007.NEF': 'a raw photo on the NAS, read over SFTP as it is needed',
  '/etc/config': 'the settings file: a row in the pg store, its bytes in PostgreSQL itself, on the db tier',
  '/var/queues/pipeline-engine': 'a queue: its entries are in the queue registry, which reading takes them from',
};

figure('mounts', (body) => {
  const input = h('input', { type: 'text', value: Object.keys(ENDS)[0], spellcheck: 'false', autocomplete: 'off', 'aria-label': 'A path in the tree' });
  const walk = h('div', { class: 'walk' });
  const steps = h('ol', { class: 'walk-steps', 'aria-live': 'polite' });
  let run = 0;

  const tag = (store) => h('span', { class: 'store-tag', style: `--c: var(--${STORES[store].colour})` }, store === 'root' ? 'root' : store);

  async function show() {
    const mine = ++run;
    const parts = (input.value || '/').split('/').filter(Boolean);
    const chips = parts.map((part) => h('span', { class: 'seg' }, part));
    walk.replaceChildren(h('span', { class: 'seg root' }, '/'), ...chips.flatMap((chip, i) => (i ? [h('span', { class: 'sep' }, '/'), chip] : [chip])));
    steps.replaceChildren();
    const say = (...what) => steps.append(h('li', {}, ...what));
    // The root VFS has one mount, on /, which hands the whole walk on.
    let store = 'pg';
    walk.firstChild.style.setProperty('--c', `var(--${STORES.pg.colour})`);
    say(tag('root'), ' / is a mount point: the ', tag('pg'), ' VFS takes the rest of the path');
    let path = '';
    for (const [i, part] of parts.entries()) {
      await wait(380);
      if (mine !== run) return;
      const last = i === parts.length - 1;
      path += '/' + part;
      if (MOUNTS[path]) {
        store = MOUNTS[path];
        say(h('code', {}, path), ' is a mount point: the ', tag(store), ' VFS takes the rest');
      } else if (!last) {
        say('x on ', h('code', {}, path), ', to go into it');
      }
      chips[i].style.setProperty('--c', `var(--${STORES[store].colour})`);
      chips[i].classList.add('lit');
      if (last) say('r on ', h('code', {}, path), ', to open it: ', ENDS[input.value] ?? `a node of the ${store} store, ${STORES[store].says}`);
    }
    if (!parts.length) say('the root itself');
  }

  body.append(
    h('label', { class: 'demo-row' }, h('span', {}, 'Path'), input),
    h('div', { class: 'chips' }, Object.keys(ENDS).map((path) => h('button', { type: 'button', onclick: () => ((input.value = path), show()) }, path))),
    walk,
    steps,
  );
  input.addEventListener('change', show);
  input.addEventListener('keydown', (event) => event.key === 'Enter' && show());
  show();
});

// --- #types: what a write and a read do ---

const TYPES = {
  queue: {
    colour: 'album',
    says: 'A durable first-in, first-out buffer in PostgreSQL. A write appends an entry; a read claims the oldest, which the reader acknowledges, so each entry reaches one ' +
      'reader. With nobody reading, entries wait, and a restart loses none. The pipeline engine takes its work from one.',
  },
  log: {
    colour: 'place',
    says: 'An append-only record, kept for a retention period. A write appends a line; a reader gets what is kept and, following it as tail -f does, each new line. ' +
      "Reading takes nothing away. The system log is one, and so is a sensor's history.",
  },
  router: {
    colour: 'label',
    says: 'A live broadcast channel. A write reaches every reader open at that moment, and is not kept: with nobody listening it is gone. /dev/events is one.',
  },
  stream: {
    colour: 'device',
    says: "Live bytes from one writer to whoever reads, as a camera's video. Nothing is kept: a reader gets the bytes from the moment it opens the stream.",
  },
  socket: {
    colour: 'person',
    says: "A meeting point between one listener, its owner, and its clients. Each client's connection is two-way whole messages between it and the listener alone, " +
      "as between a module's service and its pages. Nothing is kept.",
  },
  null: { colour: 'neutral', says: '/dev/null: what is written is thrown away, and a read gives nothing.' },
};

figure('types', (body) => {
  const W = 640, H = 250, NODE = { x: 260, y: 55, w: 120, h: 140 };
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'types-svg', role: 'img' });
  const says = h('p', { class: 'store-says' });
  const buttons = h('div', { class: 'chips' });
  const tabs = h('div', { class: 'tabs', role: 'tablist' });
  let kind = 'queue';
  let state;
  let tokens = [];
  let timer = 0;

  const readerY = (i, n) => H / 2 + (i - (n - 1) / 2) * Math.min(56, 200 / Math.max(1, n));
  const colour = () => `var(--${TYPES[kind].colour})`;

  function reset() {
    tokens = [];
    // A socket starts with one client, /dev/null with no reader, the rest with two readers.
    const readers = kind === 'null' ? 0 : kind === 'socket' ? 1 : 2;
    state = { kept: [], readers: Array.from({ length: readers }, (_, i) => ({ id: i + 1, got: 0 })), next: readers + 1, turn: 0, serial: 0, gone: 0 };
    says.textContent = TYPES[kind].says;
    buttons.replaceChildren(
      ...[
        h('button', { type: 'button', onclick: write }, kind === 'socket' ? 'Send from a client' : kind === 'stream' ? 'Write a burst' : 'Write'),
        kind === 'null' ? null : h('button', { type: 'button', onclick: addReader }, kind === 'socket' ? 'Connect a client' : 'Open a reader'),
        kind === 'null' ? null : h('button', { type: 'button', onclick: removeReader }, kind === 'socket' ? 'Disconnect one' : 'Close a reader'),
      ].filter(Boolean),
    );
    for (const tab of tabs.children) tab.setAttribute('aria-selected', String(tab.dataset.kind === kind));
    draw();
  }

  /** A dot from (x0, y0) to (x1, y1), then `done`. */
  function fly(x0, y0, x1, y1, done, r = 6) {
    tokens.push({ x0, y0, x1, y1, t: performance.now(), dur: still ? 1 : 650, done, r });
  }

  function write() {
    const n = ++state.serial;
    const from = { x: 70, y: H / 2 };
    if (kind === 'socket') {
      // A client sends to the listener, which answers that client alone.
      if (!state.readers.length) return;
      const i = state.turn++ % state.readers.length;
      const client = state.readers[i];
      const y = readerY(i, state.readers.length);
      fly(570, y, NODE.x + NODE.w / 2, H / 2, () =>
        fly(NODE.x + NODE.w / 2, H / 2, 70, H / 2, () =>
          fly(70, H / 2, NODE.x + NODE.w / 2, H / 2, () => {
            const at = state.readers.indexOf(client);
            if (at >= 0) fly(NODE.x + NODE.w / 2, H / 2, 570, readerY(at, state.readers.length), () => (client.got++, draw()));
          })));
      return;
    }
    const burst = kind === 'stream' ? 6 : 1;
    for (let b = 0; b < burst; b++) {
      setTimeout(() => fly(from.x, from.y, NODE.x + 10, H / 2, () => arrive(n), kind === 'stream' ? 3.5 : 6), still ? 0 : b * 90);
    }
  }

  function arrive(n) {
    const mid = { x: NODE.x + NODE.w, y: H / 2 };
    if (kind === 'null') return (state.gone++, draw());
    if (kind === 'queue') {
      state.kept.push(n);
      draw();
      return serve();
    }
    if (kind === 'log') state.kept.push(n);
    if ((kind === 'router' || kind === 'stream') && !state.readers.length) state.gone++;
    // Every reader open now gets it; a log keeps it besides.
    state.readers.forEach((reader, i) => fly(mid.x, mid.y, 570, readerY(i, state.readers.length), () => (reader.got++, draw()), kind === 'stream' ? 3.5 : 6));
    draw();
  }

  /** A queue hands its oldest entry to one reader, each in turn. */
  function serve() {
    if (kind !== 'queue' || !state.kept.length || !state.readers.length) return;
    state.kept.shift();
    const i = state.turn++ % state.readers.length;
    const reader = state.readers[i];
    fly(NODE.x + NODE.w, H / 2, 570, readerY(i, state.readers.length), () => (reader.got++, draw(), serve()));
    draw();
  }

  function addReader() {
    if (state.readers.length >= 4) return;
    const reader = { id: state.next++, got: 0 };
    state.readers.push(reader);
    // A log's new reader gets what is kept first.
    if (kind === 'log') {
      state.kept.forEach((_, k) =>
        setTimeout(() => fly(NODE.x + NODE.w, H / 2, 570, readerY(state.readers.indexOf(reader), state.readers.length), () => (reader.got++, draw()), 4), still ? 0 : k * 60)
      );
    }
    draw();
    serve();
  }

  function removeReader() {
    state.readers.pop();
    draw();
  }

  function draw() {
    const c = colour();
    const stored = kind === 'queue' || kind === 'log';
    const kept = state.kept.slice(-12);
    svg.replaceChildren(
      // The writer, or the socket's listener.
      s('g', {}, s('circle', { cx: 70, cy: H / 2, r: 26, class: 'actor' }), s('text', { x: 70, y: H / 2 + 48, class: 'label' }, kind === 'socket' ? 'listener' : 'writer')),
      // The node, with what it keeps.
      s('rect', { x: NODE.x, y: NODE.y, width: NODE.w, height: NODE.h, rx: 12, class: 'node', style: `stroke: ${c}` }),
      s('text', { x: NODE.x + NODE.w / 2, y: NODE.y - 12, class: 'label strong' }, kind),
      ...kept.map((_, k) => s('rect', { x: NODE.x + 14 + (k % 4) * 24, y: NODE.y + NODE.h - 30 - Math.floor(k / 4) * 24, width: 18, height: 18, rx: 4, style: `fill: ${c}` })),
      stored ? s('text', { x: NODE.x + NODE.w / 2, y: NODE.y + NODE.h + 22, class: 'label' }, `${state.kept.length} kept`) : s(
        'text',
        { x: NODE.x + NODE.w / 2, y: NODE.y + NODE.h + 22, class: 'label' },
        state.gone ? (kind === 'null' ? `${state.gone} thrown away` : `${state.gone} gone, nobody read ${state.gone === 1 ? 'it' : 'them'}`) : 'keeps nothing',
      ),
      // The readers, or the socket's clients.
      ...state.readers.map((reader, i) =>
        s(
          'g',
          {},
          s('line', { x1: NODE.x + NODE.w, y1: H / 2, x2: 552, y2: readerY(i, state.readers.length), class: 'wire' }),
          s('circle', { cx: 570, cy: readerY(i, state.readers.length), r: 17, class: 'actor' }),
          s('text', { x: 600, y: readerY(i, state.readers.length) + 5, class: 'label start' }, String(reader.got)),
        )
      ),
      state.readers.length
        ? s('text', { x: 570, y: 22, class: 'label' }, kind === 'socket' ? 'clients' : 'readers')
        : s('text', { x: 570, y: H / 2 + 5, class: 'label' }, kind === 'null' ? '' : 'no reader'),
      s('line', { x1: 96, y1: H / 2, x2: NODE.x, y2: H / 2, class: 'wire' }),
      ...tokens.map((t) => s('circle', { r: t.r, class: 'token', style: `fill: ${c}`, 'data-token': '' })),
    );
  }

  function frame(now) {
    const dots = svg.querySelectorAll('[data-token]');
    tokens = tokens.filter((t, i) => {
      const p = Math.min(1, (now - t.t) / t.dur);
      const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      dots[i]?.setAttribute('cx', String(t.x0 + (t.x1 - t.x0) * e));
      dots[i]?.setAttribute('cy', String(t.y0 + (t.y1 - t.y0) * e));
      if (p < 1) return true;
      queueMicrotask(t.done);
      return false;
    });
    if (dots.length !== tokens.length) draw();
    requestAnimationFrame(frame);
  }

  for (const name of Object.keys(TYPES)) {
    tabs.append(h('button', { type: 'button', role: 'tab', 'data-kind': name, onclick: () => ((kind = name), reset()) }, name));
  }
  body.append(tabs, svg, buttons, says);
  reset();
  requestAnimationFrame(frame);
  // Left alone, the writer writes now and then, while the figure is in view.
  if (!still) {
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = setInterval(write, 1600);
    });
    seen.observe(body);
  }
});

// --- #parse: a line of bash, as the shell sees it ---

const LINES = [
  'find /archive/people -type person | wc -l',
  'for p in /archive/people/*; do person-info "$p"; done 2>/dev/null | grep -c born',
  'JSON_OUTPUT=1 ls -l ~/stars | jq -r ".[].name"',
  'tail -f /var/logs/system > /tmp/watch.log &',
  'count=$(( $(ls -1 /archive/albums | wc -l) * 2 ))',
];

/** An AST node as a tree of <details>, each named by its type and what it says. */
function tree(node, key) {
  if (Array.isArray(node)) return node.map((child) => tree(child, key));
  if (!node || typeof node !== 'object') return h('span', {}, String(node));
  const children = Object.entries(node).filter(([k, v]) => k !== 'loc' && k !== 'type' && v && typeof v === 'object');
  const said = [node.text, node.op?.text ?? node.op, node.parameter, node.name?.text].find((value) => typeof value === 'string');
  const head = h(
    'summary',
    {},
    key ? h('span', { class: 'ast-key' }, `${key} `) : null,
    h('span', { class: 'ast-type' }, node.type ?? ''),
    said !== undefined ? h('code', {}, String(said)) : null,
  );
  if (!children.length) return h('div', { class: 'ast-leaf' }, [...head.childNodes]);
  return h('details', { open: true }, head, h('div', { class: 'ast-kids' }, children.flatMap(([k, v]) => tree(v, k))));
}

figure('parse', (body) => {
  const input = h('textarea', { rows: 2, spellcheck: 'false', 'aria-label': 'A line of bash' });
  input.value = LINES[0];
  const out = h('div', { class: 'ast', 'aria-live': 'polite' });
  const show = () => {
    try {
      out.replaceChildren(tree(parse(input.value)));
    } catch (error) {
      out.replaceChildren(h('p', { class: 'ast-error' }, error instanceof Error ? error.message : String(error)));
    }
  };
  body.append(
    input,
    h('div', { class: 'chips' }, LINES.map((line) => h('button', { type: 'button', onclick: () => ((input.value = line), show()) }, line))),
    out,
  );
  input.addEventListener('input', show);
  show();
});

// --- #change: one change, from the command to the pipelines it sets going ---

/** The parts a change passes through, laid out in two rows; `c` is a node type's colour. */
const PARTS = {
  shell: { x: 20, y: 30, c: 'system', name: 'the shell', sub: 'cp, as you' },
  vfs: { x: 175, y: 30, c: 'album', name: 'the VFS', sub: 'x, x, x, then w' },
  store: { x: 330, y: 30, c: 'album', name: 'pg store + files', sub: 'row · bytes' },
  commit: { x: 485, y: 30, c: 'docs', name: 'commit', sub: 'audit · events' },
  router: { x: 485, y: 170, c: 'label', name: 'system.vfs', sub: 'file.created' },
  bridge: { x: 330, y: 170, c: 'media', name: 'media-bridge', sub: '/dev/events' },
  engine: { x: 175, y: 170, c: 'track', name: 'pipeline engine', sub: 'its queue' },
  pool: { x: 20, y: 170, c: 'device', name: 'media pool', sub: 'media-worker' },
};
const BOX = { w: 135, h: 62 };

/** Each step: the part it lights, the part it comes from, and what happens. */
const STEPS = [
  [
    'shell',
    null,
    'You run <strong>cp IMG_0412.jpg /archive/albums/summer-2019/</strong>. The shell parses the line and finds <code>cp</code> among the built-in commands. The command runs as you.',
  ],
  [
    'vfs',
    'shell',
    'The VFS walks the path. It needs <strong>x</strong> on each folder and <strong>w</strong> on the album. The pg store returns all the folders in one query.',
  ],
  [
    'store',
    'vfs',
    'One transaction starts. The photo becomes a row in the pg store. Its bytes go to the file registry, on the disk tier. The size, SHA-256 and mimetype are recorded as they are written.',
  ],
  ['commit', 'store', 'The audit trail records who made the change, in the same transaction. Then it commits. Only now are the events sent.'],
  ['router', 'commit', 'The event goes out on <strong>system.vfs.file.created</strong>. Only consumers that may read the photo hear about it.'],
  [
    'bridge',
    'router',
    "The media module's <strong>media-bridge</strong> service sees a photo without EXIF. It writes the fact <strong>media.file.discovered</strong> to <strong>/dev/events</strong>.",
  ],
  [
    'engine',
    'bridge',
    "The fact waits in the pipeline engine's queue, <strong>/var/queues/pipeline-engine</strong>. The engine reads it, finds that <strong>media-ingest</strong> starts on it, and acknowledges it.",
  ],
  [
    'pool',
    'engine',
    'The step <strong>exif-extract $NODE_PATH</strong> goes to the media pool. A worker with a free CPU, the <strong>media-worker</strong> service, claims it under a lease and runs it.',
  ],
  [
    'vfs',
    'pool',
    "<strong>exif-extract</strong> writes the photo's <strong>metadata/exif</strong>. That is a new change, with events of its own. They start the thumbnails, the faces, the text and the rest.",
  ],
];

figure('change', (body) => {
  const W = 640, H = 262;
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'change-svg', role: 'group', 'aria-label': 'The parts a change passes through; choose one to go to its step' });
  const caption = h('p', { class: 'change-step', 'aria-live': 'polite' });
  const back = h('button', { type: 'button' }, 'Back');
  const play = h('button', { type: 'button' }, 'Play');
  const next = h('button', { type: 'button' }, 'Step');
  const numbers = STEPS.map((_, i) => h('button', { type: 'button', class: 'step-number', 'aria-label': `Step ${i + 1}`, onclick: () => go(i) }, String(i + 1)));
  let at = -1;
  let playing = false;

  const centre = (p) => ({ x: p.x + BOX.w / 2, y: p.y + BOX.h / 2 });
  /** The arrow from one part's edge to the next's, the loop back up included. */
  function arrow(from, to) {
    const a = PARTS[from], b = PARTS[to];
    if (a.y === b.y) {
      const right = b.x > a.x;
      const y = a.y + BOX.h / 2;
      return `M${right ? a.x + BOX.w : a.x},${y} L${right ? b.x : b.x + BOX.w},${y}`;
    }
    if (from === 'commit') return `M${centre(a).x},${a.y + BOX.h} L${centre(b).x},${b.y}`;
    // From the pool back up to the VFS: the step's own change.
    return `M${centre(a).x},${a.y} C${centre(a).x},${a.y - 60} ${centre(b).x},${b.y + BOX.h + 60} ${centre(b).x},${b.y + BOX.h}`;
  }

  /** Go to step `i` (-1 is the start), stopping a play under way. */
  function go(i) {
    playing = false;
    at = Math.max(-1, Math.min(STEPS.length - 1, i));
    draw();
  }

  /** A part's step: the next one after the current that lights it, or else its first. */
  function stepOf(part) {
    const later = STEPS.findIndex(([p], i) => p === part && i > at);
    return later >= 0 ? later : STEPS.findIndex(([p]) => p === part);
  }

  function draw() {
    const done = new Set(STEPS.slice(0, Math.max(0, at)).map(([part]) => part));
    const current = at >= 0 ? STEPS[at][0] : undefined;
    const arrows = STEPS.filter(([, f]) => f).map(([to, f], i) =>
      s('path', { d: arrow(f, to), class: `arrow${i + 1 <= at ? ' lit' : ''}`, 'marker-end': 'url(#change-head)' })
    );
    svg.replaceChildren(
      s(
        'defs',
        {},
        s(
          'marker',
          { id: 'change-head', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' },
          s('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill: var(--muted)' }),
        ),
      ),
      ...arrows,
      ...Object.entries(PARTS).map(([key, p]) => {
        const choose = () => go(stepOf(key));
        return s(
          'g',
          {
            class: `part ${key === current ? 'on' : done.has(key) ? 'done' : ''}`,
            style: `--c: var(--${p.c})`,
            tabindex: 0,
            role: 'button',
            'aria-label': `${p.name}: go to step ${stepOf(key) + 1}`,
            onclick: choose,
            onkeydown: (event) => (event.key === 'Enter' || event.key === ' ') && (event.preventDefault(), choose()),
          },
          s('rect', { x: p.x, y: p.y, width: BOX.w, height: BOX.h, rx: 10, class: 'box' }),
          s('text', { x: centre(p).x, y: p.y + 26 }, p.name),
          s('text', { x: centre(p).x, y: p.y + 45, class: 'sub' }, p.sub),
        );
      }),
    );
    caption.innerHTML = at >= 0 ? `${at + 1} of ${STEPS.length}. ${STEPS[at][2]}` : 'Play, step through, or choose a part, to follow a photo copied into an album.';
    numbers.forEach((button, i) => (i === at ? button.setAttribute('aria-current', 'step') : button.removeAttribute('aria-current')));
    back.disabled = at < 0;
    if (!playing) play.textContent = at >= STEPS.length - 1 ? 'Again' : 'Play';
  }

  async function run() {
    if (playing) return go(at);
    if (at >= STEPS.length - 1) at = -1;
    playing = true;
    play.textContent = 'Pause';
    while (playing && at < STEPS.length - 1) {
      at++;
      draw();
      await new Promise((done) => setTimeout(done, still ? 600 : 3400));
    }
    playing = false;
    draw();
  }

  play.addEventListener('click', run);
  back.addEventListener('click', () => go(at - 1));
  next.addEventListener('click', () => go(at >= STEPS.length - 1 ? 0 : at + 1));
  body.append(h('div', { class: 'figure-scroll' }, svg), caption, h('div', { class: 'chips' }, back, play, next, h('span', { class: 'step-numbers' }, numbers)));
  draw();
});

/**
 * The post's figure, drawn into its <figure class="demo" id="photo"> in the Markdown, in the page's
 * colours (blog.css), so it reads light or dark: a photo of the demo archive, and the nodes EiN makes
 * beneath it, step by step. It replaces the figure's fallback text.
 */

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** An element: `tag` with `attrs` (`class`, `on…` handlers, the rest as attributes) and `children`. */
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === false) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  el.append(...children.flat().filter((child) => child !== undefined && child !== null && child !== false));
  return el;
}

/** The faces, as fractions of the photo, in the order the detector numbered them. */
const FACES = [
  { name: 'David Okafor', x: 0.687813, y: 0.30625, width: 0.12125, height: 0.215833 },
  { name: 'Helen Okafor', x: 0.463438, y: 0.4525, width: 0.11375, height: 0.207917 },
  { name: 'Ruby Wrenfield', x: 0.273438, y: 0.405, width: 0.142188, height: 0.25625 },
];

/** Each step: the command that takes it, and what it does. */
const STEPS = [
  ['upload', 'The photo is a <strong>file</strong> node, frozen, with nothing beneath it. Its size, SHA-256 and mimetype were recorded as it was written.'],
  ['exif-extract', 'The Media module reads the file and keeps everything its metadata says as <strong>metadata/exif</strong>. The Archive starts its work from this.'],
  [
    'exif-interpret',
    "The Archive decides what the metadata means. The capture time, which comes from GPS here, becomes attributes on the file. The point becomes the core's <strong>position</strong> node.",
  ],
  ['camera-link', "The make and model match a camera in the archive, Ruby's phone. The <strong>camera</strong> softlink points to it."],
  ['location-link-media', 'The point lies inside the circle drawn for Wellington. The <strong>location</strong> softlink points to that place.'],
  ['geocode-position, weather-photo', 'The address and the weather at that hour become attributes on <strong>position</strong>.'],
  ['generate-derivatives', 'Five smaller pictures in AVIF. They are files on the volatile tier, since they can be made again from the original.'],
  ['embed-picture, compute-fingerprint', 'Two vectors. <strong>picture</strong> finds the photo by what it shows, and <strong>sscd-image</strong> finds other copies of it.'],
  ['detect-faces', 'Three faces. Each is a <strong>media-region</strong> with its box as attributes, and a crop and a vector beneath it.'],
  ['assign-faces', "Each vector is compared with the faces already known. The winner's node id becomes <strong>personId</strong> on the region."],
];

/**
 * The photo's nodes in the order the tree lists them: depth, name, node type, the step that makes it,
 * the colour of its type, and `notes`, what each step adds to it.
 */
const NODES = [
  [0, 'IMG_0660.HEIC', 'file', 0, 'media', { 0: 'image/heic, 1.6 MB', 2: 'takenAt 2025-12-27T13:16:18+13:00' }],
  [1, 'camera', 'softlink', 3, 'camera', { 3: '→ /archive/cameras/Ruby_Iphone' }],
  [1, 'location', 'softlink', 4, 'place', { 4: '→ /archive/locations/Wellington' }],
  [1, 'metadata', 'directory', 1, 'system', {}],
  [2, 'exif', 'exif', 1, 'docs', { 1: 'Apple iPhone 15, 1/250 s, ISO 100' }],
  [2, 'picture/embedding', 'embedding', 7, 'docs', { 7: '1,152 numbers' }],
  [2, 'sscd-image', 'embedding', 7, 'docs', { 7: '512 numbers' }],
  [1, 'position', 'position', 2, 'place', { 2: '−41.2949, 174.8311', 5: 'Karaka Bay, Wellington · 16.2 °C' }],
  [1, 'regions', 'directory', 8, 'system', {}],
  ...FACES.flatMap(({ name }, i) => [
    [2, `face-${i}`, 'media-region', 8, 'person', { 9: `personId: ${name}` }],
    [3, 'embedding', 'embedding', 8, 'docs', { 8: '512 numbers' }],
    [3, 'image.avif', 'file', 8, 'media', { 8: 'the crop' }],
  ]),
  [1, 'thumbnails', 'directory', 6, 'system', {}],
  [2, '320x320.avif', 'file', 6, 'media', { 6: 'square' }],
  [2, '512x512.avif … 2560x2560.avif', 'file', 6, 'media', { 6: 'four sizes, the whole picture' }],
].map(([depth, name, type, step, colour, notes]) => ({ depth, name, type, step, colour, notes }));

/** The steps that touch a node: the one that makes it, and those that add to it. */
const stepsOf = (node) => [...new Set([node.step, ...Object.keys(node.notes).map(Number)])].sort((a, b) => a - b);

function photo(body) {
  let at = 0;
  let playing = false;
  let timer;

  const boxes = FACES.map((face) =>
    h(
      'span',
      { class: 'face', style: `left: ${face.x * 100}%; top: ${face.y * 100}%; width: ${face.width * 100}%; height: ${face.height * 100}%` },
      h('span', { class: 'face-name' }, face.name.split(' ')[0]),
    )
  );
  const picture = h(
    'div',
    { class: 'photo-picture' },
    h('img', { src: 'photo.webp', width: 960, height: 720, alt: 'Ruby Wrenfield, Helen Okafor and David Okafor on a coastal road, the sea behind them', decoding: 'async' }),
    boxes,
  );

  const rows = NODES.map((node) =>
    h(
      'button',
      { type: 'button', class: 'node', style: `--c: var(--${node.colour}); --depth: ${node.depth}`, onclick: () => choose(node) },
      h('span', { class: 'node-name' }, node.name),
      h('span', { class: 'node-type' }, node.type),
      h('span', { class: 'node-note' }),
    )
  );
  const caption = h('p', { class: 'photo-step', 'aria-live': 'polite' });
  const back = h('button', { type: 'button', onclick: () => go(at - 1) }, 'Back');
  const play = h('button', { type: 'button', onclick: () => (playing ? go(at) : run()) }, 'Play');
  const next = h('button', { type: 'button', onclick: () => go(at === STEPS.length - 1 ? 0 : at + 1) }, 'Step');
  const numbers = STEPS.map(([command], i) =>
    h('button', { type: 'button', class: 'step-number', 'aria-label': `Step ${i + 1}, ${command}`, onclick: () => go(i) }, String(i + 1))
  );

  /** Show the step that made a node, or the next one that added to it. */
  function choose(node) {
    const steps = stepsOf(node);
    go(steps.find((step) => step > at) ?? steps[0]);
  }

  /** Go to step `i`, stopping a play under way. */
  function go(i) {
    playing = false;
    clearTimeout(timer);
    at = Math.max(0, Math.min(STEPS.length - 1, i));
    draw();
  }

  function draw() {
    NODES.forEach((node, i) => {
      const row = rows[i];
      const there = node.step <= at;
      row.classList.toggle('there', there);
      row.classList.toggle('on', stepsOf(node).includes(at));
      row.setAttribute('aria-label', `${node.name}, ${node.type}${there ? '' : ', not made yet'}`);
      const notes = Object.entries(node.notes).filter(([step]) => Number(step) <= at);
      // A note to come takes its room already, unseen, so that the rows stay where they are.
      row.lastChild.textContent = notes.at(-1)?.[1] ?? Object.values(node.notes)[0] ?? '';
      row.lastChild.classList.toggle('waiting', !there || !notes.length);
    });
    picture.classList.toggle('faces', at >= 8);
    picture.classList.toggle('named', at >= 9);
    const [command, says] = STEPS[at];
    caption.innerHTML = `${at + 1} of ${STEPS.length}. <code>${command}</code> ${says}`;
    numbers.forEach((button, i) => (i === at ? button.setAttribute('aria-current', 'step') : button.removeAttribute('aria-current')));
    back.disabled = at === 0;
    play.textContent = playing ? 'Pause' : at === STEPS.length - 1 ? 'Again' : 'Play';
  }

  function run() {
    playing = true;
    if (at === STEPS.length - 1) at = 0;
    draw();
    const tick = () => {
      at++;
      if (at === STEPS.length - 1) playing = false;
      draw();
      if (playing) timer = setTimeout(tick, still ? 5000 : 3400);
    };
    timer = setTimeout(tick, 1200);
  }

  body.append(
    h(
      'div',
      { class: 'photo-top' },
      picture,
      h('div', { class: 'photo-says' }, caption, h('div', { class: 'chips' }, back, play, next), h('div', { class: 'chips' }, numbers)),
    ),
    h('div', { class: 'nodes' }, rows),
  );
  draw();
}

const figure = document.getElementById('photo');
if (figure) {
  try {
    const body = h('div', { class: 'demo-body' });
    photo(body);
    figure.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

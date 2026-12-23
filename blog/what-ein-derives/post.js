/**
 * The post's figure, drawn into its <figure class="demo" id="graph"> in the Markdown, in the page's
 * colours: the pipelines that follow one photo or one video, a column a wave, stepped through. A
 * chosen pipeline shows the fact that starts it, its command and what it writes, and the lines to
 * what it waits on and what waits on it. It replaces the figure's fallback text.
 */

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SVG = 'http://www.w3.org/2000/svg';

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

const BOTH = ['photo', 'video'];

/**
 * Each pipeline: the wave it starts in, which files it follows, the module that owns it, the
 * pipelines whose facts it starts on, that fact, its commands, and what it writes.
 */
const PIPELINES = [
  ['media-ingest', 0, BOTH, 'media', [], 'media.file.discovered', 'exif-extract', 'metadata/exif, and the type, size and codec on the file'],
  ['media-interpret', 1, BOTH, 'archive', ['media-ingest'], 'media.metadata.extracted', 'exif-interpret', 'the capture time on the file, and position'],
  ['media-stills', 1, BOTH, 'media', ['media-ingest'], 'media.metadata.extracted', 'generate-derivatives', {
    photo: 'thumbnails/ in five sizes',
    video: 'thumbnails/: poster pictures and the hover clip',
  }],
  [
    'media-transcode',
    1,
    ['video'],
    'media',
    ['media-ingest'],
    'media.metadata.extracted',
    'generate-derivatives, detect-chapters',
    'a 1080p AV1 video, the storyboard and metadata/chapters',
  ],
  ['media-embed-picture', 1, BOTH, 'media', ['media-ingest'], 'media.metadata.extracted', 'embed-picture', {
    photo: 'metadata/picture, one vector',
    video: 'metadata/picture, a vector per keyframe',
  }],
  ['media-fingerprint', 1, BOTH, 'media', ['media-ingest'], 'media.metadata.extracted', 'compute-fingerprint', {
    photo: 'metadata/sscd-image',
    video: 'metadata/sscd-video-keyframe-…',
  }],
  ['media-ocr', 1, ['photo'], 'media', ['media-ingest'], 'media.metadata.extracted', 'read-text', 'the text in the picture, when there is some'],
  ['media-transcribe', 1, ['video'], 'media', ['media-ingest'], 'media.metadata.extracted', 'transcribe-file', 'metadata/transcript, and its text vectors'],
  ['media-faces', 2, ['photo'], 'archive', ['media-interpret'], 'media.metadata.interpreted', 'detect-faces', 'a region per face, with its crop and vector'],
  ['media-video-faces', 2, ['video'], 'archive', ['media-interpret'], 'media.metadata.interpreted', 'detect-faces', 'a region per person seen, with when they are on screen'],
  ['media-camera', 2, BOTH, 'archive', ['media-interpret'], 'media.metadata.interpreted', 'camera-link', 'the camera softlink'],
  ['media-geocode', 2, BOTH, 'archive', ['media-interpret'], 'media.position.available', 'geocode-position', 'the address, on position'],
  ['location-link-point', 2, BOTH, 'archive', ['media-interpret'], 'location.point.changed', 'location-link-media', 'the location softlink'],
  ['media-weather', 2, BOTH, 'archive', ['media-interpret'], 'location.point.changed', 'weather-photo', 'the weather, on position'],
  ['media-voiceprint', 2, ['video'], 'archive', ['media-transcribe'], 'media.transcript.generated', 'voiceprint-file', 'the voices, each with a voiceprint'],
  ['media-face-assign', 3, ['photo'], 'archive', ['media-faces'], 'media.face.detected', 'assign-faces', 'personId on each face'],
  ['media-face-assign', 3, ['video'], 'archive', ['media-video-faces'], 'media.face.detected', 'assign-faces', 'personId on each face'],
  ['media-speaker-assign', 3, ['video'], 'archive', ['media-voiceprint'], 'media.speakers.detected', 'assign-speakers', 'personId on each voice'],
  [
    'media-speaker-faces',
    3,
    ['video'],
    'archive',
    ['media-video-faces', 'media-voiceprint'],
    'media.faces.completed',
    'see-speakers, assign-speakers',
    'which face on screen speaks with which voice',
  ],
].map(([name, wave, kinds, module, after, fact, commands, writes]) => ({ name, wave, kinds, module, after, fact, commands, writes }));

const WAVES = {
  photo: [
    'The photo is a file node with nothing beneath it. <strong>media-ingest</strong> reads its metadata, and everything else waits for that.',
    'The metadata is read. Five pipelines start on that one fact and run side by side.',
    'The Archive now knows when and where. The pipelines for faces, the camera, the address, the place and the weather start.',
    'Each face that was found is assigned to a person separately.',
  ],
  video: [
    'The video is a file node with nothing beneath it. <strong>media-ingest</strong> reads its metadata, and everything else waits for that.',
    'The metadata is read. The pipelines for a playable copy, a transcript and the rest start side by side.',
    'Faces and places need the date and position. The voices need the transcript.',
    'Faces and voices are assigned to people, and each voice is tied to the face seen speaking.',
  ],
};

function graph(body) {
  let kind = 'photo';
  let wave = 0;
  let chosen;
  let timer;
  let playing = false;
  let boxes = new Map();

  const lines = document.createElementNS(SVG, 'svg');
  lines.setAttribute('class', 'edges');
  lines.setAttribute('aria-hidden', 'true');
  const columns = h('div', { class: 'waves' });
  const canvas = h('div', { class: 'canvas' }, lines, columns);
  const caption = h('p', { class: 'wave-says', 'aria-live': 'polite' });
  const detail = h('dl', { class: 'detail' });
  const kinds = ['photo', 'video'].map((name) => h('button', { type: 'button', onclick: () => pick(name) }, name === 'photo' ? 'Photo' : 'Video'));
  const back = h('button', { type: 'button', onclick: () => go(wave - 1) }, 'Back');
  const play = h('button', { type: 'button', onclick: () => (playing ? go(wave) : run()) }, 'Play');
  const next = h('button', { type: 'button', onclick: () => go(wave === last() ? 0 : wave + 1) }, 'Step');

  const shown = () => PIPELINES.filter((p) => p.kinds.includes(kind));
  const last = () => WAVES[kind].length - 1;

  function pick(name) {
    kind = name;
    chosen = undefined;
    build();
    go(0);
  }

  function choose(p) {
    stop();
    chosen = p;
    wave = p.wave;
    draw();
  }

  function stop() {
    playing = false;
    clearTimeout(timer);
  }

  function go(i) {
    stop();
    wave = Math.max(0, Math.min(last(), i));
    chosen = undefined;
    draw();
  }

  function run() {
    playing = true;
    chosen = undefined;
    if (wave === last()) wave = 0;
    draw();
    const tick = () => {
      wave++;
      if (wave === last()) playing = false;
      draw();
      if (playing) timer = setTimeout(tick, still ? 4500 : 2800);
    };
    timer = setTimeout(tick, 1400);
  }

  function build() {
    boxes = new Map();
    columns.replaceChildren(
      ...WAVES[kind].map((_, i) =>
        h(
          'div',
          { class: 'wave' },
          shown().filter((p) => p.wave === i).map((p) => {
            const box = h('button', { type: 'button', class: `pipeline ${p.module}`, onclick: () => choose(p) }, p.name);
            boxes.set(p.name, box);
            return box;
          }),
        )
      ),
    );
  }

  function draw() {
    const all = shown();
    // The chosen pipeline, or the whole wave the step is at.
    const lit = chosen ? [chosen] : all.filter((p) => p.wave === wave);
    for (const p of all) {
      const box = boxes.get(p.name);
      const near = chosen && (chosen.after.includes(p.name) || p.after.includes(chosen.name));
      box.classList.toggle('there', p.wave <= wave);
      box.classList.toggle('on', lit.includes(p));
      box.classList.toggle('near', Boolean(near));
      box.setAttribute('aria-pressed', String(p === chosen));
    }
    caption.innerHTML = `${wave + 1} of ${last() + 1}. ${WAVES[kind][wave]}`;
    if (chosen) {
      const writes = typeof chosen.writes === 'string' ? chosen.writes : chosen.writes[kind];
      detail.replaceChildren(
        ...[
          ['Pipeline', `${chosen.name}, of the ${chosen.module === 'media' ? 'Media' : 'Archive'} module`],
          ['Starts on', chosen.fact],
          ['Runs', chosen.commands],
          ['Writes', writes],
        ].flatMap(([term, text]) => [h('dt', {}, term), h('dd', {}, text)]),
      );
    } else {
      detail.replaceChildren(h('dt', {}, 'Tip'), h('dd', {}, 'Choose a box to see what starts it and what it writes.'));
    }
    kinds.forEach((button) => button.setAttribute('aria-pressed', String(button.textContent.toLowerCase() === kind)));
    back.disabled = wave === 0;
    play.textContent = playing ? 'Pause' : wave === last() ? 'Again' : 'Play';
    drawLines();
  }

  /** The lines from each pipeline to those that start on its facts, up to the step shown. */
  function drawLines() {
    const frame = canvas.getBoundingClientRect();
    const paths = [];
    for (const p of shown()) {
      if (p.wave > wave) continue;
      for (const name of p.after) {
        const from = boxes.get(name).getBoundingClientRect();
        const to = boxes.get(p.name).getBoundingClientRect();
        const x1 = from.right - frame.left;
        const y1 = from.top + from.height / 2 - frame.top;
        const x2 = to.left - frame.left;
        const y2 = to.top + to.height / 2 - frame.top;
        const path = document.createElementNS(SVG, 'path');
        path.setAttribute('d', `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`);
        if (chosen ? p === chosen || name === chosen.name : p.wave === wave) path.setAttribute('class', 'on');
        paths.push(path);
      }
    }
    paths.sort((a, b) => a.classList.length - b.classList.length);
    lines.replaceChildren(...paths);
  }

  body.append(
    h('div', { class: 'chips' }, h('span', { class: 'chips' }, kinds), h('span', { class: 'chips' }, back, play, next)),
    caption,
    canvas,
    detail,
    h('p', { class: 'legend' }, h('span', { class: 'key media' }), 'Media module', h('span', { class: 'key archive' }), 'Archive module'),
  );
  build();
  draw();
  new ResizeObserver(drawLines).observe(canvas);
}

const figure = document.getElementById('graph');
if (figure) {
  try {
    const body = h('div', { class: 'demo-body' });
    figure.querySelector('.demo-fallback')?.replaceWith(body);
    graph(body);
  } catch (error) {
    console.error(error);
  }
}

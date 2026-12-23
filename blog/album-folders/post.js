/**
 * The post's figure, drawn into its <figure class="demo" id="folders"> in the Markdown, in the page's
 * colours (blog.css): two albums in EiN beside their folders on disk, changed one step at a time. A
 * file chosen on either side lights up every name it has. It replaces the figure's fallback text.
 */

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

/** A folder or album row, and a file row; `file` names the bytes, so two rows with one `file` are one file. */
const album = (depth, name, note) => ({ depth, name, note });
const file = (depth, name, id, note) => ({ depth, name, file: id, note });

const CORNWALL = [album(0, 'cornwall-1968/'), file(1, 'beach.jpg', 'beach'), file(1, 'harbour.jpg', 'harbour')];
const SAILING = [album(0, 'sailing-2025/'), file(1, 'IMG_0660.HEIC', '660'), file(1, 'IMG_0661.HEIC', '661')];
const ADDED = file(2, 'IMG_0660.HEIC', '660', '→ link');
const moved = (...files) => [album(0, 'summers/'), album(1, 'cornwall-1968/'), ...files];
const inSummers = (row) => ({ ...row, depth: 2 });
const [beach, harbour] = CORNWALL.slice(1).map(inSummers);

/** Each step: its command, what it does, and the two trees after it. */
const STEPS = [
  {
    command: 'album-folders sync',
    says: 'There are two albums, and each has a folder. Every file in a folder is another name for the original.',
    ein: [...CORNWALL, ...SAILING],
    disk: [...CORNWALL, ...SAILING],
  },
  {
    command: 'album add cornwall-1968 sailing-2025/IMG_0660.HEIC',
    says: 'In EiN the second album holds a <strong>softlink</strong>. On disk it holds a real file: a second hard link to the same bytes. Choose the file to see both names.',
    ein: [...CORNWALL, { ...ADDED, depth: 1 }, ...SAILING],
    disk: [...CORNWALL, file(1, 'IMG_0660.HEIC', '660'), ...SAILING],
  },
  {
    command: 'mv cornwall-1968 summers/',
    says: 'The album moves into a folder of albums, and its folder on disk <strong>follows</strong>. No bytes are copied.',
    ein: [...moved(beach, harbour, ADDED), ...SAILING],
    disk: [...moved(beach, harbour, file(2, 'IMG_0660.HEIC', '660')), ...SAILING],
  },
  {
    command: 'chmod 700 sailing-2025',
    says: 'The album is now <strong>private</strong> in EiN. The folders do not change: anyone who can read them still sees the album.',
    ein: [...moved(beach, harbour, ADDED), { ...SAILING[0], note: 'private' }, ...SAILING.slice(1)],
    disk: [...moved(beach, harbour, file(2, 'IMG_0660.HEIC', '660')), ...SAILING],
  },
  {
    command: 'access-set --hide summers/cornwall-1968/harbour.jpg',
    says: 'A <strong>hidden</strong> photo leaves the folders at the next comparison of its album, within the hour at the latest.',
    ein: [...moved(beach, { ...harbour, note: 'hidden' }, ADDED), { ...SAILING[0], note: 'private' }, ...SAILING.slice(1)],
    disk: [...moved(beach, file(2, 'IMG_0660.HEIC', '660')), ...SAILING],
  },
  {
    command: 'rm sailing-2025/IMG_0660.HEIC',
    says: 'The original is deleted. Both names leave the folders, and only then is its space free. The link in the other album points to nothing.',
    ein: [...moved(beach, { ...harbour, note: 'hidden' }, { ...ADDED, file: undefined, note: '→ gone' }), { ...SAILING[0], note: 'private' }, SAILING[2]],
    disk: [...moved(beach), SAILING[0], SAILING[2]],
  },
];

function folders(body) {
  let at = 0;
  let chosen;

  const caption = h('p', { class: 'folders-step', 'aria-live': 'polite' });
  const command = h('code', { class: 'folders-command' });
  const back = h('button', { type: 'button', onclick: () => go(at - 1) }, 'Back');
  const next = h('button', { type: 'button', onclick: () => go(at === STEPS.length - 1 ? 0 : at + 1) }, 'Step');
  const numbers = STEPS.map((step, i) =>
    h('button', { type: 'button', class: 'step-number', 'aria-label': `Step ${i + 1}, ${step.command}`, onclick: () => go(i) }, String(i + 1))
  );
  const names = h('p', { class: 'folders-names', 'aria-live': 'polite' });
  const panes = { ein: h('div', { class: 'pane' }), disk: h('div', { class: 'pane' }) };

  function go(i) {
    at = Math.max(0, Math.min(STEPS.length - 1, i));
    draw();
  }

  function choose(id) {
    chosen = chosen === id ? undefined : id;
    draw();
  }

  /** The rows of one side, the folders as text and the files as buttons. */
  function rows(list) {
    return list.map((row) => {
      const attrs = { class: row.name.endsWith('/') ? 'row' : 'row gone', style: `--depth: ${row.depth}` };
      const content = [h('span', { class: 'row-name' }, row.name), row.note && h('span', { class: 'row-note' }, row.note)];
      // A folder, or a link with nothing behind it.
      if (!row.file) return h('div', attrs, content);
      const on = row.file === chosen;
      return h('button', { ...attrs, type: 'button', class: on ? 'row file on' : 'row file', 'aria-pressed': String(on), onclick: () => choose(row.file) }, content);
    });
  }

  function draw() {
    const step = STEPS[at];
    // Redrawing replaces the rows, so the one with the focus gets it again.
    const focused = [...body.querySelectorAll('button.row')].indexOf(document.activeElement);
    panes.ein.replaceChildren(h('p', { class: 'pane-title' }, '/archive/albums'), ...rows(step.ein));
    panes.disk.replaceChildren(h('p', { class: 'pane-title' }, 'files/albums'), ...rows(step.disk));
    if (focused >= 0) body.querySelectorAll('button.row')[focused]?.focus();
    command.textContent = step.command;
    caption.innerHTML = `${at + 1} of ${STEPS.length}. ${step.says}`;
    const count = step.disk.filter((row) => row.file && row.file === chosen).length;
    names.textContent = chosen === undefined
      ? 'Choose a file to see its names.'
      : count === 0
      ? 'This file has no name in the folders.'
      : `This file has ${count === 1 ? 'one name' : `${count} names`} in the folders.`;
    numbers.forEach((button, i) => (i === at ? button.setAttribute('aria-current', 'step') : button.removeAttribute('aria-current')));
    back.disabled = at === 0;
    next.textContent = at === STEPS.length - 1 ? 'Again' : 'Step';
  }

  body.append(
    h('div', { class: 'chips' }, back, next, numbers),
    command,
    caption,
    h('div', { class: 'panes' }, panes.ein, panes.disk),
    names,
  );
  draw();
}

const figure = document.getElementById('folders');
if (figure) {
  try {
    const body = h('div', { class: 'demo-body' });
    folders(body);
    figure.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

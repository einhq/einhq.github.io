/**
 * The post's figure, drawn into its <figure class="demo" id="tree"> in the Markdown, in the page's
 * colours (blog.css): a small tree of nodes in EiN, and what OpenSSH's `sftp` prints for the one
 * chosen, signed in as one of two accounts. It replaces the figure's fallback text.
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

const HELEN = 1006;
const FAMILY = 1008;
const USERS = { helen: 'Helen', sam: 'Sam' };

/**
 * The nodes in the order they are drawn. `path` is the node's own and `sftp` the one SFTP has for
 * it, both within /archive/albums; `line` is the start of its line in a listing.
 */
const NODES = [
  {
    path: '',
    sftp: '',
    name: '/archive/albums/',
    type: 'directory',
    says: 'A folder of albums, open to everyone. Each account gets <strong>the albums it may read</strong>.',
  },
  {
    path: 'cornwall-1968',
    name: 'cornwall-1968/',
    type: 'album',
    note: 'helen, family',
    mode: 'drwxr-x---',
    gid: FAMILY,
    size: 0,
    says: 'The album is a directory. The listing leaves out the photo’s children, so nothing shows that <code>beach.jpg_</code> is there.',
  },
  {
    path: 'cornwall-1968/beach.jpg',
    name: 'beach.jpg',
    type: 'file',
    mode: '-rwxr-x---',
    gid: FAMILY,
    size: 2481153,
    says: 'For SFTP, the photo is only <strong>a file</strong>. You need another name to reach the nodes in it.',
  },
  {
    path: 'cornwall-1968/beach.jpg/metadata',
    sftp: 'cornwall-1968/beach.jpg_/metadata',
    name: 'metadata/',
    type: 'directory',
    mode: 'drwxr-xr-x',
    gid: FAMILY,
    size: 0,
    says: 'You reach them through the <strong>shadow directory</strong>: the photo’s name with <code>_</code> added. You have to type its name, and it is read-only.',
  },
  {
    path: 'cornwall-1968/beach.jpg/metadata/exif',
    sftp: 'cornwall-1968/beach.jpg_/metadata/exif',
    name: 'exif',
    type: 'file',
    mode: '-rw-r-----',
    gid: FAMILY,
    size: 1874,
    says: 'Below the shadow directory everything has its usual name, and can be downloaded.',
  },
  {
    path: 'cornwall-1968/cover',
    name: 'cover',
    type: 'softlink',
    note: '→ beach.jpg',
    mode: 'lrwxr-x---',
    gid: FAMILY,
    size: 0,
    target: 'cornwall-1968/beach.jpg',
    says: 'The album lists a <strong>symbolic link</strong>. Its line starts with <code>l</code>. <code>ls</code> of the link itself follows it to the photo.',
  },
  {
    path: 'cornwall-1968/harbour.jpg',
    name: 'harbour.jpg',
    type: 'file',
    mode: '-rw-r-----',
    gid: FAMILY,
    size: 1930412,
    says: 'A file without children has no shadow directory.',
  },
  {
    path: 'surprise-party',
    name: 'surprise-party/',
    type: 'album',
    note: 'helen only',
    mode: 'drwx------',
    gid: HELEN,
    size: 0,
    private: true,
    says: 'Helen owns the album, so she gets its list.',
  },
  { path: 'surprise-party/guests.txt', name: 'guests.txt', type: 'file', mode: '-rw-r-----', gid: HELEN, size: 212, private: true, says: 'Helen reads it as any other file.' },
];

const parentOf = (path) => path.slice(0, Math.max(0, path.lastIndexOf('/')));
const depthOf = (path) => (path === '' ? 0 : path.split('/').length);
const sftpPath = (node) => node.sftp ?? node.path;
const mayRead = (user, node) => user === 'helen' || !node.private;

/** What `sftp` prints for `ls -l` of `node`, as the account `user`. */
function answer(user, node) {
  const path = sftpPath(node);
  if (!mayRead(user, node)) return [`Can't ls: "/archive/albums/${path}" not found`];
  if (node.type === 'file' || node.type === 'softlink') {
    const { mode, gid, size } = node.target ? NODES.find((other) => other.path === node.target) : node;
    return [`${mode}    ? ${HELEN}     ${gid}     ${String(size).padStart(8)} Dec 22 11:57 ${path}`];
  }
  return NODES
    .filter((child) => child.path !== '' && parentOf(child.path) === node.path && mayRead(user, child))
    .map((child) => `${child.mode}   1 ${HELEN} ${child.gid} ${child.size} Dec 22, 2026 ${child.name.replace('/', '')}`);
}

function tree(body) {
  let user = 'sam';
  let chosen = NODES[0];

  const users = Object.entries(USERS).map(([id, name]) =>
    h('button', {
      type: 'button',
      onclick: () => {
        user = id;
        draw();
      },
    }, `Sign in as ${name}`)
  );
  const rows = NODES.map((node) =>
    h(
      'button',
      {
        type: 'button',
        class: `row ${node.type}`,
        style: `--depth: ${depthOf(node.path)}`,
        onclick: () => {
          chosen = node;
          draw();
        },
      },
      h('span', {}, node.name),
      node.note && h('span', { class: 'row-note' }, node.note),
    )
  );
  const prompt = h('pre', { class: 'sftp-output', tabindex: '0', 'aria-live': 'polite', 'aria-label': 'What sftp prints' });
  const caption = h('p', { class: 'tree-says', 'aria-live': 'polite' });

  function draw() {
    users.forEach((button, i) => button.setAttribute('aria-pressed', String(Object.keys(USERS)[i] === user)));
    rows.forEach((row, i) => {
      row.setAttribute('aria-pressed', String(NODES[i] === chosen));
      row.classList.toggle('unseen', !mayRead(user, NODES[i]));
    });
    const command = `ls -l ${sftpPath(chosen)}`.trim();
    prompt.textContent = [`$ sftp -P 2222 ${user}@ein.example`, 'sftp> cd /archive/albums', `sftp> ${command}`, ...answer(user, chosen)].join('\n');
    caption.innerHTML = mayRead(user, chosen) ? chosen.says : 'Sam may not read this. The answer is the same as for a name that <strong>does not exist</strong>.';
  }

  body.append(
    h('div', { class: 'chips' }, users),
    h(
      'div',
      { class: 'panes' },
      h('div', { class: 'pane' }, h('p', { class: 'pane-title' }, 'Nodes in EiN'), rows),
      h('div', { class: 'pane' }, h('p', { class: 'pane-title' }, 'Over SFTP'), prompt),
    ),
    caption,
  );
  draw();
}

const figure = document.getElementById('tree');
if (figure) {
  try {
    const body = h('div', { class: 'demo-body' });
    tree(body);
    figure.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

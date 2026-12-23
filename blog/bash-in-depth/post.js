/**
 * The post's figures, each drawn into its <figure class="demo" id="…"> in the Markdown, in the
 * page's colours (blog.css), so they read light or dark:
 *
 *   #parse      a line of bash, parsed by @ein/bash-parser into its tree
 *   #expand     one word, expanded in bash's order, a step at a time
 *   #pipeline   a pipeline run by @ein/bash-executor over small pipes, stepped through
 *
 * All three run the real parser and executor (bash.js), over the small host in host.js.
 */
import { braceExpand, parse } from './bash.js';
import { createShell, TREE } from './host.js';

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

/** Mount a figure: `draw` fills the figure, whose fallback it replaces; a failure leaves the fallback. */
async function figure(id, draw) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    const body = h('div', { class: 'demo-body' });
    await draw(body);
    el.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

const chips = (lines, pick, label = (line) => line) =>
  h('div', { class: 'chips' }, lines.map((line) => h('button', { type: 'button', onclick: () => pick(line) }, label(line))));

// --- #parse: a script, as the parser sees it ---

const LINES = [
  'echo "${name:-you}, $((n * 2)) of $(ls | wc -l)"',
  'echo $((ls); echo)',
  'case $f in (*.jpg|*.png) echo picture;& *) echo file;; esac',
  'cat <<EOF | wc -l\nHome is $HOME\nEOF',
  '[[ $f == *.jpg && -f $f ]]',
  'for ((i = 0; i < 3; i++)); do echo $i; done',
  'x=$(case a in a) echo ")";; esac)',
];

/** An AST node as a tree of <details>, each named by its type and what it says. */
function tree(node, key) {
  if (Array.isArray(node)) return node.map((child) => tree(child, key));
  if (!node || typeof node !== 'object') return h('span', {}, String(node));
  const children = Object.entries(node).filter(([k, v]) => k !== 'loc' && k !== 'type' && v && typeof v === 'object');
  const said = [node.text, node.op?.text ?? node.op, node.operator, node.parameter, node.name?.text, node.name, node.value, node.command, node.expression].find(
    (value) => typeof value === 'string' || typeof value === 'number',
  );
  const head = h(
    'summary',
    {},
    key ? h('span', { class: 'ast-key' }, `${key} `) : null,
    h('span', { class: 'ast-type' }, node.type ?? (key === 'heredoc' ? 'HereDocument' : '')),
    said !== undefined ? h('code', {}, String(said)) : key === 'heredoc' ? h('code', {}, node.body) : null,
  );
  if (!children.length) return h('div', { class: 'ast-leaf' }, [...head.childNodes]);
  return h('details', { open: true }, head, h('div', { class: 'ast-kids' }, children.flatMap(([k, v]) => tree(v, k))));
}

figure('parse', (body) => {
  const input = h('textarea', { rows: 3, spellcheck: 'false', 'aria-label': 'A script' });
  input.value = LINES[0];
  const out = h('div', { class: 'ast', 'aria-live': 'polite' });
  const show = () => {
    try {
      out.replaceChildren(tree(parse(input.value)));
    } catch (error) {
      out.replaceChildren(h('p', { class: 'ast-error' }, error instanceof Error ? error.message : String(error)));
    }
  };
  body.append(input, chips(LINES, (line) => ((input.value = line), show()), (line) => line.split('\n')[0]), out);
  input.addEventListener('input', show);
  show();
});

// --- #expand: one word, in bash's order ---

const SETUP = "name=holiday.jpg n=2 dir=/home/maja/scans list='one two'";

const WORDS = [
  '~/photos/{2025,2026}/*.jpg',
  '${name%.jpg}-$((n+1)).{png,webp}',
  '$dir/*',
  '"$dir"/*.pdf',
  '$list"$list"',
  '$(echo a:b:c)',
];

const STEPS = [
  ['As written', 'One word of a command, quotes and all.'],
  ['Braces', 'Brace expansion comes first. It works on the text alone, and can turn one word into several. Variables are not expanded yet.'],
  [
    'Substitutions',
    'Tilde, parameters, arithmetic and commands, left to right. Quotes are removed. EiN remembers which characters came from an expansion and which were quoted.',
  ],
  ['Fields', 'The result of an unquoted expansion is split at the characters of IFS. Quoted text and literal text are never split.'],
  ['Pathnames', 'Each field that is a pattern is replaced by the names that it matches, sorted. Quoted text matches only itself. A pattern that matches nothing stays.'],
];

/** The word at each step, each step a list of words, from the executor itself. */
async function expand(word, ifs) {
  let taken = [];
  const shell = createShell({ commands: { __take: (_io, args) => void (taken = args) } });
  const take = async (script) => {
    taken = [];
    await shell.run(script);
    const said = await shell.output('2');
    if (said) throw new Error(said.trim());
    return taken;
  };
  const quoted = `'${ifs.replaceAll("'", `'\\''`)}'`;
  const setup = `${SETUP}; IFS=${quoted}`;

  const braced = braceExpand(word);
  for (const part of braced) {
    const { commands } = parse(`__take ${part}`);
    const plain = commands.length === 1 && commands[0].type === 'Command' && commands[0].suffix?.length === 1 && commands[0].suffix[0].type === 'Word';
    if (!plain) throw new Error('That is not one word. Quote its spaces and operators.');
  }

  const substituted = [];
  // An assignment expands a word without splitting it or matching it against names
  for (const part of braced) substituted.push(...await take(`${setup}; __x=${part}; __take "$__x"`));
  const fields = await take(`${setup}; set -f; __take ${word}`);
  const paths = await take(`${setup}; set +f; __take ${word}`);
  return [[word], braced, substituted, fields, paths];
}

/** Back, the steps by name, and forward. */
function stepper(names, show) {
  let at = 0;
  const back = h('button', { type: 'button', onclick: () => go(at - 1) }, '← Back');
  const forward = h('button', { type: 'button', onclick: () => go(at + 1) }, 'Forward →');
  const tabs = names.map((name, i) => h('button', { type: 'button', role: 'tab', onclick: () => go(i) }, `${i + 1}. ${name}`));
  function go(to) {
    at = Math.max(0, Math.min(names.length - 1, to));
    back.disabled = at === 0;
    forward.disabled = at === names.length - 1;
    tabs.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === at)));
    show(at);
  }
  return { el: [h('div', { class: 'tabs', role: 'tablist' }, tabs), h('div', { class: 'chips' }, back, forward)], go };
}

figure('expand', async (body) => {
  const input = h('input', { type: 'text', spellcheck: 'false', 'aria-label': 'A word' });
  const ifs = h(
    'select',
    { 'aria-label': 'IFS' },
    h('option', { value: ' \t\n' }, 'space, tab, newline'),
    h('option', { value: ':' }, ':'),
    h('option', { value: '' }, 'empty'),
  );
  const words = h('div', { class: 'words', 'aria-live': 'polite' });
  const says = h('p', { class: 'step-says' });
  let results = [];
  let error = '';
  let at = 0;
  let run = 0;

  const steps = stepper(STEPS.map(([name]) => name), (i) => {
    at = i;
    draw();
  });
  function draw() {
    if (error) {
      words.replaceChildren(h('p', { class: 'ast-error' }, error));
      says.textContent = '';
      return;
    }
    const list = results[at] ?? [];
    words.replaceChildren(
      ...list.map((word) => h('code', { class: 'word' }, word === '' ? '(empty)' : word)),
      h('span', { class: 'count' }, list.length === 1 ? '1 word' : `${list.length} words`),
    );
    says.textContent = STEPS[at][1];
  }
  async function show() {
    const mine = ++run;
    let next = [];
    let failed = '';
    try {
      next = await expand(input.value, ifs.value);
    } catch (e) {
      failed = e instanceof Error ? e.message : String(e);
    }
    if (mine !== run) return;
    results = next;
    error = failed;
    draw();
  }

  input.value = WORDS[0];
  input.addEventListener('input', show);
  ifs.addEventListener('change', show);
  const files = Object.entries(TREE).filter(([dir]) => dir.startsWith('/home/maja')).map(([dir, names]) => `${dir.replace('/home/maja', '~')}/  ${names.join('   ')}`);
  body.append(
    h('label', { class: 'demo-row' }, h('span', {}, 'Word'), input),
    chips(WORDS, (word) => {
      input.value = word;
      steps.go(0);
      show();
    }),
    h('label', { class: 'demo-row' }, h('span', {}, 'IFS'), ifs),
    h('details', { class: 'setup' }, h('summary', {}, 'The variables and files it runs over'), h('pre', {}, `${SETUP}\n\n${files.join('\n')}`)),
    ...steps.el,
    words,
    says,
  );
  await show();
  steps.go(0);
});

// --- #pipeline: stages at once, pipes that fill ---

const PIPELINES = [
  'seq 1 100 | head -n 3',
  'seq 8 | tr 1-8 a-h | wc -l',
  'yes | head -n 2',
  'seq 4 | while read n; do echo "<$n>"; done',
];

/** The external commands the pipelines use. Each works a line or a few bytes at a time. */
const COMMANDS = {
  async seq(io, [from, to]) {
    const [first, last] = to === undefined ? [1, Number(from)] : [Number(from), Number(to)];
    for (let i = first; i <= last; i++) await io.write(`${i}\n`);
  },
  async yes(io) {
    for (;;) await io.write('y\n');
  },
  async head(io, [, count]) {
    for (let i = 0; i < Number(count); i++) {
      const line = await io.readLine();
      if (line === undefined) break;
      await io.write(`${line}\n`);
    }
  },
  async tr(io, [from, to]) {
    const range = (spec) => {
      const [a, , b] = spec;
      return Array.from({ length: b.charCodeAt(0) - a.charCodeAt(0) + 1 }, (_, i) => String.fromCharCode(a.charCodeAt(0) + i));
    };
    const [a, b] = [range(from), range(to)];
    for (let part; (part = await io.read(4));) await io.write([...part].map((c) => b[a.indexOf(c)] ?? c).join(''));
  },
  async wc(io) {
    let lines = 0;
    for (let part; (part = await io.read(4));) lines += part.split('\n').length - 1;
    await io.write(`${lines}\n`);
  },
};

const LIMIT = 600;

/** The stages' own text, split at the `|` of the line. */
const stagesOf = (line) => line.split(' | ');

/** Run `line` over pipes of `capacity` bytes, keeping what there is to see after every step. */
async function record(line, capacity) {
  const stages = stagesOf(line);
  const pipes = [];
  const frames = [];
  const gone = new Set();
  let output = '';
  const snap = (says, stage, pipe) => {
    if (frames.length >= LIMIT) return;
    frames.push({
      says,
      stage,
      pipe,
      output,
      pipes: pipes.map((p) => ({ ...p, held: shell.held.get(p.name) ?? '' })),
      gone: new Set(gone),
    });
  };
  const show = (text) => JSON.stringify(text).slice(1, -1);

  const shell = createShell({
    capacity,
    commands: COMMANDS,
    trace(event) {
      const k = pipes.findIndex((p) => p.name === event.pipe);
      if (event.type === 'open') return void pipes.push({ name: event.pipe, closed: false, unread: false });
      // The shell's own stdout: what the last stage writes
      if (event.pipe === '1' && event.type === 'write') {
        output += event.text;
        return snap(`${stages.at(-1)} writes ${show(event.text)} out of the pipeline.`, stages.length - 1);
      }
      if (k < 0) return;
      const [left, right] = [stages[k], stages[k + 1]];
      if (event.type === 'write') snap(`${left} writes ${show(event.text)}`, k, k);
      else if (event.type === 'read') snap(`${right} reads ${show(event.text)}`, k + 1, k);
      else if (event.type === 'full') snap(`The pipe is full: ${left} waits for ${right} to read.`, k, k);
      else if (event.type === 'close') {
        pipes[k].closed = true;
        gone.add(k);
        snap(
          pipes[k].unread
            ? `${left} has ended: it wrote to a pipe nothing reads.`
            : `${left} has ended. Its end of the pipe closes, and ${right} finds the end of its input once the pipe is empty.`,
          k,
          k,
        );
      } else if (event.type === 'closeRead') {
        pipes[k].unread = true;
        gone.add(k + 1);
        snap(gone.has(k) ? `${right} has ended, and nothing reads the pipe.` : `${right} has ended. Nothing reads the pipe: the next write to it ends ${left}.`, k + 1, k);
      }
    },
  });

  snap(`All stages start at once, with a pipe between each stage and the next. Each pipe holds ${capacity} bytes.`);
  let statuses = [];
  COMMANDS.__take = (_io, args) => void (statuses = args);
  await shell.run(`${line}; __take \${PIPESTATUS[@]}`);
  stages.forEach((_, i) => gone.add(i));
  snap(`All stages have ended. PIPESTATUS is (${statuses.join(' ')}). Status 141 means that a stage wrote to a pipe that nobody read, as when SIGPIPE ends one in bash.`);
  return { stages, frames };
}

figure('pipeline', async (body) => {
  let line = PIPELINES[0];
  const size = h('select', { 'aria-label': 'Pipe size' }, [4, 8, 16, 64].map((n) => h('option', { value: n, selected: n === 8 }, `${n} bytes`)));
  const board = h('div', { class: 'pipeline' });
  const says = h('p', { class: 'step-says', 'aria-live': 'polite' });
  const range = h('input', { type: 'range', min: 0, value: 0, 'aria-label': 'Step' });
  const where = h('span', { class: 'count' });
  const back = h('button', { type: 'button', onclick: () => go(at - 1) }, '← Back');
  const forward = h('button', { type: 'button', onclick: () => go(at + 1) }, 'Forward →');
  const play = h('button', { type: 'button', onclick: () => (timer ? stop() : start()) }, 'Play');
  let trace;
  let at = 0;
  let timer = 0;
  let run = 0;

  function stop() {
    clearInterval(timer);
    timer = 0;
    play.textContent = 'Play';
  }
  function start() {
    if (at === trace.frames.length - 1) go(0);
    play.textContent = 'Pause';
    timer = setInterval(() => (at === trace.frames.length - 1 ? stop() : go(at + 1)), 600);
  }
  /** The next step, after this one and round again, that is this stage's. */
  function next(stage) {
    stop();
    const n = trace.frames.length;
    for (let i = 1; i <= n; i++) if (trace.frames[(at + i) % n].stage === stage) return go((at + i) % n);
  }
  function go(to) {
    at = Math.max(0, Math.min(trace.frames.length - 1, to));
    const frame = trace.frames[at];
    range.value = at;
    where.textContent = `step ${at + 1} of ${trace.frames.length}`;
    back.disabled = at === 0;
    forward.disabled = at === trace.frames.length - 1;
    says.textContent = frame.says;
    const parts = [];
    trace.stages.forEach((stage, i) => {
      const classes = ['stage', frame.stage === i && 'on', frame.gone.has(i) && 'done'].filter(Boolean).join(' ');
      parts.push(h('button', { type: 'button', class: classes, title: 'Go to what it does next', onclick: () => next(i) }, stage));
      if (i === trace.stages.length - 1) return;
      const pipe = frame.pipes[i];
      parts.push(
        h(
          'div',
          { class: ['pipe', frame.pipe === i && 'on', pipe?.unread && 'unread'].filter(Boolean).join(' ') },
          h('div', { class: 'bytes' }, Array.from({ length: Number(size.value) }, (_, j) => h('i', { class: j < (pipe?.held.length ?? 0) ? 'full' : '' }))),
          h('code', {}, pipe?.held ? JSON.stringify(pipe.held).slice(1, -1) : pipe?.unread ? 'no reader' : pipe?.closed ? 'closed' : ' '),
        ),
      );
    });
    board.replaceChildren(...parts, h('pre', { class: 'out' }, frame.output || ' '));
  }
  async function load() {
    stop();
    const mine = ++run;
    const next = await record(line, Number(size.value));
    if (mine !== run) return;
    trace = next;
    range.max = trace.frames.length - 1;
    go(0);
  }

  const picks = chips(PIPELINES, (picked) => ((line = picked), load()));
  size.addEventListener('change', load);
  range.addEventListener('input', () => (stop(), go(Number(range.value))));
  body.append(picks, h('label', { class: 'demo-row' }, h('span', {}, 'Pipe'), size), board, says, range, h('div', { class: 'chips' }, back, forward, play, where));
  await load();
});

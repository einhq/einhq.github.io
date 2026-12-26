/**
 * The post's figure, drawn into its <figure class="demo" id="chat"> in the Markdown, in the page's
 * colours (blog.css), so it reads light or dark: a question to the Assistant about the demo archive,
 * each command it ran with what the command printed, and the answer, step by step. It replaces the
 * figure's fallback text.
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

const QUESTION = 'What did Peggy write on the postcard from Cornwall? How old was Helen when it was sent?';

/**
 * Each step: its name, what it does, the command line it runs, and the part of the command's answer
 * the next step uses, trimmed from what it printed.
 */
const STEPS = [
  {
    name: 'question',
    says: 'The question goes to the model with the time, the page on screen and the tools. The model cannot see the archive. It can only ask for commands.',
  },
  {
    name: 'search',
    says:
      'The model picks <code>search</code> and writes its own words for it. The command runs as the person asking. The first hit is a photo from the album of Cornwall, 1968.',
    line: "search --limit=20 'postcard Cornwall Peggy'",
    out: '"path": "/archive/albums/Cornwall_1968/img20120303_133900582.jpg",\n"score": 1,\n"takenAt": "1968-08-21"',
  },
  {
    name: 'media-details',
    says: 'It asks what EiN knows about that file. The media service read the text on the card when the file arrived. The model never sees the picture.',
    line: 'media-details /archive/albums/Cornwall_1968/img20120303_133900582.jpg',
    out:
      '"content": "Dear Joan, the cottage is\\nours! The boys are in the\\nriver all day and Helen\\nhas read every book in the\\nhouse. Arthur is on the\\nroof with a bucket of tar,\\nsinging. Back on the 30th.\\nLove, Peggy",\n"takenAt": "1968-08-21"',
  },
  {
    name: 'person-info',
    says: 'The card names Helen. The model looks up Helen Okafor to get her date of birth.',
    line: 'person-info /archive/people/Helen_Okafor',
    out: '"name": "Helen Okafor",\n"born": "1958-05-03"',
  },
  {
    name: 'answer',
    says:
      'This time the model runs no command. It calls <code>final_answer</code>. The age is right, but the date when the card was sent is wrong. The model read “Back on the 30th” as the date of the card, but the card is dated 21 August.',
    answer: [
      'Peggy wrote on the postcard: "Dear Joan, the cottage is ours! The boys are in the river all day and Helen has read every book in the house. Arthur is on the roof with a bucket of tar, singing. Back on the 30th. Love, Peggy"',
      'Helen was 10 years old when the postcard was sent (born May 3, 1958, sent August 30, 1968).',
    ],
  },
];

function chat(body) {
  let at = 0;
  let timer;

  const stop = () => {
    clearInterval(timer);
    timer = undefined;
    play.textContent = 'Play';
  };
  const go = (to) => {
    at = Math.max(0, Math.min(STEPS.length - 1, to));
    draw();
  };
  const by = (to) => () => {
    stop();
    go(to());
  };

  const says = h('p', { class: 'chat-step', 'aria-live': 'polite' });
  const back = h('button', { type: 'button', onclick: by(() => at - 1) }, 'Back');
  const next = h('button', { type: 'button', onclick: by(() => at + 1) }, 'Next');
  const play = h('button', {
    type: 'button',
    onclick: () => {
      if (timer) return stop();
      if (at === STEPS.length - 1) go(0);
      play.textContent = 'Pause';
      timer = setInterval(() => {
        go(at + 1);
        if (at === STEPS.length - 1) stop();
      }, 3500);
    },
  }, 'Play');
  const tabs = STEPS.map((step, i) => h('button', { type: 'button', class: 'step-name', onclick: by(() => i) }, step.name));

  const rows = STEPS.map((step, i) => {
    if (i === 0) return h('button', { type: 'button', class: 'turn question', onclick: by(() => i) }, QUESTION);
    if (step.answer) {
      return h(
        'button',
        { type: 'button', class: 'turn answer', onclick: by(() => i) },
        h('img', { src: 'postcard.webp', alt: 'The back of the postcard, in handwriting', width: 640, height: 434 }),
        h('span', {}, step.answer.map((line) => h('span', { class: 'para' }, line))),
      );
    }
    return h(
      'button',
      { type: 'button', class: 'turn command', onclick: by(() => i) },
      h('code', { class: 'line' }, step.line),
      h('code', { class: 'out' }, step.out),
    );
  });

  function draw() {
    const step = STEPS[at];
    says.innerHTML = step.says;
    rows.forEach((row, i) => {
      row.classList.toggle('there', i <= at);
      row.classList.toggle('on', i === at);
    });
    tabs.forEach((tab, i) => {
      if (i === at) tab.setAttribute('aria-current', 'step');
      else tab.removeAttribute('aria-current');
    });
    back.disabled = at === 0;
    next.disabled = at === STEPS.length - 1;
  }

  body.append(
    h('div', { class: 'chips' }, back, next, !still && play, tabs),
    says,
    h('div', { class: 'turns' }, rows),
  );
  draw();
}

const el = document.getElementById('chat');
if (el) {
  try {
    const body = h('div', { class: 'demo-body' });
    chat(body);
    el.querySelector('.demo-fallback')?.replaceWith(body);
  } catch (error) {
    console.error(error);
  }
}

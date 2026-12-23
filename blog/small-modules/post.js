/**
 * The post's figure, drawn into <figure class="demo" id="scale">: ingredient lines, read and scaled by
 * the Recipes module's own code (ingredients.js), in the page's colours.
 */
import { formatQuantity, ingredientsFromText, scaledLine } from './ingredients.js';

const WRITTEN = 8;
const LINES = `4 apples
200 g butter
2 dl sugar
3 eggs
1 1/2 tsp baking powder
a pinch of salt`;

/** An element: `tag` with `attrs` (`on…` handlers, the rest as attributes) and `children`. */
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value);
  }
  el.append(...children);
  return el;
}

function draw() {
  const figure = document.getElementById('scale');
  if (!figure) return;
  let serves = 12;
  const input = h('textarea', { rows: '6', spellcheck: 'false', 'aria-label': 'Ingredient lines, one per line', oninput: () => show() });
  input.value = LINES;
  const count = h('output', { class: 'serves-count', 'aria-live': 'polite' });
  const step = (by) => () => {
    serves = Math.min(99, Math.max(1, serves + by));
    show();
  };
  const rows = h('tbody');
  function show() {
    count.textContent = `serves ${serves}`;
    rows.replaceChildren(
      ...ingredientsFromText(input.value).map((ingredient) => {
        const { amount, rest } = scaledLine(ingredient, serves, WRITTEN, 'en-GB');
        const read = ingredient.quantity === undefined ? '—' : [formatQuantity(ingredient.quantity, 'en-GB'), ingredient.unit].filter(Boolean).join(' ');
        return h('tr', {}, h('td', {}, read), h('td', {}, ingredient.name ?? ''), h('td', {}, amount ? h('strong', {}, amount) : '', ` ${rest}`));
      }),
    );
  }
  const body = h(
    'div',
    { class: 'demo-body' },
    h('div', { class: 'demo-row' }, h('span', {}, `Ingredient lines, written for ${WRITTEN} servings:`)),
    input,
    h(
      'div',
      { class: 'demo-row' },
      h('button', { type: 'button', class: 'serves-step', 'aria-label': 'Fewer servings', onclick: step(-1) }, '−'),
      count,
      h('button', { type: 'button', class: 'serves-step', 'aria-label': 'More servings', onclick: step(1) }, '+'),
    ),
    h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Amount read'), h('th', {}, 'Name read'), h('th', {}, 'Shown'))), rows),
  );
  show();
  figure.querySelector('.demo-fallback')?.replaceWith(body);
}

draw();

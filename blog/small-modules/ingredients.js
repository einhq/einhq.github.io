// Recipes' ingredient reading and scaling, bundled from module-recipes' lib/ingredients.ts. MIT.
// deno-fmt-ignore-file
// deno-lint-ignore-file
// lib/ingredients.ts
var UNITS = /* @__PURE__ */ new Set([
  "g",
  "kg",
  "ml",
  "cl",
  "dl",
  "l",
  "msk",
  "tsk",
  "krm",
  "st",
  "port",
  "f\xF6rp",
  "pkt",
  "burk",
  "skiva",
  "skivor",
  "klyfta",
  "klyftor",
  "knippe",
  "nypa",
  "tbsp",
  "tsp",
  "cup",
  "cups",
  "oz",
  "lb",
  "pinch",
  "clove",
  "cloves"
]);
var VULGAR = {
  "\xBD": 1 / 2,
  "\u2153": 1 / 3,
  "\u2154": 2 / 3,
  "\xBC": 1 / 4,
  "\xBE": 3 / 4,
  "\u215B": 1 / 8
};
var AMOUNT = /^(\d+\s+\d+\/\d+|\d+\s*[½⅓⅔¼¾⅛]|\d+\/\d+|[½⅓⅔¼¾⅛]|\d+[.,]\d+|\d+)(?:\s*[-–]\s*[\d.,½⅓⅔¼¾⅛/]+)?\s*/;
var amountOf = (text) => {
  const mixed = text.match(/^(\d+)\s+(\d+)\/(\d+)$/);
  if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
  const vulgar = text.match(/^(\d*)\s*([½⅓⅔¼¾⅛])$/);
  if (vulgar) return Number(vulgar[1] || 0) + VULGAR[vulgar[2]];
  const fraction = text.match(/^(\d+)\/(\d+)$/);
  if (fraction) return Number(fraction[1]) / Number(fraction[2]);
  return Number(text.replace(",", "."));
};
var parseIngredient = (line, group) => {
  const raw = line.trim();
  const base = group ? {
    group,
    raw
  } : {
    raw
  };
  let text = raw.replace(/\(.*?\)/g, " ").replace(/\s(eller|or)\s.*$/i, "").replace(/^(ca|ev|about)\.?\s+/i, "").replace(/\s+/g, " ").trim();
  const amount = text.match(AMOUNT);
  if (!amount) return text ? {
    ...base,
    name: text
  } : base;
  const quantity = amountOf(amount[1]);
  if (!Number.isFinite(quantity)) return {
    ...base,
    name: text
  };
  text = text.slice(amount[0].length).trim();
  const word = text.match(/^(\S+)(\s+|$)/);
  const unit = word && UNITS.has(word[1].toLowerCase().replace(/\.$/, "")) ? word[1].toLowerCase().replace(/\.$/, "") : void 0;
  if (unit) text = text.slice(word[0].length).trim();
  return {
    ...base,
    quantity,
    ...unit ? {
      unit
    } : {},
    ...text ? {
      name: text
    } : {}
  };
};
var sectionedLines = (text) => {
  const lines = [];
  let group;
  for (const line of text.split("\n").map((each) => each.trim())) {
    if (!line) continue;
    if (line.startsWith("#")) group = line.replace(/^#+/, "").trim() || void 0;
    else lines.push(group ? {
      group,
      line
    } : {
      line
    });
  }
  return lines;
};
var ingredientsFromText = (text) => sectionedLines(text).map(({ group, line }) => parseIngredient(line, group));
var stepsFromText = (text) => sectionedLines(text).map(({ group, line }) => {
  const step = line.replace(/^\d+\s*[.)]\s+/, "");
  return group ? {
    group,
    text: step
  } : {
    text: step
  };
});
var linesToText = (items) => {
  const lines = [];
  let group;
  for (const item of items) {
    if (item.group !== group) {
      group = item.group;
      if (lines.length) lines.push("");
      if (group) lines.push(`# ${group}`);
    }
    lines.push("raw" in item ? item.raw : item.text);
  }
  return lines.join("\n");
};
var sectionsOf = (items) => {
  const sections = [];
  for (const item of items) {
    const last = sections.at(-1);
    if (last && last.group === item.group) last.items.push(item);
    else sections.push({
      ...item.group ? {
        group: item.group
      } : {},
      items: [
        item
      ]
    });
  }
  return sections;
};
var formatQuantity = (quantity, locale) => {
  const rounded = quantity >= 10 ? Math.round(quantity) : quantity >= 1 ? Math.round(quantity * 10) / 10 : Math.round(quantity * 100) / 100;
  return rounded.toLocaleString(locale, {
    maximumFractionDigits: 2
  });
};
var scaledLine = (ingredient, serves, written, locale) => {
  if (ingredient.quantity === void 0 || !written || serves === written) return {
    rest: ingredient.raw
  };
  const amount = formatQuantity(ingredient.quantity * serves / written, locale);
  return {
    amount: ingredient.unit ? `${amount} ${ingredient.unit}` : amount,
    rest: ingredient.name ?? ""
  };
};
export {
  formatQuantity,
  ingredientsFromText,
  linesToText,
  parseIngredient,
  scaledLine,
  sectionsOf,
  stepsFromText
};

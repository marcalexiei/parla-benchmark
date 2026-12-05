// The overview image: one bar chart per metric, best first.
import { format } from './tables.js';

const WIDTH = 900;
const GAP = 40;
const PADDING = 28;
const PANEL = (WIDTH - 2 * PADDING - GAP) / 2;
const LABEL = 142;
const VALUE = 70;
const ROW = 22;
const BAR = 12;
const TOP = 74;
const HEAD = 34;

/** Each library's logo color, and its dark one where that sinks into the dark surface. */
const brand = {
  parla: { light: '#2563eb', dark: '#60a5fa' },
  i18next: { light: '#009688' },
  'react-intl': { light: '#6f3c97', dark: '#7d47a8' },
  lingui: { light: '#ef4242' },
  paraglide: { light: '#e3a324' },
};
// i18next-icu has i18next's brand: hatched, to tell the two apart.
const HATCHED = { 'i18next-icu': 'i18next' };

const colors = (mode) =>
  Object.entries(brand)
    .filter(([, color]) => color[mode])
    .map(([id, color]) => `--${id}: ${color[mode]}`)
    .join('; ');
const fills = [
  ...Object.keys(brand).map((id) => `.${id} { fill: var(--${id}) }`),
  ...Object.keys(HATCHED).map((id) => `.${id} { fill: url(#${id}) }`),
].join('\n');
const hatches = Object.entries(HATCHED)
  .map(
    ([id, of]) =>
      `<pattern id="${id}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="${of}" width="4" height="4" opacity="0.35"/><rect class="${of}" width="2" height="4"/></pattern>`,
  )
  .join('\n');

const metric = ({ title, rows = [], key, print, up = false }) => ({
  title,
  hint: up ? 'higher is better' : 'lower is better',
  print,
  bars: rows
    .map((row) => ({ id: row.id, value: row[key] }))
    .filter(({ id }) => id !== 'baseline')
    .toSorted((a, b) => (up ? b.value - a.value : a.value - b.value)),
});

const metrics = ({ runtime, chunk, types, heap, start, speed, messages }) => [
  metric({ title: 'Runtime, gzip', rows: runtime, key: 'gzip', print: format.kb }),
  metric({
    title: `One locale, ${messages} messages, gzip`,
    rows: chunk,
    key: 'gzip',
    print: format.kb,
  }),
  metric({ title: 'Type-check, 200 calls', rows: types, key: 'check', print: format.ms }),
  metric({ title: 'Heap after formatting all', rows: heap, key: 'formatted', print: format.heap }),
  metric({
    title: 'Start: import, load, first messages',
    rows: start,
    key: 'ready',
    print: format.start,
  }),
  ...speed.map(({ id, ...rates }) =>
    metric({
      title: id[0].toUpperCase() + id.slice(1),
      rows: Object.entries(rates).map(([library, value]) => ({ id: library, value })),
      key: 'value',
      print: format.perSecond,
      up: true,
    }),
  ),
];

const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** Square at the baseline, rounded at the end. */
const bar = ({ x, y, width, id }) => {
  const round = Math.min(4, width);
  // A variant's row, `i18next selector`, wears its library's color.
  return `<path class="bar ${id.split(' ')[0]}" d="M${x} ${y}h${(width - round).toFixed(1)}a${round} ${round} 0 0 1 ${round} ${round}v${BAR - 2 * round}a${round} ${round} 0 0 1 ${-round} ${round}h${(-(width - round)).toFixed(1)}z"/>`;
};

const panel = ({ title, hint, bars, print }, { x, y }) => {
  const max = Math.max(...bars.map(({ value }) => value));
  const start = x + LABEL;
  const rows = bars.map(({ id, value }, i) => {
    const top = y + HEAD + i * ROW;
    const width = Math.max(1, (value / max) * (PANEL - LABEL - VALUE));
    const own = id === 'parla';
    const text = `y="${top + BAR - 2}"${own ? ' class="strong"' : ''}`;
    return [
      `<text x="${start - 10}" ${text} text-anchor="end">${escape(id)}</text>`,
      bar({ x: start, y: top, width, id }),
      `<text x="${(start + width + 8).toFixed(1)}" ${text}>${escape(print(value))}</text>`,
    ].join('\n');
  });
  return [
    `<text x="${x}" y="${y + 16}" class="title">${escape(title)}</text>`,
    `<text x="${x + PANEL}" y="${y + 16}" class="muted" text-anchor="end">${hint}</text>`,
    ...rows,
  ].join('\n');
};

export function overview(data) {
  // an older run measured fewer
  const panels = metrics(data).filter(({ bars }) => bars.length > 0);
  const rows = Math.max(...panels.map(({ bars }) => bars.length));
  const step = HEAD + rows * ROW + 22;
  const height = TOP + Math.ceil(panels.length / 2) * step + 6;
  const place = (i) => ({
    x: PADDING + (i % 2) * (PANEL + GAP),
    y: TOP + Math.floor(i / 2) * step,
  });
  const subtitle = `Parla ${data.parla}, ${data.date.slice(0, 10)}, ${data.cpu}, Node ${data.node}. Linear scales.`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" width="${WIDTH}" height="${height}" role="img" aria-label="Parla against other i18n libraries">
<style>
svg { --surface: #fcfcfb; --ink: #0b0b0b; --muted: #52514e; --bar: #c3c2b7; ${colors('light')} }
@media (prefers-color-scheme: dark) {
  svg { --surface: #1a1a19; --ink: #f0efec; --muted: #c3c2b7; --bar: #5c5b57; ${colors('dark')} }
}
text { font: 12px system-ui, -apple-system, 'Segoe UI', sans-serif; fill: var(--muted) }
.strong, .title, .head { fill: var(--ink); font-weight: 600 }
.title { font-size: 14px }
.head { font-size: 18px }
.bar { fill: var(--bar) }
${fills}
</style>
<defs>
${hatches}
</defs>
<rect width="100%" height="100%" rx="8" fill="var(--surface)"/>
<text x="${PADDING}" y="34" class="head">Parla against other i18n libraries</text>
<text x="${PADDING}" y="54">${escape(subtitle)}</text>
${panels.map((each, i) => panel(each, place(i))).join('\n')}
</svg>
`;
}

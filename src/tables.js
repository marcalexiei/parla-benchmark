// Markdown tables from a run's data.
const kb = (bytes, digits = 1) => `${(bytes / 1024).toFixed(digits)} kB`;
const perSecond = (hz) => {
  if (hz >= 1e6) {
    return `${(hz / 1e6).toFixed(1)}M/s`;
  }
  return `${hz >= 1e3 ? `${(hz / 1e3).toFixed(0)}k` : hz.toFixed(0)}/s`;
};
const versus = (parla, other) => {
  const ratio = parla / other;
  return ratio >= 1
    ? `parla ${ratio.toFixed(1)}× faster`
    : `parla ${(1 / ratio).toFixed(1)}× slower`;
};

export const format = {
  kb,
  heap: (bytes) => kb(bytes, 0),
  ms: (ms) => `${ms.toFixed(0)} ms`,
  start: (ms) => `${ms.toFixed(2)} ms`,
  mb: (mb) => `${mb.toFixed(0)} MB`,
  count: String,
  perSecond,
};

/** Each section's columns: a key of its rows, and how it prints. */
export const columns = {
  runtime: { min: format.kb, gzip: format.kb, brotli: format.kb },
  chunk: { min: format.kb, gzip: format.kb, brotli: format.kb },
  types: {
    check: format.ms,
    total: format.ms,
    memory: format.mb,
    types: format.count,
    instantiations: format.count,
  },
  heap: { loaded: format.heap, formatted: format.heap },
  start: {
    import: format.start,
    load: format.start,
    first: format.start,
    ready: format.start,
    large: format.start,
  },
};

const headings = {
  'chunk.min': 'raw',
  'heap.formatted': 'after formatting all 200',
  'start.first': 'first 3 messages',
  'start.ready': 'total',
  'start.large': 'total, counting 1,234',
};

/** Processes per library: their times vary more than the rest. */
export const START_RUNS = 31;

const table = (head, rows) =>
  [head, ['---', ...head.slice(1).map(() => '---:')], ...rows]
    .map((cells) => `| ${cells.join(' | ')} |`)
    .join('\n');

const sectionTable = (data, section) => {
  const keys = Object.entries(columns[section]);
  return table(
    ['', ...keys.map(([key]) => headings[`${section}.${key}`] ?? key)],
    data[section].map((row) => [row.label, ...keys.map(([key, print]) => print(row[key]))]),
  );
};

const speedCell = (row, id) => {
  if (row[id] === undefined) {
    return 'none';
  }
  return id === 'parla'
    ? perSecond(row.parla)
    : `${perSecond(row[id])} (${versus(row.parla, row[id])})`;
};

const speedTable = ({ speed, names }) =>
  table(
    ['', ...Object.values(names)],
    speed.map((row) => [row.id, ...Object.keys(names).map((id) => speedCell(row, id))]),
  );

const titles = {
  runtime: () => 'Runtime (minified, React excluded)',
  chunk: ({ messages }) => `One locale, one namespace (${messages} messages)`,
  types: ({ typescript, runs }) => `Type-check (${typescript}, median of ${runs} runs)`,
  heap: ({ node, runs }) => `Heap (Node ${node}, median of ${runs} fresh processes)`,
  start: ({ node }) => `Start (Node ${node}, median of ${START_RUNS} fresh processes, counting 3)`,
  speed: ({ node, platform }) => `Throughput (Node ${node}, ${platform})`,
};

export const sections = Object.keys(titles);

/** A run's sections that were measured, under headings of `level`. */
export const tables = (data, level = 2) =>
  sections
    .filter((section) => data[section])
    .map(
      (section) =>
        `${'#'.repeat(level)} ${titles[section](data)}\n\n${
          section === 'speed' ? speedTable(data) : sectionTable(data, section)
        }`,
    )
    .join('\n\n');

/** What the README and a run's page show. */
export const report = (
  data,
  level,
) => `${data.date.slice(0, 10)} ${data.date.slice(11, 16)} UTC, ${data.cpu}, ${data.platform}. Ratios are against Parla.

Versions: ${data.versions.join(', ')}.

${tables(data, level)}`;

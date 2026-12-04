// `node src/report/delta.js base.json head.json`: what changed between two runs, as markdown.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

import { columns, format } from './tables.js';

/** Two runs of one Parla differ by less: speed by 14% on a quiet Mac, tsc's timings by 27%. */
const NOISE = { heap: 0.1, speed: 0.2, types: 0.3 };
const noiseOf = {
  check: NOISE.types,
  total: NOISE.types,
  speed: NOISE.speed,
  ...Object.fromEntries(Object.keys(columns.start).map((key) => [key, NOISE.speed])),
};
/** Below these, a timing's rounding exceeds `NOISE`. */
const FLOOR = { check: 10, total: 10, import: 0.2, load: 0.2, first: 0.2, ready: 0.2, large: 0.2 };
/** Sizes and type counts do not vary. */
const sizes = new Set(['min', 'gzip', 'brotli']);
const exact = new Set([...sizes, 'types', 'instantiations']);
const bytes = (value) => `${value.toLocaleString('en-US')} B`;

const percent = (from, to) =>
  from === 0 ? '' : `${to > from ? '+' : ''}${((to / from - 1) * 100).toFixed(1)}%`;

const differs = (key, from, to) => {
  if (exact.has(key)) {
    return from !== to;
  }
  return (
    Math.abs(to / from - 1) > (noiseOf[key] ?? NOISE.heap) &&
    Math.abs(to - from) >= (FLOOR[key] ?? 0)
  );
};

/** Every row's numbers: `{ section, id, key, value, print, up }`, `up` when more is better. */
const cells = (run) =>
  new Map([
    ...Object.entries(columns).flatMap(([section, keys]) =>
      (run[section] ?? []).flatMap((row) =>
        Object.entries(keys).map(([key, print]) => [
          `${section} ${key}: ${row.id}`,
          // kB would print a small change as none.
          { key, value: row[key], print: sizes.has(key) ? bytes : print, up: false },
        ]),
      ),
    ),
    ...(run.speed ?? []).flatMap(({ id, ...rates }) =>
      Object.entries(rates).map(([library, value]) => [
        `speed, ${id}: ${library}`,
        { key: 'speed', value, print: format.perSecond, up: true },
      ]),
    ),
  ]);

export function delta(base, head) {
  const before = cells(base);
  const after = cells(head);
  const rows = [];
  for (const name of new Set([...before.keys(), ...after.keys()])) {
    const from = before.get(name);
    const to = after.get(name);
    if (!from || !to) {
      const only = to ?? from;
      rows.push([
        name,
        from ? only.print(only.value) : '',
        to ? only.print(only.value) : '',
        to ? 'new' : 'removed',
      ]);
    } else if (differs(to.key, from.value, to.value)) {
      const better = to.value > from.value === to.up;
      rows.push([
        name,
        from.print(from.value),
        to.print(to.value),
        `${percent(from.value, to.value)} ${better ? 'better' : '**worse**'}`,
      ]);
    }
  }
  const note = `Sizes and type counts: any change. Heap and tsc's memory: over ${NOISE.heap * 100}%. Speed and start: over ${NOISE.speed * 100}%. tsc's timings: over ${NOISE.types * 100}%.`;
  const title = `## Delta: Parla ${base.parla} → ${head.parla}`;
  if (rows.length === 0) {
    return `${title}\n\nNo change. ${note}`;
  }
  return [
    `${title}\n`,
    '| | main | PR | change |',
    '| --- | ---: | ---: | ---: |',
    ...rows.map((row) => `| ${row.join(' | ')} |`),
    `\n${note}`,
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [base, head] = process.argv.slice(2).map((path) => JSON.parse(readFileSync(path, 'utf8')));
  console.log(delta(base, head));
}

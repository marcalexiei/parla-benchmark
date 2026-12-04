// Each library's start, one process each, taking turns so a busy moment slows them all.
import { execFileSync } from 'node:child_process';

import { libraryIds, named } from '../versions.js';

const median = (xs) => xs.toSorted((a, b) => a - b)[Math.floor(xs.length / 2)];
const probe = (id, count) =>
  JSON.parse(
    execFileSync(process.execPath, ['start-probe.js', id, String(count)], {
      cwd: import.meta.dirname,
      encoding: 'utf8',
    }),
  );

export function measureStart(runs) {
  const small = Object.fromEntries(libraryIds.map((id) => [id, []]));
  const large = Object.fromEntries(libraryIds.map((id) => [id, []]));
  for (let i = 0; i < runs; i += 1) {
    for (const id of libraryIds) {
      small[id].push(probe(id, 3));
      large[id].push(probe(id, 1234).ready);
    }
  }
  return libraryIds.map((id) => {
    const of = (key) => median(small[id].map((sample) => sample[key]));
    return {
      id,
      label: named(id),
      import: of('import'),
      load: of('load'),
      first: of('first'),
      ready: of('ready'),
      large: median(large[id]),
    };
  });
}

// Heap per library in bytes, one process each.
import { execFileSync } from 'node:child_process';

import { libraryIds, named } from '../versions.js';

const median = (xs) => xs.toSorted((a, b) => a - b)[Math.floor(xs.length / 2)];
const probe = (name) =>
  JSON.parse(
    execFileSync(process.execPath, ['--expose-gc', 'memory-probe.js', name], {
      cwd: import.meta.dirname,
      encoding: 'utf8',
    }),
  );

export const measureHeap = (runs) =>
  libraryIds.map((id) => {
    const samples = Array.from({ length: runs }, () => probe(id));
    return {
      id,
      label: named(id),
      loaded: median(samples.map((sample) => sample.loaded)),
      formatted: median(samples.map((sample) => sample.formatted)),
    };
  });

import { describe, it } from 'vitest';

import { loadAdapter } from '../libraries.js';
import { libraryIds } from '../versions.js';

import { BATCH, batched } from './batch.js';

// Varied: V8 moves a call with constant params out of the loop.
const each = (make) => Array.from({ length: BATCH }, (_unused, index) => make(index));
const benches = {
  'plain string': ['plain'],
  interpolation: ['interpolation', each((i) => ({ name: `user${i % 64}` }))],
  'plural, 0 to 999': ['plural', each((i) => ({ count: (i * 7919) % 1000 }))],
  'plural, 1,000 and up': ['plural', each((i) => ({ count: 1000 + ((i * 7919) % 100_000) }))],
  'cold start (create + load + 1 message)': ['cold'],
};

const libraries = await Promise.all(
  libraryIds.map(async (id) => {
    const { calls } = await loadAdapter(id);
    return [id, await calls()];
  }),
);
const samples = await Promise.all(
  Object.entries(benches).map(async ([title, [name, params]]) => {
    const benched = libraries.filter(([, library]) => library[name]);
    return [
      title,
      await Promise.all(
        benched.map(async ([id, library]) => [id, await batched(library[name], params)]),
      ),
    ];
  }),
);

describe('formatting', () => {
  // oxlint-disable-next-line vitest/prefer-each -- `it.each` passes no test context, so no `bench`
  for (const [title, benched] of samples) {
    it(title, async ({ bench }) => {
      await bench.compare(...benched.map(([id, sample]) => bench(id, sample)));
    });
  }
});

import { describe, it } from 'vitest';

import { loadAdapter } from './libraries.js';
import { libraryIds } from './versions.js';

const params = { greet: { name: 'Ada' }, count: { count: 3 } };
const adapters = await Promise.all(libraryIds.map(async (id) => [id, await loadAdapter(id)]));
const calls = await Promise.all(
  adapters.map(async ([id, adapter]) => [id, await adapter.calls(params)]),
);

const benches = {
  'plain string': 'plain',
  interpolation: 'interpolation',
  plural: 'plural',
  'cold start (create + load + 1 message)': 'cold',
};

describe('formatting', () => {
  // oxlint-disable-next-line vitest/prefer-each -- `it.each` passes no test context, so no `bench`
  for (const [title, name] of Object.entries(benches)) {
    it(title, async ({ bench }) => {
      await bench.compare(...calls.map(([id, library]) => bench(id, library[name])));
    });
  }
});

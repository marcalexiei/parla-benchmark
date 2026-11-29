import { describe, it } from 'vitest';

import { batched } from './batch.js';
import { loadAdapter } from './libraries.js';
import { libraryIds } from './versions.js';

const params = { greet: { name: 'Ada' }, count: { count: 3 } };
const adapters = await Promise.all(libraryIds.map(async (id) => [id, await loadAdapter(id)]));
const samples = await Promise.all(
  adapters.map(async ([id, adapter]) => {
    const calls = Object.entries(await adapter.calls(params));
    return [
      id,
      Object.fromEntries(
        await Promise.all(calls.map(async ([name, call]) => [name, await batched(call)])),
      ),
    ];
  }),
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
      const benched = samples.filter(([, library]) => library[name]);
      await bench.compare(...benched.map(([id, library]) => bench(id, library[name])));
    });
  }
});

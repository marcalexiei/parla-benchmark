import { describe, expect, it } from 'vitest';

import { catalogs } from './fixtures.js';
import { loadAdapter } from './libraries.js';
import { libraryIds } from './versions.js';

const formatters = await Promise.all(
  libraryIds.map(async (id) => {
    const adapter = await loadAdapter(id);
    return [id, await adapter.formatter()];
  }),
);
const reference = Object.fromEntries(formatters)['i18next-icu'];

// Timings compare nothing unless every library formats the same text.
describe('formatting', () => {
  it.each(Object.keys(catalogs.icu))('formats %s alike in every library', (key) => {
    for (const params of [
      { name: 'Ada', count: 1 },
      { name: 'Ada', count: 3 },
    ]) {
      const expected = reference(key, params);
      for (const [name, format] of formatters) {
        expect(format(key, params), name).toBe(expected);
      }
    }
  });
});

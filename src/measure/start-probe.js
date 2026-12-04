import { pathToFileURL } from 'node:url';

import { adapterPath } from '../paths.js';

// One library's first import, load and messages, in ms.

const adapter = pathToFileURL(adapterPath(process.argv[2])).href;
const start = performance.now();
const { calls } = await import(adapter);
const imported = performance.now();
const library = await calls();
const loaded = performance.now();
library.plain();
library.interpolation({ name: 'Ada' });
library.plural({ count: Number(process.argv[3]) });
const end = performance.now();
console.log(
  JSON.stringify({
    import: imported - start,
    load: loaded - imported,
    first: end - loaded,
    ready: end - start,
  }),
);

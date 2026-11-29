// `node src/measure.js [--out=file] [section…]`: prints tables, and writes the data to `file`.
import { mkdirSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { dirname } from 'node:path';
import { parseArgs } from 'node:util';

import { setup } from './compile.js';
import { catalogs } from './fixtures.js';
import { measureHeap } from './memory.js';
import { measureChunk, measureRuntime } from './size.js';
import { measureSpeed } from './speed.js';
import { sections, tables } from './tables.js';
import { measureTypes, typescript } from './types.js';
import { devDependencies, libraryIds, named, parlaVersion } from './versions.js';

const runs = 5;
const measures = {
  runtime: measureRuntime,
  chunk: measureChunk,
  types: () => measureTypes(runs),
  heap: () => measureHeap(runs),
  speed: measureSpeed,
};

const { values, positionals } = parseArgs({
  options: { out: { type: 'string' } },
  allowPositionals: true,
});
const unknown = positionals.filter((section) => !sections.includes(section));
if (unknown.length > 0) {
  throw new Error(`unknown section: ${unknown.join(', ')} (${sections.join(', ')})`);
}

await setup();

const data = {
  date: new Date().toISOString(),
  parla: parlaVersion(),
  cpu: cpus()[0].model,
  platform: `${process.platform}-${process.arch}`,
  node: process.version,
  typescript: typescript(),
  versions: devDependencies(),
  names: Object.fromEntries(libraryIds.map((id) => [id, named(id)])),
  messages: Object.keys(catalogs.icu).length,
  runs,
};
// One at a time: each would slow the others down.
for (const section of positionals.length > 0 ? positionals : sections) {
  // oxlint-disable-next-line no-await-in-loop -- see above
  data[section] = await measures[section]();
}

console.log(tables(data));
if (values.out) {
  mkdirSync(dirname(values.out), { recursive: true });
  writeFileSync(values.out, `${JSON.stringify(data, null, 2)}\n`);
}

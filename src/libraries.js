// Every library, in the tables' order. `library.js` says how to measure it; `adapter.js` loads it.
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { libraryDir, libraryIds } from './versions.js';

const load = async (id, file) => import(pathToFileURL(join(libraryDir(id), file)).href);

/** Loads the library's own code: after `setup()`, and in memory.js one process each. */
export const loadAdapter = async (id) => load(id, 'adapter.js');

const modules = await Promise.all(libraryIds.map(async (id) => load(id, 'library.js')));
export const libraries = Object.fromEntries(libraryIds.map((id, i) => [id, modules[i]]));

/** Every compile step; also vitest's globalSetup. */
export async function setup() {
  await Promise.all(modules.map((library) => library.setup?.()));
}

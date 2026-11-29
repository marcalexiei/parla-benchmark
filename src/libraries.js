// Every library, in the tables' order. `library.js` says how to measure it; `adapter.js` loads it.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { bundle } from './build.js';
import { adapterPath } from './paths.js';
import { libraryDir, libraryIds } from './versions.js';

const load = async (path) => import(pathToFileURL(path).href);

/** Loads the library's production build: after `setup()`. */
export const loadAdapter = async (id) => load(adapterPath(id));

const modules = await Promise.all(
  libraryIds.map(async (id) => load(join(libraryDir(id), 'library.js'))),
);
export const libraries = Object.fromEntries(libraryIds.map((id, i) => [id, modules[i]]));

/** Every compile step, then every build; also vitest's globalSetup. */
export async function setup() {
  await Promise.all(
    Object.entries(libraries).map(async ([id, library]) => {
      const dir = join(libraryDir(id), '.tmp');
      rmSync(dir, { recursive: true, force: true });
      mkdirSync(dir, { recursive: true });
      await library.setup(dir);
      writeFileSync(join(dir, 'runtime.js'), library.runtime.entry);
      await bundle(id, {
        input: { adapter: 'adapter.js' },
        plugins: library.plugins,
        define: library.define,
        dir: '.tmp/build',
      });
    }),
  );
}

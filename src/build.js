// Production builds: what `size.js` weighs, and what the tests, the bench and `memory.js` run.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { rolldown } from 'rolldown';

import { libraryDir } from './versions.js';

// Dropped where unused: react-intl's core needs none of it.
const react = {
  name: 'react',
  resolveId: {
    filter: { id: /^react(?:-dom)?(?:\/|$)/ },
    handler: (id) => ({ id, external: true, moduleSideEffects: false }),
  },
};

// As Vite emits JSON over 10 kB.
const json = {
  name: 'json-parse',
  load: {
    filter: { id: /\.json$/ },
    handler(id) {
      const data = JSON.stringify(JSON.parse(readFileSync(id, 'utf8')));
      return { code: `export default JSON.parse(${JSON.stringify(data)});`, moduleType: 'js' };
    },
  },
};

/** Bundles `input` (`{ name: path }`) of library `id`, into `dir` or else to `{ name: code }`. */
export async function bundle(id, { input, plugins = [], define, dir }) {
  const build = await rolldown({
    cwd: libraryDir(id),
    input,
    plugins: [...plugins, react, json],
    platform: 'browser',
    // Every library for React is a client module.
    onLog(level, log, print) {
      if (log.code !== 'MODULE_LEVEL_DIRECTIVE') {
        print(level, log);
      }
    },
    transform: { define: { 'process.env.NODE_ENV': '"production"', ...define } },
  });
  const options = { format: 'esm', minify: true };
  const { output } = dir
    ? await build.write({ ...options, dir: join(libraryDir(id), dir) })
    : await build.generate(options);
  await build.close();
  return Object.fromEntries(
    Object.keys(input).map((name) => [
      name,
      Buffer.from(output.find(({ fileName }) => fileName === `${name}.js`).code),
    ]),
  );
}

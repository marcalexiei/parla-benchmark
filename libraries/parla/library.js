import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { catalogs } from '../../src/fixtures.js';
import { named, version } from '../../src/versions.js';

import { dir, hasNamespaceObjects } from './paths.js';

export async function setup() {
  const { build } = await import('@parlajs/compiler');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'locales/en'), { recursive: true });
  writeFileSync(join(dir, 'locales/en/app.json'), JSON.stringify(catalogs.icu));
  const config = {
    locales: ['en'],
    namespaces: { app: { format: 'icu', path: 'locales/{locale}/app.json' } },
  };
  writeFileSync(join(dir, 'parla.config.ts'), `export default ${JSON.stringify(config)};\n`);
  await build({ cwd: dir });
}

export const runtime = {
  label: `@parlajs/react ${version('parla', '@parlajs/react')}, includes core`,
  entry: `export { createParla, ParlaProvider, useParla, useLocale } from '@parlajs/react';`,
};

export const chunk = {
  label: `${named('parla')} compiled chunk (minified JS)`,
  code: ({ minify }) => minify(join(dir, 'src/parla/messages/en/app.js')),
};

export const types = ({ calls }) => ({
  'usage.ts': `import { createParla } from '@parlajs/core';
import { catalog } from '../src/parla/catalog.js';
${hasNamespaceObjects() ? "import { app } from '../src/parla/namespaces/app.js';\n" : ''}
const { app: t } = await createParla({ catalog }).load([${hasNamespaceObjects() ? 'app' : "'app'"}]);
${calls((key, params) => `t.${key}(${params})`)}`,
});

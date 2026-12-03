import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { catalogs } from '../../src/fixtures.js';
import { named, version } from '../../src/versions.js';

export async function setup(dir) {
  const { build } = await import('@parlajs/compiler');
  mkdirSync(join(dir, 'locales/en'), { recursive: true });
  writeFileSync(join(dir, 'locales/en/app.json'), JSON.stringify(catalogs.icu));
  const config = {
    locales: ['en'],
    namespaces: { app: { format: 'icu', path: 'locales/{locale}/app.json' } },
  };
  writeFileSync(
    join(dir, 'parla.config.ts'),
    `import { icu } from '@parlajs/format-icu';\nexport default { formats: { icu }, ...${JSON.stringify(config)} };\n`,
  );
  const { diagnostics } = await build({ cwd: dir });
  // A build with errors leaves messages out, and a smaller chunk would be measured.
  const errors = diagnostics.filter((diagnostic) => diagnostic.level === 'error');
  if (errors.length > 0) {
    throw new Error(
      `parla build: ${errors.map((error) => `${error.code} ${error.message}`).join('; ')}`,
    );
  }
}

export const runtime = {
  label: `@parlajs/react ${version('parla', '@parlajs/react')}, includes core`,
  entry: `export { createParla, ParlaProvider, useParla, useLocale } from '@parlajs/react';`,
};

export const chunk = {
  label: `${named('parla')} compiled chunk (minified JS)`,
  file: './.tmp/src/parla/messages/en/app.js',
};

export const types = ({ calls }) => ({
  'usage.ts': `import { createParla } from '@parlajs/core';
import { catalog } from '../src/parla/catalog.js';
import { app } from '../src/parla/namespaces/app.js';

const { app: t } = await createParla({ catalog }).load([app]);
${calls((key, params) => `t.${key}(${params})`)}`,
});

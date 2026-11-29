import { mkdirSync, rmSync, writeFileSync } from 'node:fs';

import { catalogs } from '../../src/fixtures.js';
import { named, version } from '../../src/versions.js';

import { compiledPath, dir } from './paths.js';

/** Writes what `lingui compile` writes. */
export async function setup() {
  const { createCompiledCatalog } = await import('@lingui/cli/api');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const { source, errors } = createCompiledCatalog('en', catalogs.icu, {
    namespace: 'es',
    strict: true,
  });
  if (errors.length > 0) {
    throw new Error(`lingui: ${errors.map((error) => error.id).join(', ')}`);
  }
  writeFileSync(compiledPath, source);
}

export const runtime = {
  label: ['@lingui/core', '@lingui/react']
    .map((pkg) => `${pkg} ${version('lingui', pkg)}`)
    .join(' + '),
  entry: `export { i18n, setupI18n } from '@lingui/core'; export { I18nProvider, useLingui, Trans } from '@lingui/react';`,
};

export const chunk = {
  label: `${named('lingui')} compiled catalog (minified JS)`,
  code: ({ minify }) => minify(compiledPath),
};

export const types = ({ calls, object }) => ({
  'messages.ts': object(catalogs.icu),
  'usage.ts': `import { setupI18n } from '@lingui/core';
import type messages from './messages.js';

declare module '@lingui/core' {
  interface Register {
    messageIds: keyof typeof messages;
  }
}
const i18n = setupI18n();
${calls((key, params) => `i18n._('${key}'${params && `, ${params}`})`)}`,
});

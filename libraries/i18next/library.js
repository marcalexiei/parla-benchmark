import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { catalogs } from '../../src/fixtures.js';
import { named, version } from '../../src/versions.js';

export const setup = (dir) => {
  writeFileSync(join(dir, 'en.json'), JSON.stringify(catalogs.i18next));
};

export const runtime = {
  label: `i18next ${version('i18next', 'i18next')} + react-i18next ${version('i18next', 'react-i18next')}`,
  entry: `import i18next from 'i18next'; export { i18next }; export { initReactI18next, useTranslation, I18nextProvider } from 'react-i18next';`,
};

export const chunk = {
  label: `${named('i18next')} JSON (\`{{var}}\`, \`_one\`/\`_other\` plurals)`,
  file: './.tmp/en.json',
};

const typed =
  (options, call) =>
  ({ calls, object }) => ({
    // `as const` lets i18next infer params.
    'resources.ts': object(catalogs.i18next, ' as const'),
    'usage.ts': `import i18next from 'i18next';
import type resources from './resources.js';

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof resources };
    keySeparator: false;
    nsSeparator: false;
    ${options}
  }
}
${calls((key, params) => `i18next.t(${call(key)}${params && `, ${params}`})`)}`,
  });

export const types = typed('', (key) => `'${key}'`);

// 'optimize' takes exact keys, which a plural's `_one` and `_other` are not.
export const variants = {
  selector: typed('enableSelector: true;', (key) => `($) => $.${key}`),
};

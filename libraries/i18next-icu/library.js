import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { catalogs } from '../../src/fixtures.js';
import { named, version } from '../../src/versions.js';

export const setup = (dir) => {
  writeFileSync(join(dir, 'en.json'), JSON.stringify(catalogs.icu));
};

export const runtime = {
  label: ['i18next', 'react-i18next', 'i18next-icu']
    .map((pkg) => `${pkg} ${version('i18next-icu', pkg)}`)
    .join(' + '),
  entry: `import i18next from 'i18next'; import ICU from 'i18next-icu'; export { i18next, ICU }; export { initReactI18next, useTranslation, I18nextProvider } from 'react-i18next';`,
};

export const chunk = {
  label: `${named('i18next-icu')} JSON (ICU strings, parsed in the browser)`,
  file: './.tmp/en.json',
};

export const types = ({ calls, object }) => ({
  // `as const` lets i18next infer params.
  'resources.ts': object(catalogs.icu, ' as const'),
  'usage.ts': `import i18next from 'i18next';
import type resources from './resources.js';

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof resources };
    keySeparator: false;
    nsSeparator: false;
    parseInterpolation: 'icu';
  }
}
${calls((key, params) => `i18next.t('${key}'${params && `, ${params}`})`)}`,
});

import { catalogs } from '../../src/fixtures.js';
import { named, version } from '../../src/versions.js';

export const runtime = {
  label: ['i18next', 'react-i18next', 'i18next-icu']
    .map((pkg) => `${pkg} ${version('i18next-icu', pkg)}`)
    .join(' + '),
  entry: `import i18next from 'i18next'; import ICU from 'i18next-icu'; export { i18next, ICU }; export { initReactI18next, useTranslation, I18nextProvider } from 'react-i18next';`,
};

// react-intl ships the same JSON, so it has no chunk of its own.
export const chunk = {
  label: `${named('i18next-icu')} / ${named('react-intl')} JSON (ICU strings, parsed in the browser)`,
  code: () => Buffer.from(JSON.stringify(catalogs.icu)),
};

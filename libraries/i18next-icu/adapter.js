import { createInstance } from 'i18next';
import ICU from 'i18next-icu';

import { catalogs } from '../../src/fixtures.js';

// A copy, as if parsed from JSON, so memory.js counts it here.
const translation = structuredClone(catalogs.icu);

const create = () => {
  const instance = createInstance().use(ICU);
  // `initAsync: false`: done when it returns.
  void instance.init({
    lng: 'en',
    initAsync: false,
    resources: { en: { translation } },
    interpolation: { escapeValue: false },
  });
  return instance;
};
export const formatter = () => {
  const icu = create();
  return (key, params) => icu.t(key, params);
};
export const calls = ({ greet, count }) => {
  const icu = create();
  return {
    plain: () => icu.t('plain42'),
    interpolation: () => icu.t('greet7', greet),
    plural: () => icu.t('count7', count),
    cold: () => create().t('plain1'),
  };
};

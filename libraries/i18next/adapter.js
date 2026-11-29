import { createInstance } from 'i18next';

import { catalogs } from '../../src/fixtures.js';

// A copy, as if parsed from JSON, so memory.js counts it here.
const translation = structuredClone(catalogs.i18next);

const create = () => {
  const instance = createInstance();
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
  const instance = create();
  return (key, params) => instance.t(key, params);
};
export const calls = ({ greet, count }) => {
  const instance = create();
  return {
    plain: () => instance.t('plain42'),
    interpolation: () => instance.t('greet7', greet),
    plural: () => instance.t('count7', count),
    cold: () => create().t('plain1'),
  };
};

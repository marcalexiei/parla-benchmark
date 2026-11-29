import { createInstance } from 'i18next';
import ICU from 'i18next-icu';

const create = async () => {
  const { default: translation } = await import('./.tmp/en.json');
  const icu = createInstance().use(ICU);
  // `initAsync: false`: done when it returns.
  void icu.init({
    lng: 'en',
    initAsync: false,
    // The keys are flat, in one namespace.
    keySeparator: false,
    nsSeparator: false,
    resources: { en: { translation } },
    // React escapes.
    interpolation: { escapeValue: false },
  });
  return icu;
};
export const formatter = async () => {
  const icu = await create();
  return (key, params) => icu.t(key, params);
};
export const calls = async ({ greet, count }) => {
  const icu = await create();
  return {
    plain: () => icu.t('plain42'),
    interpolation: () => icu.t('greet7', greet),
    plural: () => icu.t('count7', count),
    cold: async () => {
      const fresh = await create();
      return fresh.t('plain1');
    },
  };
};

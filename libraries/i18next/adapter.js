import { createInstance } from 'i18next';

const create = async () => {
  const { default: translation } = await import('./.tmp/en.json');
  const instance = createInstance();
  // `initAsync: false`: done when it returns.
  void instance.init({
    lng: 'en',
    initAsync: false,
    // The keys are flat, in one namespace.
    keySeparator: false,
    nsSeparator: false,
    resources: { en: { translation } },
    // React escapes.
    interpolation: { escapeValue: false },
  });
  return instance;
};
export const formatter = async () => {
  const instance = await create();
  return (key, params) => instance.t(key, params);
};
export const calls = async ({ greet, count }) => {
  const instance = await create();
  return {
    plain: () => instance.t('plain42'),
    interpolation: () => instance.t('greet7', greet),
    plural: () => instance.t('count7', count),
    cold: async () => {
      const fresh = await create();
      return fresh.t('plain1');
    },
  };
};

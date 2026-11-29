import { setupI18n } from '@lingui/core';

const create = async () => {
  const { messages } = await import('./.tmp/en.js');
  const i18n = setupI18n();
  i18n.loadAndActivate({ locale: 'en', messages });
  return i18n;
};
export const formatter = async () => {
  const i18n = await create();
  return (key, params) => i18n._(key, params);
};
export const calls = async () => {
  const i18n = await create();
  return {
    plain: () => i18n._('plain42'),
    interpolation: (params) => i18n._('greet7', params),
    plural: (params) => i18n._('count7', params),
    cold: async () => {
      const fresh = await create();
      return fresh._('plain1');
    },
  };
};

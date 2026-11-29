import { pathToFileURL } from 'node:url';

import { setupI18n } from '@lingui/core';

import { compiledPath } from './paths.js';

const compiledUrl = pathToFileURL(compiledPath).href;

const create = async () => {
  const { messages } = await import(compiledUrl);
  const i18n = setupI18n();
  i18n.loadAndActivate({ locale: 'en', messages });
  return i18n;
};
export const formatter = async () => {
  const i18n = await create();
  return (key, params) => i18n._(key, params);
};
export const calls = async ({ greet, count }) => {
  const i18n = await create();
  return {
    plain: () => i18n._('plain42'),
    interpolation: () => i18n._('greet7', greet),
    plural: () => i18n._('count7', count),
    cold: async () => {
      const fresh = await create();
      return fresh._('plain1');
    },
  };
};

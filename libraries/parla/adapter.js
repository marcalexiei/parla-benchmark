import { createParla } from '@parlajs/core';

import { catalog } from './.tmp/src/parla/catalog.js';
import { app } from './.tmp/src/parla/namespaces/app.js';

const create = async () => {
  const translations = await createParla({ catalog }).load([app]);
  return translations.app;
};
export const formatter = async () => {
  const messages = await create();
  return (key, params) => messages[key](params);
};
export const calls = async ({ greet, count }) => {
  const messages = await create();
  return {
    plain: () => messages.plain42(),
    interpolation: () => messages.greet7(greet),
    plural: () => messages.count7(count),
    cold: async () => {
      const fresh = await create();
      return fresh.plain1();
    },
  };
};

import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { createParla } from '@parlajs/core';

import { appModule, dir, hasNamespaceObjects } from './paths.js';

const { catalog } = await import(pathToFileURL(join(dir, 'src/parla/catalog.js')).href);
const { app } = hasNamespaceObjects()
  ? await import(pathToFileURL(appModule).href)
  : { app: 'app' };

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

import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { outdir } from './paths.js';

const load = async (file) => import(pathToFileURL(join(outdir, file)).href);

// No instance: messages read the current locale.
const { m } = await load('messages.js');
const { setLocale } = await load('runtime.js');

const create = () => {
  setLocale('en', { reload: false });
  return m;
};
export const formatter = () => {
  const messages = create();
  return (key, params) => messages[key](params);
};
export const calls = ({ greet, count }) => {
  const messages = create();
  return {
    plain: () => messages.plain42(),
    interpolation: () => messages.greet7(greet),
    plural: () => messages.count7(count),
    cold: () => create().plain1(),
  };
};

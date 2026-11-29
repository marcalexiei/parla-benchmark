import { join } from 'node:path';

export const root = join(import.meta.dirname, '..');
export const tmp = join(root, '.tmp');
export const adapterPath = (id) => join(root, 'libraries', id, '.tmp/build/adapter.js');

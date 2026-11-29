import { join } from 'node:path';

export const dir = join(import.meta.dirname, '.tmp');
export const compiledPath = join(dir, 'en.js');

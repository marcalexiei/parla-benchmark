import { join } from 'node:path';

export const root = join(import.meta.dirname, '..');
export const tmp = join(root, '.tmp');

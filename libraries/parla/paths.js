import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const dir = join(import.meta.dirname, '.tmp');
// Parla since namespace objects writes one module per namespace; before, `load` took names.
export const appModule = join(dir, 'src/parla/namespaces/app.js');
export const hasNamespaceObjects = () => existsSync(appModule);

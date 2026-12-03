// Installed versions, so every result names what it measured.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { root } from './paths.js';

/** In the tables' order. */
export const libraryIds = ['parla', 'i18next', 'i18next-icu', 'react-intl', 'lingui', 'paraglide'];

export const libraryDir = (id) => join(root, 'libraries', id);

const json = (path) => JSON.parse(readFileSync(path, 'utf8'));
// Parla packs are all 0.0.0; the commit tells runs apart. A published version needs none.
const hash = existsSync(join(root, '.packs/commit'))
  ? readFileSync(join(root, '.packs/commit'), 'utf8').trim()
  : '';
const commit = hash && ` (${hash})`;

const installed = (dir, pkg) => json(join(dir, 'node_modules', pkg, 'package.json')).version;
const withCommit = (dir, pkg) => {
  const found = installed(dir, pkg);
  return found === '0.0.0' && pkg.startsWith('@parlajs/') ? found + commit : found;
};

/** The version of `pkg` that library `id` uses. */
export const version = (id, pkg) => withCommit(libraryDir(id), pkg);

/** Parla's version, or its commit until it is published. */
export const parlaVersion = () => {
  const published = installed(libraryDir('parla'), '@parlajs/core');
  return published === '0.0.0' && hash ? hash : published;
};

/** `parla 0.0.0 (fb483a2)` */
export const named = (id) =>
  `${id} ${version(id, json(join(libraryDir(id), 'package.json')).benchmark)}`;

/** Every direct dependency, the tools' and the libraries'. */
export const dependencies = () => [
  ...new Set(
    [root, ...libraryIds.map((id) => libraryDir(id))]
      .flatMap((dir) => {
        const manifest = json(join(dir, 'package.json'));
        return Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }).map(
          (pkg) => `${pkg} ${withCommit(dir, pkg)}`,
        );
      })
      .toSorted((a, b) => a.localeCompare(b)),
  ),
];

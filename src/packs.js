// Points the workspace at .packs/, for a local run of an unpublished Parla: never committed.
import { appendFileSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { root } from './paths.js';

const workspace = join(root, 'pnpm-workspace.yaml');

if (!readFileSync(workspace, 'utf8').includes('\noverrides:')) {
  const lines = readdirSync(join(root, '.packs'))
    .filter((file) => file.endsWith('.tgz'))
    .map((file) => {
      const name = file.replace(/^parlajs-(?<pkg>.+)-0\.0\.0\.tgz$/, '@parlajs/$<pkg>');
      return `  '${name}': file:.packs/${file}`;
    });
  appendFileSync(workspace, `\noverrides:\n${lines.join('\n')}\n`);
}

// Writes the README's results and results/overview.svg from results/latest.json.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { overview } from './overview.js';
import { root } from './paths.js';
import { report } from './tables.js';

const readmePath = join(root, 'README.md');
const readme = readFileSync(readmePath, 'utf8');
const data = JSON.parse(readFileSync(join(root, 'results/latest.json'), 'utf8'));
const block = /<!-- results -->\n[\s\S]*?\n<!-- \/results -->/;
if (!block.test(readme)) {
  throw new Error('README has no <!-- results --> block');
}
writeFileSync(
  readmePath,
  // A function: `$` in the data is not a replacement pattern.
  readme.replace(
    block,
    () =>
      `<!-- results -->\n\n![Bar charts of each metric below, per library](results/overview.svg)\n\n${report(data, 3)}\n\n<!-- /results -->`,
  ),
);
writeFileSync(join(root, 'results/overview.svg'), overview(data));
// The tables come out unpadded; `format:check` wants them aligned.
execFileSync(join(root, 'node_modules/.bin/oxfmt'), [readmePath], { cwd: root });

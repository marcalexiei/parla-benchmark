// Draws the newest run: its README.md and overview.svg, and the README's results.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { root } from '../paths.js';
import { DATA, latestRun, resultsDir } from '../results.js';

import { overview } from './overview.js';
import { report } from './tables.js';

const { id, data } = latestRun();
const dir = join(resultsDir, id);
const image = (path) => `![Bar charts of each metric below, per library](${path})`;

const readmePath = join(root, 'README.md');
const readme = readFileSync(readmePath, 'utf8');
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
      `<!-- results -->\n\n${image(`results/${id}/overview.svg`)}\n\nFrom [\`results/${id}\`](results/${id}/${DATA}). ${report(data, 3)}\n\n<!-- /results -->`,
  ),
);
const pagePath = join(dir, 'README.md');
writeFileSync(pagePath, `# Results ${id}\n\n${image('overview.svg')}\n\n${report(data, 2)}\n`);
writeFileSync(join(dir, 'overview.svg'), overview(data));
// The tables come out unpadded; `format:check` wants them aligned.
execFileSync(join(root, 'node_modules/.bin/oxfmt'), [readmePath, pagePath], { cwd: root });

// Draws every run's README.md and overview.svg, and the README's results from the newest.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { root } from '../paths.js';
import { DATA, allRuns, resultsDir } from '../results.js';

import { overview } from './overview.js';
import { report } from './tables.js';

const runs = allRuns();
const [{ id, data }] = runs;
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
// Every run, so a change to the drawing leaves no past one behind.
const pagePaths = runs.map((run) => {
  const dir = join(resultsDir, run.id);
  const pagePath = join(dir, 'README.md');
  writeFileSync(
    pagePath,
    `# Results ${run.id}\n\n${image('overview.svg')}\n\n${report(run.data, 2)}\n`,
  );
  writeFileSync(join(dir, 'overview.svg'), overview(run.data));
  return pagePath;
});
// The tables come out unpadded; `format:check` wants them aligned.
execFileSync(join(root, 'node_modules/.bin/oxfmt'), [readmePath, ...pagePaths], { cwd: root });

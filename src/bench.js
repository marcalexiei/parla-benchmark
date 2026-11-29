// Measures everything, archives results/latest.json as a page, and writes the new run and the README.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { root, tmp } from './paths.js';
import { report, runId } from './tables.js';

const latest = join(root, 'results/latest.json');
const next = join(tmp, 'results.json');
const node = (script, ...args) =>
  execFileSync(process.execPath, [join(root, 'src', script), ...args], { stdio: 'inherit' });
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));

node('measure.js', `--out=${next}`);

const written = [latest];
if (existsSync(latest)) {
  const old = read(latest);
  // The same Parla on the same day: the new run replaces the old one.
  if (runId(old) !== runId(read(next))) {
    const archive = join(root, `results/${runId(old)}.md`);
    // wx: never overwrite an archived run.
    writeFileSync(archive, `# Results ${runId(old)}\n\n${report(old, 2)}\n`, { flag: 'wx' });
    written.push(archive);
  }
}
renameSync(next, latest);
execFileSync(join(root, 'node_modules/.bin/oxfmt'), written, { cwd: root });
node('render.js');

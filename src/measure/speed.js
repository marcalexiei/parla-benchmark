// Median calls per second, from vitest's bench report.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { root, tmp } from '../paths.js';

import { BATCH } from './batch.js';

export function measureSpeed() {
  const out = join(tmp, 'bench.json');
  execFileSync(
    join(root, 'node_modules/.bin/vitest'),
    ['bench', '--run', '--reporter=default', '--reporter=json', `--outputFile.json=${out}`],
    // stdout carries the tables.
    { cwd: root, stdio: ['ignore', process.stderr, process.stderr] },
  );
  const report = JSON.parse(readFileSync(out, 'utf8'));
  return report.testResults
    .flatMap((file) => file.assertionResults)
    .map((test) => ({
      id: test.title,
      ...Object.fromEntries(
        test.benchmarks
          .flatMap((benchmark) => benchmark.tasks)
          .map((task) => [task.name, task.throughput.p50 * BATCH]),
      ),
    }));
}

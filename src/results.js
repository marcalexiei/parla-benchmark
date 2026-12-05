// results/<UTC date>_<Parla version>/, one folder per run: its data, its tables and its overview.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { root } from './paths.js';

export const resultsDir = join(root, 'results');
export const DATA = 'results.json';

export const readRun = (path) => JSON.parse(readFileSync(path, 'utf8'));

export const runId = ({ date, parla }) => `${date.slice(0, 10)}_${parla}`;

/** Every run as `{ id, data }`, newest first. By its time, as two of one day sort by commit. */
export function allRuns() {
  const runs = readdirSync(resultsDir)
    .filter((id) => existsSync(join(resultsDir, id, DATA)))
    .map((id) => ({ id, data: readRun(join(resultsDir, id, DATA)) }))
    .toSorted((a, b) => b.data.date.localeCompare(a.data.date));
  if (runs.length === 0) {
    throw new Error('results/ holds no run: `pnpm bench` writes one');
  }
  return runs;
}

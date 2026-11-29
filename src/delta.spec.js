import { describe, expect, it } from 'vitest';

import { delta } from './delta.js';

const run = ({ gzip = 1024, check = 100, hz = 1e6, speed = {}, parla = 'aaa' } = {}) => ({
  parla,
  runtime: [{ id: 'parla', label: 'parla', min: 2048, gzip, brotli: 900 }],
  types: [
    { id: 'parla', label: 'parla', check, total: 200, memory: 25, types: 9, instantiations: 9 },
  ],
  speed: [{ id: 'plural', parla: hz, ...speed }],
});

describe(delta, () => {
  it('reports nothing for equal runs, or timings within noise', () => {
    expect(delta(run(), run())).toContain('No change');
    expect(delta(run(), run({ check: 125, hz: 0.85e6 }))).toContain('No change');
    // 50%, but 1 ms of rounding
    expect(delta(run({ check: 2 }), run({ check: 3 }))).toContain('No change');
  });

  it('reports any size change, and a timing over the noise, and only those', () => {
    const out = delta(run(), run({ gzip: 1034, hz: 0.5e6, parla: 'bbb' }));
    expect(out).toContain('Parla aaa → bbb');
    expect(out).toContain('| runtime gzip: parla | 1,024 B | 1,034 B | +1.0% **worse** |');
    expect(out).toContain('| speed, plural: parla | 1.0M/s | 500k/s | -50.0% **worse** |');
    expect(out.split('\n').filter((line) => line.startsWith('| '))).toHaveLength(4);
  });

  it('calls less better for sizes and timings, more for speed', () => {
    const out = delta(run(), run({ check: 50, hz: 2e6 }));
    expect(out).toContain('| types check: parla | 100 ms | 50 ms | -50.0% better |');
    expect(out).toContain('| speed, plural: parla | 1.0M/s | 2.0M/s | +100.0% better |');
  });

  it('names what only one run has', () => {
    const extra = run({ speed: { lingui: 5e5 } });
    expect(delta(run(), extra)).toContain('| speed, plural: lingui |  | 500k/s | new |');
    expect(delta(extra, run())).toContain('| speed, plural: lingui | 500k/s |  | removed |');
  });
});

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // CI checks parla out into .parla/, whose specs are not ours to run.
    include: ['src/**/*.spec.js'],
    benchmark: { include: ['src/**/*.bench.js'] },
    // Production builds run as built, not through vitest's transform.
    server: { deps: { external: [/\/\.tmp\/build\//] } },
    globalSetup: ['./src/libraries.js'],
  },
});

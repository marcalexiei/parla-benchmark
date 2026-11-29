import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // CI checks parla out into .parla/, whose specs are not ours to run.
    include: ['src/*.spec.js'],
    benchmark: { include: ['src/*.bench.js'] },
    globalSetup: ['./src/libraries.js'],
  },
});

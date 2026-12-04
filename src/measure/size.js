// Runtime and per-locale payload sizes, in bytes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { brotliCompressSync, gzipSync } from 'node:zlib';

import { bundle } from '../build.js';
import { libraries } from '../libraries.js';
import { libraryDir } from '../versions.js';

const sizes = (code) => ({
  min: code.length,
  gzip: gzipSync(code, { level: 9 }).length,
  brotli: brotliCompressSync(code).length,
});

const entry = async (id, file) => {
  const { plugins, define } = libraries[id];
  const { code } = await bundle(id, { input: { code: file }, plugins, define });
  return code;
};

export async function measureRuntime() {
  return Promise.all(
    Object.entries(libraries).map(async ([id, { runtime }]) => ({
      id,
      label: runtime.label,
      ...sizes(await entry(id, './.tmp/runtime.js')),
    })),
  );
}

const minifiedJson = (id, file) => {
  const data = JSON.parse(readFileSync(join(libraryDir(id), file), 'utf8'));
  return Buffer.from(JSON.stringify(data));
};

async function chunkCode(id, { code, file }) {
  if (code) {
    return code();
  }
  return file.endsWith('.json') ? minifiedJson(id, file) : entry(id, file);
}

export async function measureChunk() {
  return Promise.all(
    Object.entries(libraries).map(async ([id, { chunk }]) => ({
      id,
      label: chunk.label,
      ...sizes(await chunkCode(id, chunk)),
    })),
  );
}

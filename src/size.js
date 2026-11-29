// Runtime and per-locale payload sizes, in bytes.
import { readFileSync } from 'node:fs';
import { brotliCompressSync, gzipSync } from 'node:zlib';

import { build, transform } from 'esbuild';

import { libraries } from './libraries.js';
import { libraryDir } from './versions.js';

const sizes = (code) => ({
  min: code.length,
  gzip: gzipSync(code, { level: 9 }).length,
  brotli: brotliCompressSync(code).length,
});

async function bundle(contents, { resolveDir, plugins = [] }) {
  const out = await build({
    stdin: { contents, resolveDir, loader: 'js' },
    plugins,
    bundle: true,
    minify: true,
    format: 'esm',
    platform: 'browser',
    write: false,
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    define: { 'process.env.NODE_ENV': '"production"' },
    logLevel: 'silent',
  });
  return Buffer.from(out.outputFiles[0].contents);
}

async function minify(path) {
  const { code } = await transform(readFileSync(path, 'utf8'), { minify: true });
  return Buffer.from(code);
}

export async function measureRuntime() {
  return Promise.all(
    Object.entries(libraries).map(async ([id, { runtime }]) => ({
      id,
      label: runtime.label,
      ...sizes(await bundle(runtime.entry, { resolveDir: libraryDir(id) })),
    })),
  );
}

export async function measureChunk() {
  return Promise.all(
    Object.entries(libraries)
      .filter(([, { chunk }]) => chunk)
      .map(async ([id, { chunk }]) => {
        const tools = {
          minify,
          bundle: async (contents, plugins) =>
            bundle(contents, { resolveDir: libraryDir(id), plugins }),
        };
        return { id, label: chunk.label, ...sizes(await chunk.code(tools)) };
      }),
  );
}

// Runtime and per-locale payload sizes, in bytes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { brotliCompressSync, gzipSync } from 'node:zlib';

import { build, transform } from 'esbuild';

import { catalogs } from './fixtures.js';
import * as lingui from './lingui-catalog.js';
import * as parla from './parla-catalog.js';
import { root } from './paths.js';
import * as typesafe from './typesafe-catalog.js';
import { named, version } from './versions.js';

const sizes = (code) => ({
  min: code.length,
  gzip: gzipSync(code, { level: 9 }).length,
  brotli: brotliCompressSync(code).length,
});

async function bundle(contents, plugins = []) {
  const out = await build({
    stdin: { contents, resolveDir: root, loader: 'js' },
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

const runtimes = {
  parla: [
    `@parlajs/react ${version('@parlajs/react')}, includes core`,
    `export { createParla, ParlaProvider, useParla, useLocale } from '@parlajs/react';`,
  ],
  i18next: [
    `i18next ${version('i18next')} + react-i18next ${version('react-i18next')}`,
    `import i18next from 'i18next'; export { i18next }; export { initReactI18next, useTranslation, I18nextProvider } from 'react-i18next';`,
  ],
  'i18next-icu': [
    `i18next ${version('i18next')} + react-i18next ${version('react-i18next')} + i18next-icu ${version('i18next-icu')}`,
    `import i18next from 'i18next'; import ICU from 'i18next-icu'; export { i18next, ICU }; export { initReactI18next, useTranslation, I18nextProvider } from 'react-i18next';`,
  ],
  'react-intl': [
    `${named('react-intl')} (includes the ICU parser)`,
    `export { createIntl, IntlProvider, useIntl, FormattedMessage } from 'react-intl';`,
  ],
  lingui: [
    `@lingui/core ${version('@lingui/core')} + @lingui/react ${version('@lingui/react')}`,
    `export { i18n, setupI18n } from '@lingui/core'; export { I18nProvider, useLingui, Trans } from '@lingui/react';`,
  ],
  paraglide: [
    `${named('paraglide')} (generated runtime, no React binding)`,
    `export { getLocale, setLocale, locales } from './.tmp/paraglide/out/runtime.js'; export { plural } from './.tmp/paraglide/out/registry.js';`,
  ],
  'typesafe-i18n': [
    `${named('typesafe-i18n')} + typesafe-i18n/react`,
    `export { i18n, i18nObject } from 'typesafe-i18n'; export { initI18nReact } from 'typesafe-i18n/react';`,
  ],
};

const minify = async (path) => {
  const { code } = await transform(readFileSync(path, 'utf8'), { minify: true });
  return Buffer.from(code);
};
// Counted as runtime above.
const paraglideRuntime = {
  name: 'paraglide-runtime',
  setup: (plugin) =>
    plugin.onResolve({ filter: /\/(?:runtime|registry)\.js$/ }, (args) => ({
      path: args.path,
      external: true,
    })),
};

const payloads = async () => ({
  parla: [`${named('parla')} compiled chunk (minified JS)`, await minify(parla.chunkPath)],
  i18next: [
    `${named('i18next')} JSON (\`{{var}}\`, \`_one\`/\`_other\` plurals)`,
    Buffer.from(JSON.stringify(catalogs.i18next)),
  ],
  'i18next-icu': [
    `${named('i18next-icu')} / ${named('react-intl')} JSON (ICU strings, parsed in the browser)`,
    Buffer.from(JSON.stringify(catalogs.icu)),
  ],
  lingui: [`${named('lingui')} compiled catalog (minified JS)`, await minify(lingui.compiledPath)],
  paraglide: [
    `${named('paraglide')} message functions (minified JS)`,
    await bundle(`export * as m from './.tmp/paraglide/out/messages.js';`, [paraglideRuntime]),
  ],
  'typesafe-i18n': [
    `${named('typesafe-i18n')} locale (minified JS, parsed in the browser)`,
    await minify(join(typesafe.outdir, 'en/index.js')),
  ],
});

export async function measureRuntime() {
  return Promise.all(
    Object.entries(runtimes).map(async ([id, [label, entry]]) => ({
      id,
      label,
      ...sizes(await bundle(entry)),
    })),
  );
}

export async function measureChunk() {
  return Object.entries(await payloads()).map(([id, [label, code]]) => ({
    id,
    label,
    ...sizes(code),
  }));
}

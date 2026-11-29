import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

import { catalogs } from '../../src/fixtures.js';
import { named } from '../../src/versions.js';

import { dir, outdir } from './paths.js';

export async function setup() {
  const { compile } = await import('@inlang/paraglide-js');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'project.inlang'), { recursive: true });
  mkdirSync(join(dir, 'messages'));
  writeFileSync(join(dir, 'messages/en.json'), JSON.stringify(catalogs.paraglide));
  writeFileSync(
    join(dir, 'project.inlang/settings.json'),
    JSON.stringify({
      baseLocale: 'en',
      locales: ['en'],
      // Local, never a CDN.
      modules: [createRequire(import.meta.url).resolve('@inlang/plugin-message-format')],
      'plugin.inlang.messageFormat': { pathPattern: './messages/{locale}.json' },
    }),
  );
  await compile({
    project: join(dir, 'project.inlang'),
    outdir,
    // The default's cookie is browser-only.
    strategy: ['globalVariable', 'baseLocale'],
    isDevelopment: 'false',
    // For the types project.
    emitTsDeclarations: true,
    emitGitIgnore: false,
    emitPrettierIgnore: false,
    emitReadme: false,
  });
}

export const runtime = {
  label: `${named('paraglide')} (generated runtime, no React binding)`,
  entry: `export { getLocale, setLocale, locales } from './.tmp/out/runtime.js'; export { plural } from './.tmp/out/registry.js';`,
};

// Counted as runtime above.
const external = {
  name: 'paraglide-runtime',
  setup: (plugin) =>
    plugin.onResolve({ filter: /\/(?:runtime|registry)\.js$/ }, (args) => ({
      path: args.path,
      external: true,
    })),
};

export const chunk = {
  label: `${named('paraglide')} message functions (minified JS)`,
  code: ({ bundle }) => bundle(`export * as m from './.tmp/out/messages.js';`, [external]),
};

export const types = ({ calls }) => ({
  'usage.ts': `import { m } from '../out/messages.js';
${calls((key, params) => `m.${key}(${params})`)}`,
});

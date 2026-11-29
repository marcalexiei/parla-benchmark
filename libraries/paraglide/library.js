import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

import { bundle } from '../../src/build.js';
import { catalogs } from '../../src/fixtures.js';
import { named } from '../../src/versions.js';

// What Paraglide's own per-locale build passes, and defines per locale.
const staticLocale = '/** @type {any} */ (globalThis).__PARAGLIDE_STATIC_LOCALE__';
export const define = { 'globalThis.__PARAGLIDE_STATIC_LOCALE__': '"en"' };

export async function setup(dir) {
  const { compile } = await import('@inlang/paraglide-js');
  mkdirSync(join(dir, 'project.inlang'));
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
    outdir: join(dir, 'out'),
    isServer: 'false',
    isDevelopment: 'false',
    experimentalStaticLocale: staticLocale,
    // For the types project.
    emitTsDeclarations: true,
    emitGitIgnore: false,
    emitPrettierIgnore: false,
    emitReadme: false,
  });
  // Names each message without keeping its key, as an app's calls do.
  writeFileSync(
    join(dir, 'app.js'),
    `import { m } from './out/messages.js';\nexport default [${Object.keys(catalogs.paraglide)
      .map((key) => `m.${key}`)
      .join(', ')}];\n`,
  );
}

export const runtime = {
  label: `${named('paraglide')} (generated runtime, no React binding)`,
  entry: `export { getLocale, setLocale, locales } from './out/runtime.js'; export { plural } from './out/registry.js';`,
};

export const chunk = {
  label: `${named('paraglide')} message functions (minified JS, one locale's build)`,
  // Bundled with the runtime, which then is in a chunk of its own.
  code: async () => {
    const { app } = await bundle('paraglide', {
      input: { app: './.tmp/app.js', runtime: './.tmp/runtime.js' },
      define,
    });
    return app;
  },
};

export const types = ({ calls }) => ({
  'usage.ts': `import { m } from '../out/messages.js';
${calls((key, params) => `m.${key}(${params})`)}`,
});

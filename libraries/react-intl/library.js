import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { catalogs } from '../../src/fixtures.js';
import { named } from '../../src/versions.js';

// https://formatjs.github.io/docs/guides/advanced-usage
export function setup(dir) {
  const source = join(dir, 'source.json');
  writeFileSync(source, JSON.stringify(catalogs.icu));
  execFileSync(
    join(import.meta.dirname, 'node_modules/.bin/formatjs'),
    ['compile', source, '--format', 'simple', '--ast', '--out-file', join(dir, 'en.json')],
    { stdio: 'inherit' },
  );
}

/** The documented alias for precompiled messages. */
export const plugins = [
  {
    name: 'no-parser',
    resolveId: {
      filter: { id: /^@formatjs\/icu-messageformat-parser$/ },
      handler(id, importer) {
        return this.resolve(`${id}/no-parser.js`, importer);
      },
    },
  },
];

export const runtime = {
  label: `${named('react-intl')} (without the ICU parser)`,
  entry: `export { createIntl, createIntlCache, IntlProvider, RawIntlProvider, useIntl, FormattedMessage } from 'react-intl';`,
};

export const chunk = {
  label: `${named('react-intl')} JSON (precompiled ASTs)`,
  file: './.tmp/en.json',
};

const args = (key) => {
  if (key.startsWith('greet')) {
    return '{ readonly name: string }';
  }
  return key.startsWith('count') ? '{ readonly count: number | bigint }' : '{}';
};

export const types = ({ calls, keys }) => ({
  'usage.ts': `import { createIntl } from 'react-intl';

declare global {
  namespace FormatjsIntl {
    interface MessageArguments {
${keys.map((key) => `      ${key}: ${args(key)};`).join('\n')}
    }
    interface Message {
      ids: keyof MessageArguments;
    }
  }
}
const intl = createIntl({ locale: 'en' });
${calls((key, params) => `intl.formatMessage({ id: '${key}' }${params && `, ${params}`})`)}`,
});

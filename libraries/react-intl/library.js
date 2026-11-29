import { catalogs } from '../../src/fixtures.js';
import { named } from '../../src/versions.js';

export const runtime = {
  label: `${named('react-intl')} (includes the ICU parser)`,
  entry: `export { createIntl, IntlProvider, useIntl, FormattedMessage } from 'react-intl';`,
};

export const types = ({ calls, object }) => ({
  'messages.ts': object(catalogs.icu),
  'usage.ts': `import { createIntl } from 'react-intl';
import messages from './messages.js';

declare global {
  namespace FormatjsIntl {
    interface Message {
      ids: keyof typeof messages;
    }
  }
}
const intl = createIntl({ locale: 'en', messages });
${calls((key, params) => `intl.formatMessage({ id: '${key}' }${params && `, ${params}`})`)}`,
});

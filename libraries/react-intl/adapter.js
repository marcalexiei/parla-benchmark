import { createIntl } from 'react-intl';

import { catalogs } from '../../src/fixtures.js';

// A copy, as if parsed from JSON, so memory.js counts it here.
const messages = structuredClone(catalogs.icu);

const create = () => createIntl({ locale: 'en', messages });
export const formatter = () => {
  const intl = create();
  return (key, params) => intl.formatMessage({ id: key }, params);
};
export const calls = ({ greet, count }) => {
  const intl = create();
  return {
    plain: () => intl.formatMessage({ id: 'plain42' }),
    interpolation: () => intl.formatMessage({ id: 'greet7' }, greet),
    plural: () => intl.formatMessage({ id: 'count7' }, count),
    cold: () => create().formatMessage({ id: 'plain1' }),
  };
};

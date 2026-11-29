import { createIntl, createIntlCache } from 'react-intl';

const create = async () => {
  const { default: messages } = await import('./.tmp/en.json');
  return createIntl({ locale: 'en', messages }, createIntlCache());
};
export const formatter = async () => {
  const intl = await create();
  return (key, params) => intl.formatMessage({ id: key }, params);
};
export const calls = async () => {
  const intl = await create();
  return {
    plain: () => intl.formatMessage({ id: 'plain42' }),
    interpolation: (params) => intl.formatMessage({ id: 'greet7' }, params),
    plural: (params) => intl.formatMessage({ id: 'count7' }, params),
    cold: async () => {
      const fresh = await create();
      return fresh.formatMessage({ id: 'plain1' });
    },
  };
};

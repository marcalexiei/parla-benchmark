import { m } from './.tmp/out/messages.js';

// No instance and no load, so no cold start: an app imports the messages it calls.
export const formatter = () => {
  // `import/namespace` cannot check a key it only sees once compiled.
  const messages = m;
  return (key, params) => messages[key](params);
};
export const calls = ({ greet, count }) => ({
  plain: () => m.plain42(),
  interpolation: () => m.greet7(greet),
  plural: () => m.count7(count),
});

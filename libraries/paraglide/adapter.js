import { m } from './.tmp/out/messages.js';

// No instance and no load, so no cold start: an app imports the messages it calls.
export const formatter = () => {
  // `import/namespace` cannot check a key it only sees once compiled.
  const messages = m;
  return (key, params) => messages[key](params);
};
export const calls = () => ({
  plain: () => m.plain42(),
  interpolation: (params) => m.greet7(params),
  plural: (params) => m.count7(params),
});

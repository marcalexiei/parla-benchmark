/** Calls per sample: one is shorter than reading the clock. */
export const BATCH = 1000;

const sync = (call, params) => () => {
  let length = 0;
  for (let i = 0; i < BATCH; i += 1) {
    length += call(params[i]).length;
  }
  return length;
};

const async = (call, params) => async () => {
  let length = 0;
  for (let i = 0; i < BATCH; i += 1) {
    // oxlint-disable-next-line no-await-in-loop -- one at a time is what is timed
    const text = await call(params[i]);
    length += text.length;
  }
  return length;
};

/** A sample of `call` with each of `BATCH` params, run once so that V8, having seen every library, inlines none. */
export async function batched(call, params = []) {
  const sample = call(params[0]) instanceof Promise ? async(call, params) : sync(call, params);
  await sample();
  return sample;
}

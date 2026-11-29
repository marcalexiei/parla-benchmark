/** Calls per sample: one is shorter than reading the clock. */
export const BATCH = 1000;

const sync = (call) => () => {
  let length = 0;
  for (let i = 0; i < BATCH; i += 1) {
    length += call().length;
  }
  return length;
};

const async = (call) => async () => {
  let length = 0;
  for (let i = 0; i < BATCH; i += 1) {
    // oxlint-disable-next-line no-await-in-loop -- one at a time is what is timed
    const text = await call();
    length += text.length;
  }
  return length;
};

/** A sample of `call`, run once so that V8, having seen every library, inlines none. */
export async function batched(call) {
  const sample = call() instanceof Promise ? async(call) : sync(call);
  await sample();
  return sample;
}

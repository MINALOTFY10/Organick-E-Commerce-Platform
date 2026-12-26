// The API sleeps when nobody uses it and needs up to a minute to wake up. The shop does not wait for that.
const PATIENCE_MS = 2_000;

/** Never fails: when the API does not answer in time, visitors get `instead`. The answer that comes later is for the next visitor. */
export async function inTime<T>(answer: Promise<T>, instead: T): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooSlow = new Promise<T>((resolve) => {
    timer = setTimeout(resolve, PATIENCE_MS, instead);
  });
  return Promise.race([answer.catch(() => instead), tooSlow]).finally(() => clearTimeout(timer));
}

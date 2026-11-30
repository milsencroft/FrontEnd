/** Counts requests to the backend that are still running, so the opening screen can wait for the first page's data. */
let pending = 0;
export const pendingRequests = () => pending;
export function track<T>(p: Promise<T>): Promise<T> {
  pending++;
  const done = () => { pending = Math.max(0, pending - 1); };
  p.then(done, done);
  return p;
}

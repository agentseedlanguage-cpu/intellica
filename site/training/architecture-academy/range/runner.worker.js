// Runs one simulation off the page's main thread so the controls stay responsive. Receives { id, args }, answers { id, result } or { id, error }.
import { simulate } from './engine.mjs';
self.onmessage = (e) => {
  const { id, args } = e.data || {};
  try { self.postMessage({ id, result: simulate(args) }); } catch (err) { self.postMessage({ id, error: String(err && err.message || err) }); }
};

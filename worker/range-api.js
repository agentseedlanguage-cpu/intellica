// Range server re-run: a Cloudflare Pages Function, same origin (/api/range/...). Stateless: no database, no secrets, nothing stored.
// POST /api/range/verify  { lab, kind, engine, seed, controls, claimed: { inputHash, resultHash } } re-runs the simulation and says whether the hashes match.
// GET  /api/range/status  says whether re-running is switched on here. It is off unless the environment variable RANGE_VERIFY is "1",
// because one run costs roughly a third of a second of processor time, more than the 10 ms the free Workers plan allows. Set it on a plan that allows it
// (see docs/architecture-academy/RANGE-LAB-GUIDE.md). Reviewers can always re-run offline: node tools/arch-academy/verify-range-receipts.mjs <exported file>.
import { verifySubmission, LABS, MAX_BODY_BYTES } from '../site/training/architecture-academy/range/verify.mjs';
import { ENGINE_VERSION } from '../site/training/architecture-academy/range/engine.mjs';

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
const bad = (m, s = 400) => json({ error: m }, s);
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const enabled = (env) => env?.RANGE_VERIFY === '1';

export async function handle({ request, env }) {
  const route = new URL(request.url).pathname.replace(/^\/api\/range\/?/, '').replace(/\/$/, '');
  try {
    if (route === 'status') { if (request.method !== 'GET') return bad('Use GET.', 405); return json({ enabled: enabled(env), engine: ENGINE_VERSION, labs: Object.keys(LABS) }); }
    if (route === 'verify') {
      if (request.method !== 'POST') return bad('Use POST.', 405);
      if (!enabled(env)) return bad('Server re-run is not switched on for this site.', 503);
      if (!(request.headers.get('content-type') || '').includes('application/json')) return bad('Send JSON.', 415);
      const text = await request.text();
      if (text.length > MAX_BODY_BYTES) return bad('That submission is too large.', 413);
      let sub; try { sub = JSON.parse(text); } catch { return bad('That is not valid JSON.'); }
      const r = await verifySubmission(sub, sha);
      if (r.reason === 'unknown-lab') return bad('Unknown lab.', 404);
      if (!r.receipt) return bad('This submission is not valid: ' + r.reason + '.', r.reason === 'engine-version' ? 409 : 400);
      return json({ verified: r.ok, reason: r.reason, passed: r.passed, engine: ENGINE_VERSION, receipt: r.receipt });
    }
    return bad('Not found.', 404);
  } catch {
    return bad('The Range check is busy. Please try again in a moment.', 503);
  }
}

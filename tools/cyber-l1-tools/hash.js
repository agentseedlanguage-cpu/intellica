import { $, el } from '/kit/dom.js';
import { sha256Hex, toUtc, registerRow, REGISTER_HEAD } from './data.js';

const root = $('[data-hash]');
const ta = $('[data-text]', root), outHash = $('[data-hex]', root), file = $('[data-file]', root);
let current = '';
const show = (hex, label) => { current = hex; outHash.textContent = hex ? hex : 'Nothing hashed yet.'; $('[data-what]', root).textContent = label; };
ta.addEventListener('input', async () => { show(ta.value ? await sha256Hex(ta.value) : '', ta.value ? `Hash of the ${new TextEncoder().encode(ta.value).length} bytes typed above (exactly as written, no added newline).` : ''); });
file.addEventListener('change', async () => { const f = file.files[0]; if (!f) return; show(await sha256Hex(await f.arrayBuffer()), `Hash of the file ${f.name} (${f.size} bytes). The file never leaves this page.`); });
$('[data-compare]', root).addEventListener('input', (e) => {
  const want = e.target.value.trim().toLowerCase(), v = $('[data-verdict]', root);
  if (!want) { v.textContent = ''; return; }
  v.className = want === current ? 'verdict is-allow' : 'verdict is-deny'; v.textContent = !current ? 'Hash something first.' : want === current ? 'Match: the bytes are identical to what was hashed.' : 'No match: the bytes are different.';
});
const reg = $('[data-reg]', root); let n = 0; const rows = [];
$('[data-add]', root).addEventListener('click', () => {
  if (!current) return; n++;
  rows.push(registerRow(`E${n}`, { what: $('[data-r-what]', root).value, source: $('[data-r-src]', root).value, by: $('[data-r-by]', root).value, utc: $('[data-r-utc]', root).value, hash: current, notes: $('[data-r-notes]', root).value }));
  reg.value = [...REGISTER_HEAD, ...rows].join('\n');
});
const z = (s) => $(s, root);
const conv = () => { const r = toUtc(z('[data-t]').value, z('[data-off]').value); z('[data-utc]').textContent = r ? `${r.time} UTC${r.dayShift ? (r.dayShift > 0 ? ' (next day)' : ' (previous day)') : ''}` : 'Enter a time like 05:58:44.'; };
z('[data-t]').addEventListener('input', conv); z('[data-off]').addEventListener('input', conv); conv();

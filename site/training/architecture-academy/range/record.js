// Decision-record box: saves the learner's text in this browser only and lets them download it. Nothing is sent anywhere.
const ta = document.getElementById('rg-record-text'), dl = document.getElementById('rg-record-dl');
const LABID = document.getElementById('lab-root')?.dataset.lab || 'lunchtime-spike';
const KEY = 'range.' + LABID + '.record';
if (ta) {
  try { ta.value = localStorage.getItem(KEY) || ''; } catch { /* storage may be blocked */ }
  ta.addEventListener('input', () => { try { localStorage.setItem(KEY, ta.value); } catch { /* ignore */ } });
}
if (dl && ta) dl.addEventListener('click', () => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ta.value], { type: 'text/plain' })); a.download = 'decision-record-' + LABID + '.txt';
  document.body.append(a); a.click(); a.remove();
});

// Level 2 practice-tool pages for the Cyber Security Academy: the API authorisation test bench and the log redaction workbench.
// Called by tools/cyber-level-course.mjs (writeLevelEngine) for Level 2. Same shell, styles and conventions as the Level 1 tools.
import fs from 'node:fs';
import path from 'node:path';
import { page, esc as xesc } from '../training-shell.mjs';

export function writeTools2(L, out, w) {
  const base = `${w.path}course/lab/`, put = (rel, txt) => { const f = path.join(out, 'lab', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
  const src = path.resolve(L.toolDir);
  put('tools/data.js', fs.readFileSync(path.join(src, 'data.mjs'), 'utf8'));
  for (const f of ['apitest.js', 'redact.js', 'labs.js']) put(`tools/${f}`, fs.readFileSync(path.join(src, f), 'utf8'));
  put('tools/tools.css', fs.readFileSync(path.resolve('tools/cyber-tools/tools.css'), 'utf8') + '\n.xt textarea, .xt input[type=text], .xt input[type=number], .xt select { background: transparent; color: var(--text-hi); border: 1px solid var(--line-hi); border-radius: 4px; padding: var(--s2); font: inherit; max-width: 100%; }\n.xt textarea { width: 100%; }\n.xt pre { white-space: pre-wrap; word-break: break-word; font-family: ui-monospace, monospace; border: 1px solid var(--line-hi); border-radius: 4px; padding: var(--s2); }\n.xt .grid2 { display: grid; gap: var(--s3); grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }\n.xt .rules li.ok::marker { content: "✓ "; } .xt .rules li.bad::marker { content: "✗ "; }\n');
  const nav = (here) => `<nav class="subnav" aria-label="Practice tools"><p class="crumb"><a href="/training/">Training</a><span aria-hidden="true"> / </span><a href="${w.path}">${xesc(w.title)}</a><span aria-hidden="true"> / </span>${here}</p><a class="sn-code" href="/training/my-courses/">Enter access code</a></nav>`;
  const css = [`${base}tools/tools.css`];
  const hero = (kicker, h, lead) => `<section class="t-hero t-hero-single"><div class="t-hero-copy"><p class="eyebrow">${kicker}</p><h1>${h}</h1><p class="lead">${lead}</p></div></section>`;
  const api = `${nav('API authorisation test bench')}
    ${hero('Practice tool', 'API authorisation test bench', 'A small orders API with four missing controls. Send requests by hand as alice, bob or ops to find the flaws, switch the controls on, then run the regression suite: every negative test must be denied and every utility test must still work.')}
    <div class="xt" data-api>
      <div class="grid2">
        <div>
          <h2>Controls</h2>
          <ul class="rules" data-controls></ul>
          <label>Seed (changes the order ids and owners) <input type="number" min="1" step="1" value="1" data-seed></label>
          <p data-ids class="muted small"></p>
          <p><button class="btn btn-ghost" type="button" data-reset>New run with this seed</button></p>
        </div>
        <div>
          <h2>Send a request</h2>
          <label>Caller <select data-as></select></label>
          <label>Method <select data-method><option>GET</option><option>PATCH</option><option>POST</option><option>DELETE</option></select></label>
          <label>Path, for example /orders/1004 or /export <input type="text" data-path value="/export"></label>
          <label>JSON body (optional), for example {"note":"hello"} <textarea data-body rows="2" spellcheck="false"></textarea></label>
          <p><button class="btn btn-primary" type="button" data-send>Send</button></p>
          <ul class="rules" data-log aria-live="polite"></ul>
        </div>
      </div>
      <p><button class="btn btn-primary" type="button" data-run>Run the regression suite</button></p>
      <div data-out aria-live="polite"></div>
      <p class="muted small">Everything here is synthetic and runs in your browser. The tool teaches how to design and run authorisation tests; it tests nothing real.</p>
    </div>
    <script type="module" src="${base}tools/apitest.js"></script>`;
  const rd = `${nav('Log redaction workbench')}
    ${hero('Practice tool', 'Log redaction workbench', 'Eight made-up log lines hold emails, phone numbers, a test card number, a token and a key, next to the request, order and trace numbers engineers need. Choose redaction rules until nothing sensitive shows and nothing useful is destroyed.')}
    <div class="xt" data-redact>
      <div class="grid2">
        <div>
          <h2>Rules</h2>
          <ul class="rules" data-rules></ul>
          <label>Seed <input type="number" min="1" step="1" value="3" data-seed></label>
          <p><button class="btn btn-primary" type="button" data-check>Check the result</button></p>
        </div>
        <div>
          <h2>Before</h2><pre data-before></pre>
          <h2>After</h2><pre data-after></pre>
        </div>
      </div>
      <div data-out aria-live="polite"></div>
      <p class="muted small">Every value is invented. Good redaction is tested in both directions: it must remove what is sensitive and keep what engineers need to follow a request.</p>
    </div>
    <script type="module" src="${base}tools/redact.js"></script>`;
  const LABP = [
    ['inject', 'Injection replay', 'Replay eight inputs through a toy support agent and choose the defences that stop every planted instruction while legitimate requests still work.'],
    ['mcp', 'MCP trust inspector', 'Send nine calls through a client to made-up tool servers and choose the checks that make each attack fail closed.'],
    ['rag', 'RAG and memory poisoning bench', 'Stop a planted instruction and a cross-tenant leak in a small knowledge index, including long-term memory and deletion.'],
    ['sandbox', 'Sandbox policy simulator', 'Run eight tasks through a made-up agent runner and choose the isolation policy that stops every escape, including a file a trusted tool runs later, while ordinary work still runs.'],
    ['supply', 'Supply-chain verifier', 'Decide which of nine artifacts may be promoted: tampered files, look-alike publishers, builds from a fork, a fresh release with valid provenance, install-time payloads, unsafe model formats and rollback.'],
    ['gate', 'Release gate', 'Choose the checks a release gate needs to stop nine defects in an agent-connected application, including a fix that does not fix, without failing good changes on noise.'],
  ];
  for (const [id, title, lead] of LABP) {
    const body = `${nav(title)}
    ${hero('Practice tool', title, lead + ' It is a simulation of the design decisions with made-up data: it models decisions and does not test a real agent, server or index.')}
    <div class="xt" data-lab="${id}">
      <div class="grid2">
        <div>
          <h2>Defences</h2>
          <ul class="rules" data-controls></ul>
          <label>Seed (changes the made-up numbers and names) <input type="number" min="1" step="1" value="1" data-seed></label>
          <p><button class="btn btn-primary" type="button" data-run>Replay the cases</button></p>
        </div>
        <div><h2>Result</h2><div data-out aria-live="polite"></div></div>
      </div>
      <p class="muted small">Everything here is synthetic and runs in your browser. A pass shows the design logic holds in this model, not that a real system is safe.</p>
    </div>
    <script type="module" src="${base}tools/labs.js"></script>`;
    put(`${id}/index.html`, page({ title: `${title} | Application Cyber Security`, description: lead, canonicalPath: `${base}${id}/`, body, css }));
  }
  const T = 'Application Cyber Security';
  put('apitest/index.html', page({ title: `API authorisation test bench | ${T}`, description: 'Find missing authorisation checks in a small made-up API, switch on controls and run a regression suite of negative and utility tests.', canonicalPath: `${base}apitest/`, body: api, css }));
  put('redact/index.html', page({ title: `Log redaction workbench | ${T}`, description: 'Choose redaction rules for made-up log lines and check that nothing sensitive survives and nothing needed for debugging is lost.', canonicalPath: `${base}redact/`, body: rd, css }));
}

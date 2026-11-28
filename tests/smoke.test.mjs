import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// Load js/app.js in a minimal headless sandbox to test taxonomy & engine math
const code = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const noop = () => {};
const fakeEl = () => ({
  innerHTML: '', textContent: '', value: '', checked: false, disabled: false,
  style: {}, dataset: {},
  classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
  addEventListener: noop, setAttribute: noop, getAttribute: () => '',
  querySelectorAll: () => [], contains: () => false,
  cloneNode: () => fakeEl(), replaceWith: noop,
  getContext: () => ({})
});
const sandbox = {
  console, Math, Date, Map, Set, Array, Object, Number, String, RegExp, Error, JSON, URL, Blob,
  URLSearchParams, setTimeout: noop, clearTimeout: noop, performance: { now: () => 0 },
  window: { addEventListener: noop, location: { hash: '', href: 'https://example.github.io/AntiATS/' }, history: { replaceState: noop }, matchMedia: () => ({ matches: false }), scrollTo: noop, print: noop },
  document: {
    documentElement: { setAttribute: noop, classList: { add: noop, remove: noop } },
    body: { appendChild: noop, removeChild: noop },
    activeElement: { tagName: 'BODY' },
    getElementById: () => fakeEl(),
    querySelector: () => fakeEl(),
    querySelectorAll: () => [],
    createElement: () => fakeEl(),
    addEventListener: noop
  },
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  navigator: {},
  lucide: { createIcons: noop },
  Chart: function() { this.destroy = noop; }
};
vm.createContext(sandbox);
vm.runInContext(code + '\nthis.__exports = { DOMAIN_TAXONOMY, JUDGING_MODES, SAMPLE_RESUMES, state, runAtsEngine };', sandbox);

const { DOMAIN_TAXONOMY, JUDGING_MODES, SAMPLE_RESUMES, state, runAtsEngine } = sandbox.__exports;
const domainKeys = Object.keys(DOMAIN_TAXONOMY);
let roleCount = 0;

// 1. Validate every single domain & role schema
for (const dKey of domainKeys) {
  const d = DOMAIN_TAXONOMY[dKey];
  const weightSum = Object.values(d.weights).reduce((a, b) => a + b, 0);
  assert.equal(weightSum, 100, `Domain ${dKey} weights must sum to 100 (got ${weightSum})`);
  for (const [rKey, r] of Object.entries(d.roles)) {
    roleCount++;
    assert.ok(r.title && r.coreSkills.length >= 6 && r.tools.length >= 5 && r.standards.length >= 3, `Invalid schema for ${dKey}.${rKey}`);
  }
}

// 2. Validate score & dimension reconciliation across all 4 judging modes
for (const mode of Object.keys(JUDGING_MODES)) {
  state.judgingMode = mode;
  state.customWeights = null;
  for (const [sKey, s] of Object.entries(SAMPLE_RESUMES)) {
    const rep = runAtsEngine(s.text, s.domain, s.role, s.level, '', { pageCount: 1, hasMultiColumnHint: false, hasTables: false, isLowTextPdf: false, fileExt: 'pdf' });
    const dedSum = Math.round(rep.deductions.reduce((a, b) => a + b.points, 0) * 10) / 10;
    assert.equal(rep.totalDeducted, Math.min(100, dedSum), `totalDeducted mismatch in ${mode}/${sKey}`);
    assert.equal(rep.score, Math.max(0, Math.min(100, Math.round(100 - rep.totalDeducted))), `score mismatch in ${mode}/${sKey}`);
    const dimEarnedSum = Math.round(rep.dimensions.reduce((a, b) => a + b.earned, 0) * 10) / 10;
    const dimDedSum = Math.round(rep.dimensions.reduce((a, b) => a + b.deducted, 0) * 10) / 10;
    assert.equal(Math.round((dimEarnedSum + dimDedSum) * 10) / 10, 100, `Dimension earned+deducted !== 100 in ${mode}/${sKey}`);
  }
}

console.log(`PASS: Verified ${domainKeys.length} domains, ${roleCount} roles, and 100% score/dimension reconciliation across all ${Object.keys(JUDGING_MODES).length} judging modes.`);

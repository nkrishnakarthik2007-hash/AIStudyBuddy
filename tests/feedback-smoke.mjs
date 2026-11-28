import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../support.html', import.meta.url), 'utf8');
for (const id of ['category', 'summary', 'description', 'steps', 'version', 'public-consent']) {
  assert.match(html, new RegExp('id="' + id + '"'));
}
assert.match(html, /type="checkbox" required/);
assert.match(html, /aria-live="polite"/);
assert.match(html, /public GitHub issue draft/);
assert.match(html, /does not collect analytics or attach browser logs/);

let submit;
let navigated = '';
const values = {
  category: { value: 'Bug report' },
  summary: { value: 'Example issue' },
  description: { value: 'The page did not respond.' },
  steps: { value: '1. Open the page' },
  version: { value: 'AI Buddy website — static site' },
};
const form = { addEventListener: (_event, callback) => { submit = callback; }, reportValidity: () => true };
vm.runInNewContext(fs.readFileSync(new URL('../feedback.js', import.meta.url), 'utf8'), {
  document: { getElementById: (id) => id === 'feedback-form' ? form : id === 'feedback-status' ? { textContent: '' } : values[id] },
  URL,
  window: { location: { assign: (url) => { navigated = url; } } },
});
submit({ preventDefault() {} });
const parsed = new URL(navigated);
assert.equal(parsed.pathname, '/nkrishnakarthik2007-hash/AIStudyBuddy/issues/new');
assert.equal(parsed.searchParams.get('title'), '[AI Buddy] Bug report: Example issue');
assert.match(parsed.searchParams.get('body'), /No logs, prompts, conversations or files were attached/);

console.log('AI Buddy feedback form smoke tests passed.');

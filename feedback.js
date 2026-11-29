const form = document.getElementById('feedback-form');
const status = document.getElementById('feedback-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const value = (id) => document.getElementById(id).value.trim();
  const title = '[AI Buddy] ' + value('category') + ': ' + value('summary');
  const body = [
    '### Category',
    value('category'),
    '### Description',
    value('description'),
    '### Steps to reproduce',
    value('steps') || 'Not provided',
    '### App version',
    value('version'),
    '---',
    'Submitted through the AI Buddy support page. No logs, prompts, conversations or files were attached.',
  ].join('\n\n');

  const url = new URL('https://github.com/nkrishnakarthik2007-hash/AIStudyBuddy/issues/new');
  url.searchParams.set('title', title);
  url.searchParams.set('body', body);
  window.location.assign(url.toString());
});

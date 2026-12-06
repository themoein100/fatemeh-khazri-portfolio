/* Contact note form (from the final-page design). */
(() => {
  const form = document.querySelector('[data-fk-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-fk-note-status]');
  const date = form.querySelector('[data-fk-note-date]');
  if (date) date.textContent = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date());

  // Notes are delivered by FormSubmit (formsubmit.co) to this address. The very
  // first note only triggers an activation email there; delivery starts once
  // the link in it has been clicked.
  const CONTACT_EMAIL = 'www.teresakhzri@gmail.com';
  const ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
  const button = form.querySelector('.fk-note-send');
  let sending = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !email || !message) {
      status.textContent = 'Please complete all three fields before sending.';
      return;
    }

    sending = true;
    if (button) button.disabled = true;
    status.textContent = 'Sending your note…';
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 20000);

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message, _subject: `Portfolio message from ${name}`, _template: 'table' }),
        signal: abort.signal
      });
      const result = await response.json();
      // FormSubmit answers 200 with success "false" when it did not deliver.
      if (!response.ok || String(result.success) !== 'true') throw new Error(result.message || `HTTP ${response.status}`);
      form.reset();
      status.textContent = 'Thank you. Your note has been sent.';
    } catch (error) {
      console.error('Contact note was not sent:', error);
      status.textContent = `Your note could not be sent. Please try again, or write to ${CONTACT_EMAIL}.`;
    } finally {
      clearTimeout(timeout);
      sending = false;
      if (button) button.disabled = false;
    }
  });
})();

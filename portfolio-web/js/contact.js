/* Contact note form (from the final-page design). */
(() => {
  const form = document.querySelector('[data-fk-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-fk-note-status]');
  const date = form.querySelector('[data-fk-note-date]');
  if (date) date.textContent = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date());

  // Set this to Fatemeh's preferred receiving email to enable real message delivery.
  const CONTACT_EMAIL = 'teresakhzri@gmail.com';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !email || !message) {
      status.textContent = 'Please complete all three fields before sending.';
      return;
    }
    if (!CONTACT_EMAIL) {
      status.textContent = 'The note is ready. Add the portfolio owner’s receiving email to activate sending.';
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = 'Your email app is opening with the note ready to send.';
  });
})();

(() => {
  const form = document.querySelector('[data-application-form]');
  if (!form) return;
  const status = form.querySelector('.application-status');
  const submit = form.querySelector('[type="submit"]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    data.consent = form.elements.consent.checked;
    submit.disabled = true;
    status.classList.remove('is-error');
    status.textContent = 'Submitting your application…';
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Please try again.');
      status.textContent = 'Application saved locally. Reference: ' + result.reference;
      form.reset();
    } catch (error) {
      status.classList.add('is-error');
      status.textContent = error.message || 'Unable to submit. Please try again.';
    } finally {
      submit.disabled = false;
    }
  });
})();

(() => {
  const form = document.querySelector('[data-application-form]');
  if (!form) return;
  const status = form.querySelector('.application-status');
  const submit = form.querySelector('[type="submit"]');
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (!local) {
    submit.innerHTML = 'Continue to email <span aria-hidden="true">→</span>';
    status.textContent = 'Your email app will open with your application. Send the email to complete your enquiry.';
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    data.consent = form.elements.consent.checked;
    if (!local) {
      const body = [
        'DIMS application enquiry',
        'Name: ' + data.name,
        'Phone: ' + data.phone,
        'Email: ' + data.email,
        'Programme: ' + data.programme,
        'Qualification: ' + data.qualification,
        'District: ' + (data.district || 'Not provided')
      ].join('\n');
      status.textContent = 'Please send the prepared email from your email app to complete your enquiry.';
      location.href = 'mailto:deogarhims@gmail.com?subject=' +
        encodeURIComponent('DIMS ' + data.programme + ' application enquiry') +
        '&body=' + encodeURIComponent(body);
      return;
    }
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

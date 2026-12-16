const $ = (id) => document.getElementById(id);
const steps = ['step-email', 'step-code', 'step-request', 'step-done'];
let email = '';
let token = '';
let verified = '';

function show(step) {
  steps.forEach((id) => { $(id).hidden = id !== step; });
  $('message').textContent = '';
  const field = $(step).querySelector('input, select');
  if (field) field.focus();
}

async function post(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed. Please try again.');
  return data;
}

function onSubmit(formId, action) {
  $(formId).addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = event.target.querySelector('button[type="submit"]');
    button.disabled = true;
    $('message').textContent = 'Please wait...';
    try {
      await action();
    } catch (err) {
      $('message').textContent = err.message;
    } finally {
      button.disabled = false;
    }
  });
}

onSubmit('step-email', async () => {
  email = $('email').value;
  const data = await post('/api/send-otp', { email });
  token = data.token;
  show('step-code');
  $('message').textContent = data.demoCode
    ? `Demo mode: no email is sent. Your code is ${data.demoCode}.`
    : `We sent a 6-digit code to ${email}.`;
});

onSubmit('step-code', async () => {
  verified = (await post('/api/verify-otp', { token, code: $('code').value })).verified;
  show('step-request');
});

onSubmit('step-request', async () => {
  const { reference, demo } = await post('/api/submit-request', {
    verified,
    type: $('type').value,
    details: $('details').value,
  });
  show('step-done');
  $('reference').textContent = reference;
  if (demo) $('message').textContent = 'Demo mode: this request was not sent or saved.';
});

$('change-email').addEventListener('click', () => {
  $('code').value = '';
  show('step-email');
});

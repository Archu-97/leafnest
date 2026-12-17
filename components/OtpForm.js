import { useState } from 'react';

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

export default function OtpForm() {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [code, setCode] = useState('');
  const [type, setType] = useState('access');
  const [details, setDetails] = useState('');
  const [token, setToken] = useState('');
  const [verified, setVerified] = useState('');
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = (action) => async (event) => {
    event.preventDefault();
    setBusy(true);
    setMessage('Please wait...');
    try {
      await action();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };

  const sendCode = submit(async () => {
    const transactionId = document.querySelector('input[name="da-transaction-id"]')?.value;
    const data = await post('/api/send-otp', { email, transactionId });
    setToken(data.token);
    setCode('');
    setStep('code');
    setMessage(data.demoCode
      ? `Demo mode: no email is sent. Your code is ${data.demoCode}.`
      : `We sent a 6-digit code to ${email}.`);
  });

  const verifyCode = submit(async () => {
    const data = await post('/api/verify-otp', { token, code });
    setVerified(data.verified);
    setStep('request');
    setMessage('');
  });

  const sendRequest = submit(async () => {
    const data = await post('/api/submit-request', { verified, type, details });
    setReference(data.reference);
    setStep('done');
    setMessage(data.demo ? 'Demo mode: this request was not sent or saved.' : '');
  });

  return (
    <div className="card">
      {step === 'email' && (
        <form onSubmit={sendCode}>
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <label className="consent">
            <input
              type="checkbox"
              required
              da-trigger="leaf_nest"
              da-trigger-mode="silent"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              I consent to my data being processed to respond to my enquiry <span className="required">*</span>{' '}
              <a href="#" da-trigger="leaf_nest">View Details</a>
            </span>
          </label>
          <button className="button" type="submit" disabled={busy}>Send code</button>
        </form>
      )}
      {step === 'code' && (
        <form onSubmit={verifyCode}>
          <label htmlFor="code">6-digit code</label>
          <input id="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required autoFocus value={code} onChange={(e) => setCode(e.target.value)} />
          <button className="button" type="submit" disabled={busy}>Verify</button>
          <button className="link" type="button" onClick={() => { setStep('email'); setMessage(''); }}>Change email or resend</button>
        </form>
      )}
      {step === 'request' && (
        <form onSubmit={sendRequest}>
          <label htmlFor="type">Request type</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="access">Access my data</option>
            <option value="correct">Correct my data</option>
            <option value="delete">Delete my data</option>
            <option value="optout">Stop marketing emails</option>
          </select>
          <label htmlFor="details">Details (optional)</label>
          <textarea id="details" rows={4} maxLength={2000} value={details} onChange={(e) => setDetails(e.target.value)} />
          <button className="button" type="submit" disabled={busy}>Submit request</button>
        </form>
      )}
      {step === 'done' && (
        <>
          <h3>Request received</h3>
          <p>Your reference number is <strong>{reference}</strong>.</p>
        </>
      )}
      <p id="message" role="status" aria-live="polite">{message}</p>
    </div>
  );
}

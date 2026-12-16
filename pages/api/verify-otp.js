import { VERIFIED_TTL_MS, limited, sign, verify, handler } from '../../lib/otp-server';

export default handler(async (body, req, res) => {
  const token = String(body.token || '');
  if (limited(`verify:${token}`, 5, 10 * 60 * 1000)) {
    return res.status(429).json({ error: 'Too many attempts. Request a new code.' });
  }

  const data = verify(token, String(body.code || '').trim());
  if (!data) return res.status(400).json({ error: 'Incorrect or expired code.' });

  const verified = sign({ email: data.email, verified: true, exp: Date.now() + VERIFIED_TTL_MS });
  res.status(200).json({ verified });
});

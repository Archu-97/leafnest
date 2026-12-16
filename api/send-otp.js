const crypto = require('crypto');
const { OTP_TTL_MS, isDemo, limited, sign, cleanEmail, sendMail, handler } = require('./_shared');

module.exports = handler(async (body, req, res) => {
  const email = cleanEmail(body.email);
  if (!email) return res.status(400).json({ error: 'Enter a valid email address.' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  if (limited(`send:${email}`, 1, 60 * 1000) || limited(`ip:${ip}`, 10, 60 * 60 * 1000)) {
    return res.status(429).json({ error: 'Too many requests. Please wait a minute.' });
  }

  const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
  const token = sign({ email, exp: Date.now() + OTP_TTL_MS, id: crypto.randomUUID() }, code);

  if (isDemo()) return res.status(200).json({ token, demoCode: code });

  await sendMail(
    email,
    'Your verification code',
    `Your verification code is ${code}. It expires in 10 minutes.\n\nIf you did not request this, you can ignore this email.`
  );

  res.status(200).json({ token });
});

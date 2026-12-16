const crypto = require('crypto');
const { isDemo, limited, verify, sendMail, handler } = require('./_shared');

const TYPES = {
  access: 'Access my data',
  correct: 'Correct my data',
  delete: 'Delete my data',
  optout: 'Stop marketing emails',
};

module.exports = handler(async (body, req, res) => {
  const data = verify(body.verified);
  if (!data || !data.verified) {
    return res.status(401).json({ error: 'Verification expired. Please verify your email again.' });
  }
  if (!Object.hasOwn(TYPES, body.type)) return res.status(400).json({ error: 'Choose a request type.' });
  if (limited(`submit:${data.email}`, 3, 60 * 60 * 1000)) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  const reference = `PR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const details = String(body.details || '').slice(0, 2000);

  if (isDemo()) return res.status(200).json({ reference, demo: true });

  await sendMail(
    process.env.SUPPORT_EMAIL || process.env.SMTP_USER,
    `Privacy request ${reference}: ${TYPES[body.type]}`,
    `Reference: ${reference}\nVerified email: ${data.email}\nRequest: ${TYPES[body.type]}\n\nDetails:\n${details || '(none)'}`,
    data.email
  );

  res.status(200).json({ reference });
});

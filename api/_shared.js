const crypto = require('crypto');
const nodemailer = require('nodemailer');

const OTP_TTL_MS = 10 * 60 * 1000;
const VERIFIED_TTL_MS = 15 * 60 * 1000;

// In-memory limits are per serverless instance, so they are best effort only.
const hits = new Map();

function limited(key, max, windowMs) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= max) return true;
  recent.push(now);
  hits.set(key, recent);
  return false;
}

// Without mail settings the site runs in demo mode: codes are shown on screen and nothing is emailed.
function isDemo() {
  return !process.env.SMTP_USER || !process.env.SMTP_PASS;
}

function secret() {
  if (isDemo()) return 'demo-only-secret';
  if (!process.env.OTP_SECRET) throw new Error('OTP_SECRET is not set');
  return process.env.OTP_SECRET;
}

function hmac(value) {
  return crypto.createHmac('sha256', secret()).update(value).digest('base64url');
}

function sign(data, extra = '') {
  const payload = Buffer.from(JSON.stringify(data)).toString('base64url');
  return `${payload}.${hmac(`${payload}.${extra}`)}`;
}

function verify(token, extra = '') {
  const [payload, sig] = String(token || '').split('.');
  if (!payload || !sig) return null;
  const expected = Buffer.from(hmac(`${payload}.${extra}`));
  const given = Buffer.from(sig);
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
  const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
  return data.exp > Date.now() ? data : null;
}

function cleanEmail(value) {
  const email = String(value || '').trim().toLowerCase();
  return email.length <= 254 && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ? email : null;
}

async function sendMail(to, subject, text, replyTo) {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST, SMTP_PORT, SITE_NAME } = process.env;
  if (!SMTP_USER || !SMTP_PASS) throw new Error('SMTP_USER or SMTP_PASS is not set');
  const port = Number(SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transport.sendMail({
    from: { name: SITE_NAME || 'Privacy Center', address: SMTP_USER },
    to,
    subject,
    text,
    replyTo,
  });
}

function handler(fn) {
  return async (req, res) => {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    try {
      await fn(req.body || {}, req, res);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Something went wrong. Please try again later.' });
    }
  };
}

module.exports = { OTP_TTL_MS, VERIFIED_TTL_MS, isDemo, limited, sign, verify, cleanEmail, sendMail, handler };

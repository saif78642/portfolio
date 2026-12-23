import nodemailer from 'nodemailer';

const createTransport =
  nodemailer.createTransport || nodemailer.default?.createTransport;

const DEFAULT_TO = 'imohammadsaifkhan@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map();

const BASE_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

function respond(status, body, extraHeaders = {}) {
  return {
    status,
    headers: { ...BASE_HEADERS, ...extraHeaders },
    body,
  };
}

function cleanHeader(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t\0]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function checkRateLimit(clientIp) {
  const now = Date.now();
  for (const [ip, timestamps] of rateBuckets.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
    if (active.length === 0) {
      rateBuckets.delete(ip);
    } else if (active.length !== timestamps.length) {
      rateBuckets.set(ip, active);
    }
  }

  const key = clientIp || 'unknown';
  const current = rateBuckets.get(key) || [];
  if (current.length >= RATE_MAX_REQUESTS) {
    return false;
  }
  current.push(now);
  rateBuckets.set(key, current);
  return true;
}

export async function processContactSubmission({
  method,
  bodyText,
  clientIp = 'unknown',
  env = {},
}) {
  if (method === 'OPTIONS') {
    return respond(204, null, { Allow: 'POST, OPTIONS' });
  }
  if (method !== 'POST') {
    return respond(
      405,
      { ok: false, error: 'Method not allowed.' },
      { Allow: 'POST, OPTIONS' }
    );
  }

  let data;
  try {
    data = JSON.parse(bodyText || '{}');
  } catch {
    return respond(400, { ok: false, error: 'Invalid JSON payload.' });
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return respond(400, { ok: false, error: 'Invalid request payload.' });
  }

  // Honeypot spam trap: quietly accept bot submissions without sending mail
  if (typeof data.website === 'string' && data.website.trim().length > 0) {
    return respond(200, { ok: true, filtered: true });
  }

  if (!checkRateLimit(clientIp)) {
    return respond(429, {
      ok: false,
      error:
        'Too many messages sent recently. Please wait a few minutes or email directly.',
    });
  }

  const name = cleanHeader(data.name);
  if (name.length < 2 || name.length > 100) {
    return respond(400, {
      ok: false,
      field: 'name',
      error: 'Please enter your name (at least 2 characters).',
    });
  }

  const email = cleanHeader(data.email);
  if (email.length < 5 || email.length > 254 || !EMAIL_RE.test(email)) {
    return respond(400, {
      ok: false,
      field: 'email',
      error: 'Please enter a valid email address.',
    });
  }

  const rawSubject = cleanHeader(data.subject || '');
  if (rawSubject.length > 140) {
    return respond(400, {
      ok: false,
      field: 'subject',
      error: 'Subject must be 140 characters or fewer.',
    });
  }
  const subject = rawSubject || `Portfolio inquiry from ${name}`;

  const message =
    typeof data.message === 'string'
      ? data.message.replace(/\0/g, '').trim()
      : '';
  if (message.length < 10 || message.length > 5000) {
    return respond(400, {
      ok: false,
      field: 'message',
      error: 'Please write a short message (at least 10 characters).',
    });
  }

  if (typeof createTransport !== 'function') {
    return respond(500, {
      ok: false,
      error: 'Mail transport failed to initialize on the server.',
    });
  }

  const streamOnly = String(env.SMTP_STREAM_ONLY || '').toLowerCase() === 'true';
  const host = cleanHeader(env.SMTP_HOST || 'smtp.gmail.com');
  const port = Number(env.SMTP_PORT || 465);
  const secure =
    env.SMTP_SECURE !== undefined && env.SMTP_SECURE !== ''
      ? String(env.SMTP_SECURE).toLowerCase() === 'true'
      : port === 465;
  const smtpUser = cleanHeader(env.SMTP_USER || '');
  const rawPass = typeof env.SMTP_PASS === 'string' ? env.SMTP_PASS.trim() : '';
  const smtpPass = host.toLowerCase().includes('gmail.com')
    ? rawPass.replace(/\s+/g, '')
    : rawPass;

  let transporter;
  if (streamOnly) {
    transporter = createTransport({ jsonTransport: true });
  } else {
    if (!smtpUser || !smtpPass) {
      return respond(503, {
        ok: false,
        code: 'SMTP_NOT_CONFIGURED',
        error:
          'Email transport is not configured on this server yet. You can send your message directly with the email link below.',
      });
    }
    transporter = createTransport({
      host,
      port,
      secure,
      pool: false,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
  }

  const to = cleanHeader(env.CONTACT_TO || DEFAULT_TO);
  const from =
    cleanHeader(env.CONTACT_FROM || '') ||
    `"Mohammad Saif Khan Portfolio" <${smtpUser || DEFAULT_TO}>`;

  const text = [
    `New portfolio message from ${name} <${email}>`,
    `Subject: ${subject}`,
    '',
    message,
  ].join('\n');

  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;line-height:1.55;color:#111318;">
      <p style="margin:0 0 12px;"><strong>New portfolio inquiry</strong></p>
      <p style="margin:0 0 4px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 4px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin:0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border:0;border-top:1px solid #d5dbe4;margin:16px 0;" />
      <p style="margin:0;white-space:pre-wrap;">${escapeHtml(message).replace(/\r?\n/g, '<br />')}</p>
    </div>
  `.trim();

  try {
    const info = await transporter.sendMail({
      from,
      to,
      replyTo: { name, address: email },
      subject: `[Portfolio] ${subject}`,
      text,
      html,
    });
    return respond(200, { ok: true, messageId: info.messageId });
  } catch (err) {
    console.error(
      'contact sendMail failed:',
      err && err.code ? err.code : 'UNKNOWN',
      err && err.message ? err.message : ''
    );
    return respond(502, {
      ok: false,
      code: 'SMTP_SEND_FAILED',
      error:
        'Could not reach the mail server right now. Please use the direct email link below so your message is not lost.',
    });
  }
}

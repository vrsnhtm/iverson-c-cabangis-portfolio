/**
 * Contact form endpoint for Vercel.
 *
 * Required environment variables:
 *   RESEND_API_KEY      - API key from https://resend.com/api-keys
 *   CONTACT_TO_EMAIL    - inbox that receives the messages
 *   CONTACT_FROM_EMAIL  - verified sender, e.g. "Portfolio <hello@yourdomain.com>"
 *
 * The visitor's email address is used as Reply-To. The API key never reaches
 * the browser.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 254, message: 3000 };

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

function cleanHeader(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return sendJson(res, 400, { error: 'Invalid request.' });
    }
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return sendJson(res, 400, { error: 'Invalid request.' });
  }

  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return sendJson(res, 200, { ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const fields = {};
  if (name.length < 2) fields.name = 'Enter your name (at least 2 characters).';
  if (name.length > LIMITS.name) fields.name = `Name must be ${LIMITS.name} characters or fewer.`;
  if (email.length > LIMITS.email || !EMAIL_RE.test(email)) {
    fields.email = 'Enter a valid email address.';
  }
  if (message.length < 10) fields.message = 'Enter a message of at least 10 characters.';
  if (message.length > LIMITS.message) {
    fields.message = `Message must be ${LIMITS.message} characters or fewer.`;
  }
  if (Object.keys(fields).length > 0) {
    return sendJson(res, 422, { error: 'Please check the form fields and try again.', fields });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = cleanHeader(process.env.CONTACT_TO_EMAIL);
  const from = cleanHeader(process.env.CONTACT_FROM_EMAIL);

  if (!apiKey || !to || !from) {
    console.error('Contact form is missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL.');
    return sendJson(res, 503, { error: 'The contact form is not set up yet.' });
  }
  if (!EMAIL_RE.test(to)) {
    console.error('CONTACT_TO_EMAIL is not a valid email address.');
    return sendJson(res, 503, { error: 'The contact form is not set up yet.' });
  }

  const subject = cleanHeader(`Portfolio inquiry from ${name}`);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');

  const text = [
    'New message from your portfolio contact form',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    'Message:',
    message
  ].join('\n');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#141815;max-width:640px">
      <h2 style="margin:0 0 16px;font-size:20px">New portfolio message</h2>
      <p style="margin:0 0 8px"><strong>Name:</strong> ${safeName}</p>
      <p style="margin:0 0 16px"><strong>Email:</strong> ${safeEmail}</p>
      <div style="padding:16px;border-radius:12px;background:#f6f3eb;white-space:normal">${safeMessage}</div>
    </div>
  `.trim();

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: [email],
        subject,
        text,
        html
      })
    });

    let data = null;
    try {
      data = await emailResponse.json();
    } catch {
      data = null;
    }

    if (!emailResponse.ok) {
      console.error('Resend rejected the contact email:', emailResponse.status, data && data.message ? data.message : 'unknown error');
      return sendJson(res, 502, { error: 'The email service could not send your message. Please try again.' });
    }

    return sendJson(res, 200, { ok: true });
  } catch (error) {
    console.error('Contact email request failed:', error && error.message ? error.message : error);
    return sendJson(res, 502, { error: 'The email service could not send your message. Please try again.' });
  }
};

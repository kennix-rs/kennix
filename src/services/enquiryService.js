/**
 * The website's enquiry form → the KENNIX backend (kennix-rs/kennix-backend), which makes a
 * Telesales lead assigned round-robin, or adds the enquiry to the person's open lead.
 *
 *   POST /public/enquiries/  {name, mobile, email, location, interest, idempotencyKey, website}
 *
 * The idempotency key is one per filled-in form, so a retried request never makes a second lead.
 * "website" is the honeypot: hidden from people, so only a bot fills it in.
 */
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1').replace(/\/$/, '');

const FIELD_LABELS = {
  name: 'Full name',
  mobile: 'Mobile number',
  email: 'Email address',
  location: 'City / project location',
  interest: 'What you are interested in',
};

export function newEnquiryKey() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export async function submitEnquiry(form, { idempotencyKey, honeypot = '' }) {
  let response;
  try {
    response = await fetch(`${API_URL}/public/enquiries/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, idempotencyKey, website: honeypot }),
    });
  } catch {
    throw new Error('We could not reach KENNIX. Check your connection and try again.');
  }
  if (response.ok) return;
  const data = await response.json().catch(() => ({}));
  if (response.status === 429) {
    throw new Error('Too many enquiries from this connection. Please wait a minute and try again.');
  }
  const field = Object.keys(data.fields || {})[0];
  if (response.status === 400 && field) {
    const label = FIELD_LABELS[field] || 'One of the fields';
    throw new Error(`${label}: ${[].concat(data.fields[field])[0]}`);
  }
  throw new Error('We could not send your enquiry. Please try again in a moment.');
}

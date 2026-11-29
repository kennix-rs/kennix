/**
 * The Client Portal on the KENNIX backend (kennix-rs/kennix-backend): the code is emailed through
 * AWS SES and the journeys come from Telesales and Sales. Same methods as LocalClientPortalService.
 *
 *   POST /portal/auth/code/    {email}        → same answer for every email (no account discovery)
 *   POST /portal/auth/verify/  {email, code}  → a token valid for 12 hours
 *   GET  /portal/me/           Authorization: Client <token>
 *
 * On staging the backend can also return the code (previewCode) so the demo customers can sign in
 * without a mailbox.
 */
import { demoCustomers } from '../data/clientPortalDemo';
import { ClientPortalError, normaliseEmail } from './clientPortalService';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1').replace(/\/$/, '');
const SESSION_KEY = 'kennix.client-portal.api-session.v1';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function call(method, path, body, token) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Client ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ClientPortalError('Could not reach KENNIX. Check your connection and try again.', 'network');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 429 && !data.message) throw new ClientPortalError('Too many attempts. Wait a minute and try again.', 'rate_limited');
    throw new ClientPortalError(data.message || 'Something went wrong. Try again.', data.code || 'error');
  }
  return data;
}

function readSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; }
}

export class ApiClientPortalService {
  constructor(clock = () => Date.now()) {
    this.clock = clock;
  }

  async requestCode(rawEmail) {
    const email = normaliseEmail(rawEmail);
    if (!EMAIL_PATTERN.test(email)) throw new ClientPortalError('Enter a valid email address', 'invalid_email');
    const now = this.clock();
    const answer = await call('POST', '/portal/auth/code/', { email });
    return { email, expiresAt: now + answer.expiresIn * 1000, resendAt: now + answer.resendAfter * 1000, previewCode: answer.previewCode || undefined };
  }

  async verifyCode(rawEmail, rawCode) {
    const email = normaliseEmail(rawEmail);
    const code = String(rawCode || '').replace(/\D/g, '');
    const now = this.clock();
    const answer = await call('POST', '/portal/auth/verify/', { email, code });
    const session = { email, signedInAt: now, expiresAt: now + answer.expiresIn * 1000, token: answer.token };
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch { /* signed in for this page view only */ }
    return session;
  }

  currentSession() {
    const session = readSession();
    return session?.token && session.expiresAt > this.clock() ? session : null;
  }

  signOut() {
    try { localStorage.removeItem(SESSION_KEY); } catch { /* nothing to clear */ }
  }

  /** The signed-in customer and the customer's view of each journey, newest first. */
  async myAccount() {
    const session = this.currentSession();
    if (!session) throw new ClientPortalError('Your session has ended. Sign in again.', 'signed_out');
    try {
      const me = await call('GET', '/portal/me/', undefined, session.token);
      return { name: me.customer.name, email: me.customer.email, city: me.customer.city || '', journeys: me.journeys };
    } catch (error) {
      if (error.code === 'not_signed_in' || error.code === 'session_expired') this.signOut();
      throw error;
    }
  }

  /** The demo customers seeded on staging (same emails as the preview). */
  demoEmails() {
    return demoCustomers.map((customer) => ({ name: customer.name, email: customer.email }));
  }
}

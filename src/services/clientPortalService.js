/**
 * Client Portal sign-in: a customer enters the email KENNIX has on file and gets a 6-digit code.
 * There is no password. This preview keeps everything in the browser and shows the code on screen;
 * ApiClientPortalService (apiClientPortalService.js, VITE_DATA_MODE=api) has the same methods, emails
 * the code (kennix-backend, AWS SES) and reads the customer's journeys from the backend.
 *
 * The limits match the agent registration form and are the ones the backend will enforce: a code
 * expires after 10 minutes, a new one can be sent after 30 seconds, at most 3 codes per email in
 * 15 minutes, and 5 wrong tries void a code. A signed-in customer stays signed in for 12 hours.
 *
 * Privacy: an email KENNIX doesn't know gets the same "if we know this email, we've sent a code"
 * answer, so the form can't be used to find out who is a customer.
 */
import { demoCustomers } from '../data/clientPortalDemo';

export const OTP_TTL_MS = 10 * 60_000;
export const RESEND_AFTER_MS = 30_000;
export const SEND_WINDOW_MS = 15 * 60_000;
export const MAX_SENDS = 3;
export const MAX_TRIES = 5;
export const SESSION_TTL_MS = 12 * 60 * 60_000;

const OTP_KEY = 'kennix.client-portal.otp.v1';
const SESSION_KEY = 'kennix.client-portal.session.v1';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class ClientPortalError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}

function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable: the code still works this page view */ }
}

function randomCode() {
  const value = new Uint32Array(1);
  crypto.getRandomValues(value);
  return String(value[0] % 1_000_000).padStart(6, '0');
}

export const normaliseEmail = (value) => String(value || '').trim().toLowerCase();

export class LocalClientPortalService {
  constructor(clock = () => Date.now(), customers = demoCustomers) {
    this.clock = clock;
    this.customers = customers;
  }

  findCustomer(email) {
    return this.customers.find((customer) => normaliseEmail(customer.email) === email) || null;
  }

  /** Always answers the same way; `previewCode` is set only in this preview and only for known emails. */
  async requestCode(rawEmail) {
    const email = normaliseEmail(rawEmail);
    if (!EMAIL_PATTERN.test(email)) throw new ClientPortalError('Enter a valid email address', 'invalid_email');
    const now = this.clock();
    const all = read(OTP_KEY, {});
    const previous = all[email];
    const recent = (previous?.sentAt ?? []).filter((at) => now - at < SEND_WINDOW_MS);
    if (recent.length && now - recent[recent.length - 1] < RESEND_AFTER_MS) {
      const wait = Math.ceil((RESEND_AFTER_MS - (now - recent[recent.length - 1])) / 1000);
      throw new ClientPortalError(`Wait ${wait} seconds before asking for a new code`, 'too_soon');
    }
    if (recent.length >= MAX_SENDS) throw new ClientPortalError('Too many codes requested for this email. Try again in 15 minutes.', 'rate_limited');
    const known = Boolean(this.findCustomer(email));
    // Unknown emails are rate-limited too, but get no usable code.
    const code = known ? randomCode() : null;
    all[email] = { code, expiresAt: now + OTP_TTL_MS, tries: 0, sentAt: [...recent, now] };
    write(OTP_KEY, all);
    return { email, expiresAt: now + OTP_TTL_MS, resendAt: now + RESEND_AFTER_MS, previewCode: code || undefined };
  }

  async verifyCode(rawEmail, rawCode) {
    const email = normaliseEmail(rawEmail);
    const code = String(rawCode || '').replace(/\D/g, '');
    const now = this.clock();
    const all = read(OTP_KEY, {});
    const record = all[email];
    if (!record || record.expiresAt < now) throw new ClientPortalError('This code has expired. Ask for a new one.', 'expired');
    if (record.tries >= MAX_TRIES) throw new ClientPortalError('Too many wrong tries. Ask for a new code.', 'locked');
    if (!record.code || code !== record.code) {
      record.tries += 1;
      write(OTP_KEY, all);
      const left = MAX_TRIES - record.tries;
      throw new ClientPortalError(
        left ? `That code is not right. ${left} ${left === 1 ? 'try' : 'tries'} left.` : 'Too many wrong tries. Ask for a new code.',
        left ? 'wrong_code' : 'locked',
      );
    }
    delete all[email];
    write(OTP_KEY, all);
    const session = { email, signedInAt: now, expiresAt: now + SESSION_TTL_MS };
    write(SESSION_KEY, session);
    return session;
  }

  currentSession() {
    const session = read(SESSION_KEY, null);
    return session && session.expiresAt > this.clock() && this.findCustomer(session.email) ? session : null;
  }

  signOut() {
    try { localStorage.removeItem(SESSION_KEY); } catch { /* nothing to clear */ }
  }

  /** The signed-in customer and their journeys, newest first. */
  async myAccount() {
    const session = this.currentSession();
    if (!session) throw new ClientPortalError('Your session has ended. Sign in again.', 'signed_out');
    const customer = this.findCustomer(session.email);
    const journeys = [...customer.journeys].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return { name: customer.name, email: customer.email, city: customer.city, journeys };
  }

  /** Emails the preview accepts, for the "Demo access" list. */
  demoEmails() {
    return this.customers.map((customer) => ({ name: customer.name, email: customer.email }));
  }
}

/** `VITE_DATA_MODE=api` uses the KENNIX backend; anything else keeps the browser preview. */
export const DATA_MODE = import.meta.env.VITE_DATA_MODE === 'api' ? 'api' : 'local';

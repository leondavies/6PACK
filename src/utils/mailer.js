import { createHmac, timingSafeEqual } from 'node:crypto';

// Server only. Sends through Brevo, which also holds the mailing list.
// Setup is in docs/email.md.

const API = 'https://api.brevo.com/v3';
const TOKEN_DAYS = 7;

const config = () => ({
  key: process.env.BREVO_API_KEY,
  lists: { newsletter: Number(process.env.BREVO_LIST_ID), program: Number(process.env.BREVO_PROGRAM_LIST_ID) },
  from: process.env.EMAIL_FROM || 'info@6pack.co.nz',
});

export const emailEnabled = () => Boolean(config().key && config().lists.newsletter);
export const programEnabled = () => Boolean(config().key && config().lists.program);

export const validEmail = (email) =>
  typeof email === 'string' && email.length <= 254 && /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[a-z]{2,}$/i.test(email);

async function brevo(path, body, method = 'POST') {
  const response = await fetch(`${API}/${path}`, {
    method,
    headers: { 'api-key': config().key, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    // The code says what went wrong. The message can repeat the address, so leave it out of the logs.
    const { code } = await response.json().catch(() => ({}));
    throw new Error(`Brevo ${path.split('/')[0]} failed: ${response.status} ${code || ''}`);
  }
}

export const sendEmail = (to, { subject, html, text }, tag) =>
  brevo('smtp/email', {
    sender: { name: '6Pack NZ', email: config().from },
    replyTo: { name: '6Pack NZ', email: 'info@6pack.co.nz' },
    to: [{ email: to }],
    subject,
    htmlContent: html,
    textContent: text,
    tags: [tag],
  });

// Brevo's unsubscribe blocks every email to an address but leaves it on its lists. Joining
// again lifts the block, so take the address off the other list first, or its emails would
// start again without anyone asking for them.
export async function addToList(email, list) {
  const { key, lists } = config();
  const contact = `contacts/${encodeURIComponent(email)}`;
  const response = await fetch(`${API}/${contact}`, { headers: { 'api-key': key, accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
  if (!response.ok && response.status !== 404) throw new Error(`Brevo contact lookup failed: ${response.status}`);

  if (response.ok && (await response.json()).emailBlacklisted) {
    const others = Object.entries(lists).filter(([name, id]) => name !== list && id).map(([, id]) => id);
    return brevo(contact, { listIds: [lists[list]], ...(others.length && { unlinkListIds: others }), emailBlacklisted: false }, 'PUT');
  }
  return brevo('contacts', { email, listIds: [lists[list]], updateEnabled: true });
}

// The confirm link carries a signed address and list name, so nothing is stored until it is used.
const sign = (payload) => createHmac('sha256', config().key).update(`confirm:${payload}`).digest('base64url');

export function confirmToken(email, list) {
  const payload = Buffer.from(JSON.stringify([email, Date.now() + TOKEN_DAYS * 864e5, list])).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

// Gives { email, list }, or null if the link is wrong or too old
export function readToken(token) {
  if (typeof token !== 'string' || token.length > 1000) return null;
  const [payload, signature = ''] = token.split('.');
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const [email, expires, list = 'newsletter'] = JSON.parse(Buffer.from(payload, 'base64url').toString());
  return Date.now() < expires && config().lists[list] ? { email, list } : null;
}

// Only our own pages may call the email routes
export function sameSite(request) {
  try { return new URL(request.headers.get('origin')).host === request.headers.get('host'); } catch { return false; }
}

// Per server instance, so it slows abuse down rather than stopping it. Brevo's daily
// limit is the backstop.
const hits = new Map();
export function tooMany(key, limit, minutes = 60) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, times] of hits) if (times.at(-1) < now - 36e5) hits.delete(k);
  const recent = (hits.get(key) || []).filter((time) => time > now - minutes * 6e4);
  if (recent.length >= limit) return true;
  hits.set(key, [...recent, now]);
  return false;
}

export const clientIp = (request) => (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();

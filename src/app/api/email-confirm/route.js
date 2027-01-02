import { NextResponse } from 'next/server';
import { addToList, clientIp, emailEnabled, readToken, sameSite, tooMany } from '../../../utils/mailer';

const fail = (error, status) => NextResponse.json({ error }, { status });

// Adds a confirmed address to the mailing list. Called by the button on
// /email-confirm/, not by the link itself, because mail scanners open links.
export async function POST(request) {
  if (!emailEnabled()) return fail('Sign-up is not available at the moment.', 503);
  if (!sameSite(request)) return fail('Not allowed.', 403);
  if (tooMany(`confirm:${clientIp(request)}`, 20)) return fail('Please try again in an hour.', 429);

  const { token } = (await request.json().catch(() => null)) || {};
  const email = readToken(token);
  if (!email) return fail('This link has expired or is incomplete. Email yourself a plan again to get a new one.', 400);

  try {
    await addToList(email);
  } catch (error) {
    console.error('Email confirm:', error.message);
    return fail('We couldn’t sign you up just now. Please try the link again later.', 502);
  }
  return NextResponse.json({ ok: true });
}

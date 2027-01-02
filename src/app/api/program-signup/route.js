import { NextResponse } from 'next/server';
import { programEmail } from '../../../utils/programEmail';
import { clientIp, confirmToken, programEnabled, sameSite, sendEmail, tooMany, validEmail } from '../../../utils/mailer';

const fail = (error, status) => NextResponse.json({ error }, { status });

// Sends the confirm link for the six pack program list. Nothing is stored until the
// link is used, which /api/email-confirm handles.
export async function POST(request) {
  if (!programEnabled()) return fail('Sign-up is not available at the moment.', 503);
  if (!sameSite(request)) return fail('Not allowed.', 403);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return fail('Something went wrong. Please try again.', 400);

  // Hidden field that only bots fill in. Look successful so they move on.
  if (body.website) return NextResponse.json({ ok: true });

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (!validEmail(email)) return fail('Check the email address and try again.', 400);

  // Same counters as the plan email, so the two forms share one limit
  if (tooMany(`ip:${clientIp(request)}`, 5) || tooMany(`to:${email.toLowerCase()}`, 3)) {
    return fail('That’s a lot of emails. Please try again in an hour.', 429);
  }

  try {
    // After the #, so the token stays out of server logs and analytics
    await sendEmail(email, programEmail(`${request.headers.get('origin')}/email-confirm/#${confirmToken(email, 'program')}`), 'six-pack-program');
  } catch (error) {
    console.error('Program sign-up:', error.message);
    return fail('We couldn’t send the email. Please try again later.', 502);
  }
  return NextResponse.json({ ok: true });
}

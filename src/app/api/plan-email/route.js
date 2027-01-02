import { NextResponse } from 'next/server';
import { validAnswers } from '../../../utils/buildPlan';
import { planEmail } from '../../../utils/planEmail';
import { clientIp, confirmToken, emailEnabled, sameSite, sendEmail, tooMany, validEmail } from '../../../utils/mailer';

const fail = (error, status) => NextResponse.json({ error }, { status });

// Emails a plan to the visitor. Joining the mailing list takes a second step: the
// link in this email, handled by /api/email-confirm.
export async function POST(request) {
  if (!emailEnabled()) return fail('Email is not available at the moment.', 503);
  if (!sameSite(request)) return fail('Not allowed.', 403);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return fail('Something went wrong. Please try again.', 400);

  // Hidden field that only bots fill in. Look successful so they move on.
  if (body.website) return NextResponse.json({ ok: true });

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (!validEmail(email)) return fail('Check the email address and try again.', 400);
  if (!validAnswers(body.answers)) return fail('Something went wrong. Please build your plan again.', 400);

  if (tooMany(`ip:${clientIp(request)}`, 5) || tooMany(`to:${email.toLowerCase()}`, 3)) {
    return fail('That’s a lot of emails. Please try again in an hour.', 429);
  }

  const swaps = body.swaps && typeof body.swaps === 'object' ? body.swaps : {};
  // After the #, so the token stays out of server logs and analytics
  const confirmUrl = body.join === true ? `${request.headers.get('origin')}/email-confirm/#${confirmToken(email, 'newsletter')}` : null;

  try {
    await sendEmail(email, planEmail(body.answers, swaps, confirmUrl), 'workout-plan');
  } catch (error) {
    console.error('Plan email:', error.message);
    return fail('We couldn’t send the email. Please try again later, or print your plan instead.', 502);
  }
  return NextResponse.json({ ok: true });
}

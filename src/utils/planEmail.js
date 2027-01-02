import { buildPlan, questions } from './buildPlan.js';
import { howToRun, restText, sessionTitle } from './planText.js';

// Builds the plan email. Every word comes from our own data: answers and swaps are
// matched against fixed options first, so nothing a visitor types can reach it.

const SITE = 'https://www.6pack.co.nz';
const plannerUrl = `${SITE}/workout-planner/?utm_source=plan_email&utm_medium=email`;

export function planEmail(answers, swaps, confirmUrl) {
  const plan = buildPlan(answers, swaps);
  const label = (key) => questions[key].options.find(([value]) => value === answers[key])[1];
  const summary = `${label('goal')}, ${answers.days} days a week, ${answers.minutes} minutes, ${label('kit').toLowerCase()}.`;
  const steps = howToRun(answers);
  const safety = 'Stop if you feel sharp pain, chest pain or dizziness. This is general information, not medical advice.';
  const reason = 'You got this because someone asked for it to be sent to this address at www.6pack.co.nz. If that was not you, ignore it: you have not been added to any list.';
  const detail = (item) => `${item.sets} × ${item.reps}, rest ${restText(item.rest)}`;

  const confirmHtml = confirmUrl
    ? `<div style="border:2px solid #161616;padding:16px;margin:0 0 24px">
<p style="margin:0 0 12px"><strong>One more step to join our emails.</strong> Confirm and we’ll send you new plans, articles and offers. You can unsubscribe at any time.</p>
<a href="${confirmUrl}" style="display:inline-block;background:#161616;color:#ffffff;padding:12px 18px;font-weight:bold;text-decoration:none">Confirm my email</a>
</div>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="en-NZ"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Your 8-week plan</title></head>
<body style="margin:0;background:#ffffff;color:#161616;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5">
<div style="max-width:600px;margin:0 auto;padding:24px 16px">
<p style="margin:0 0 20px;padding-bottom:12px;border-bottom:3px solid #c4201d;font-size:24px;font-weight:bold">6Pack</p>
${confirmHtml}
<h1 style="margin:0 0 8px;font-size:30px;line-height:1.1">Your 8-week plan</h1>
<p style="margin:0 0 20px">${summary}</p>
${plan.notes.map((note) => `<p style="margin:0 0 20px;padding-left:12px;border-left:4px solid #161616">${note}</p>`).join('\n')}
<h2 style="margin:0 0 8px;font-size:20px">How to run it</h2>
<ol style="margin:0 0 24px;padding-left:22px">${steps.map(([title, text]) => `<li style="margin-bottom:6px"><strong>${title}</strong> ${text}</li>`).join('')}</ol>
${plan.sessions
  .map(
    (session) => `<h2 style="margin:28px 0 4px;font-size:22px">${sessionTitle(session)}</h2>
<p style="margin:0 0 8px;color:#525250">About ${session.minutes} minutes, including the warm-up.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:2px solid #161616;border-collapse:collapse">
${session.items
  .map(
    (item) => `<tr><td style="padding:12px 0;border-bottom:1px solid #dededb"><strong style="font-size:17px">${item.exercise.name}</strong><br>
<strong>${detail(item)}</strong><br><span style="color:#525250">${item.exercise.cue}</span></td></tr>`
  )
  .join('\n')}
</table>`
  )
  .join('\n')}
<p style="margin:28px 0 0">Move the days to suit your week, but keep the order and the gaps. ${safety}</p>
<p style="margin:16px 0 0"><a href="${plannerUrl}" style="color:#a31815">Open the workout planner</a></p>
<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #dededb;color:#525250;font-size:13px">${reason}<br><br>6Pack NZ, <a href="${SITE}/" style="color:#525250">www.6pack.co.nz</a>, info@6pack.co.nz. <a href="${SITE}/privacy/" style="color:#525250">Privacy policy</a></p>
</div></body></html>`;

  const text = [
    ...(confirmUrl ? [`One more step to join our emails. Confirm here, and unsubscribe at any time:\n${confirmUrl}`] : []),
    `YOUR 8-WEEK PLAN\n${summary}`,
    ...plan.notes,
    `HOW TO RUN IT\n${steps.map(([title, body]) => `- ${title} ${body}`).join('\n')}`,
    ...plan.sessions.map(
      (session) => `${sessionTitle(session).toUpperCase()}\n${session.items.map((item) => `- ${item.exercise.name}: ${detail(item)}`).join('\n')}`
    ),
    safety,
    `Workout planner: ${plannerUrl}`,
    `${reason}\n6Pack NZ, ${SITE}/, info@6pack.co.nz`,
  ].join('\n\n');

  return { subject: 'Your 8-week workout plan', html, text };
}

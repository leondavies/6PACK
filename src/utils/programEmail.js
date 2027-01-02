const SITE = 'https://www.6pack.co.nz';

// The confirm email for the six pack program list. No visitor input reaches it.
export function programEmail(confirmUrl) {
  const ask = 'Confirm your address and we’ll email you when the 12-week six pack program goes on sale. That’s all this list is for.';
  const reason = 'You got this because someone entered this address at www.6pack.co.nz. If that was not you, ignore it: you have not been added to any list.';

  const html = `<!DOCTYPE html>
<html lang="en-NZ"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Confirm your email</title></head>
<body style="margin:0;background:#ffffff;color:#161616;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5">
<div style="max-width:600px;margin:0 auto;padding:24px 16px">
<p style="margin:0 0 20px;padding-bottom:12px;border-bottom:3px solid #c4201d;font-size:24px;font-weight:bold">6Pack</p>
<h1 style="margin:0 0 12px;font-size:28px;line-height:1.1">One more step</h1>
<p style="margin:0 0 20px">${ask}</p>
<p style="margin:0 0 24px"><a href="${confirmUrl}" style="display:inline-block;background:#161616;color:#ffffff;padding:12px 18px;font-weight:bold;text-decoration:none">Confirm my email</a></p>
<p style="margin:0">The link works for seven days. You can unsubscribe at any time.</p>
<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #dededb;color:#525250;font-size:13px">${reason}<br><br>6Pack NZ, <a href="${SITE}/" style="color:#525250">www.6pack.co.nz</a>, info@6pack.co.nz. <a href="${SITE}/privacy/" style="color:#525250">Privacy policy</a></p>
</div></body></html>`;

  const text = [ask, confirmUrl, 'The link works for seven days. You can unsubscribe at any time.', `${reason}\n6Pack NZ, ${SITE}/, info@6pack.co.nz`].join('\n\n');
  return { subject: 'Confirm your email: six pack program', html, text };
}

# Email

Visitors can email themselves their workout plan and, if they tick a box and confirm
from their inbox, join the mailing list. A second form on
`/six-pack-program/` lets people ask to hear when the program is ready. All of it runs on [Brevo](https://www.brevo.com).
Each form is hidden until its settings below exist.

## Turn it on

1. Create a Brevo account. The free plan
   [sends 300 emails a day](https://help.brevo.com/hc/en-us/articles/208580669), shared
   between plans and newsletters.
2. Under senders and domains, add `6pack.co.nz` and create the DNS records Brevo shows.
   Without them the emails are likely to land in spam. Make sure `info@6pack.co.nz`
   can receive mail, because replies go there.
3. Create a contact list called "6Pack newsletter" and note its ID number.
4. Create an API key. If Brevo limits keys to known IP addresses, turn that off for this
   key: Vercel's addresses change.
5. In Vercel, add these for Production, then redeploy:

   | Name | Value |
   |---|---|
   | `BREVO_API_KEY` | the key. Mark it sensitive |
   | `BREVO_LIST_ID` | the list's number |
   | `BREVO_PROGRAM_LIST_ID` | a second list's number, called "Six pack program". Shows the form on `/six-pack-program/` |
   | `EMAIL_FROM` | only if not `info@6pack.co.nz` |

6. Build a plan on the site, tick the box, email it to yourself, confirm, and check that
   you appear in the Brevo list.

## How it works

- `/api/plan-email/` rebuilds the plan from the answers and sends it. Nothing typed by a
  visitor appears in the email.
- Ticking the box adds a confirm button to that email. Its link lasts seven days and
  opens `/email-confirm/`, where a button calls `/api/email-confirm/` to add the address.
- `/api/program-signup/` sends only a confirm link. The link says which list it is for, so the
  same page and route add the address to the program list.
- Changing `BREVO_API_KEY` cancels confirm links that have not been used.
- Limits: five emails an hour per visitor and three per address across both forms, counted per server, so
  treat them as a speed bump. If someone abuses the form, add a rate limit rule for
  `/api/plan-email` and `/api/program-signup` in Vercel's firewall.

## Rules for sending newsletters

- Only email people on the confirmed list. NZ law puts the
  [burden of proving consent](https://www.dia.govt.nz/Spam-Case-Studies) on the sender. Never import bought or
  collected addresses.
- Send from Brevo campaigns, which add the unsubscribe link, and say who you are with a
  contact address.
- The program list is only for news about the program. Do not send it newsletters or merge it
  into the newsletter list.
- Keep ads out of the plan email itself. People who did not tick the box only asked for
  their plan.

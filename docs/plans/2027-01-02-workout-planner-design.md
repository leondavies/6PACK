# Workout planner: questionnaire-based plans

**Date:** 2027-01-02
**Status:** Free version built. Trainer review and the paid version are still to do.

## Recommendation

Build a free workout planner at `/workout-planner/`. Visitors answer seven short
questions and get an 8-week plan they can edit, print and save on their device.
There is no account, no AI and no stored personal data. Sell a one-off upgrade
later, only if people use the free version.

## What the research says

| Finding | What it means for us |
|---|---|
| Free generators already exist, some advertising no signup ([LoadMuscle](https://loadmuscle.com/free-workout-planner), [MiniWebtool](https://miniwebtool.com/ai-workout-plan-generator/)). | A basic plan is hard to charge for. Compete on clear plans, NZ context and links to our guides. |
| Boostcamp puts questionnaire-built programmes in its paid tier, listed at US$4.99 a month on an annual plan ([Boostcamp](https://www.boostcamp.app/is-boostcamp-free)). | Some apps do charge for this, but cheaply. |
| NZ prices: Canterbury University lists a prescribed programme at $80, or $60 for students ([UC](https://www.canterbury.ac.nz/life/sports-fitness-and-recreation/group-fitness-fitness-services-and-specialty-courses/personal-training)). One NZ gym lists a 12-week plan at $22.50 a week ([The Workshop](https://trainerize.me/profile/theworkshop1)). | Those involve a real trainer. An automated plan has to cost much less. |
| ACSM's 2026 guidance: about 10 weekly sets per muscle group for growth, and 2-3 sets at about 80% of one-rep max for strength. Training to failure, equipment type and complex periodisation did not consistently matter ([ACSM](https://acsm.org/resistance-training-guidelines-update-2026/)). | Simple written rules are enough to build a sound plan. |
| Computer-tailored advice beats generic advice, but only slightly (g = 0.16, in people with or at risk of long-term conditions) ([JMIR 2023](https://www.jmir.org/2023/1/e46622)). | Do not promise that a personalised plan gets better results. |
| BetterMe, which sells quiz-based plans, has many complaints about unexpected renewals ([BBB](https://prod.bbb.org/us/ga/cumming/profile/mobile-apps/betterme-0443-91842647/complaints?page=2)). Subscription traps are a 2026/27 Commerce Commission priority ([ComCom](https://www.comcom.govt.nz/assets/Uploads/2026-27-Enforcement-and-compliance-priority-areas.pdf)). | No subscription, countdown timer or paywall after the quiz. |

These figures come from search summaries. Read the ACSM paper itself before
publishing training claims, and recheck prices before setting ours.

## Questions

1. Main goal: build muscle, get stronger, lose fat, or general fitness
2. Experience: new, 6 months or more, or 2 years or more
3. Days a week: 2, 3, 4 or 5
4. Time per session: 30, 45 or 60 minutes
5. Equipment: none, dumbbells, or full gym
6. Extra focus: none, abs, chest, back, legs, or shoulders and arms
7. Movements to leave out: jumping, overhead pressing, deep knee bending, or
   loaded hinging

A safety check comes first: the visitor confirms they are 18 or over and answers
whether they have chest pain, dizziness, a heart or other medical condition, a
current injury, or are pregnant or recently gave birth. Any yes means no plan is
generated, and the page suggests seeing a GP or physio first. Write our own
wording: reuse terms for the PAR-Q+ are unconfirmed, and the
[REPs NZ form](https://reps.org.nz/wp-content/uploads/2024/06/R3018_REPS-Prescreen-1.pdf)
is for its registered professionals only.

Weight and height are not asked. Food targets stay in the macro calculator, which
the plan links to. That calculator currently gives a weight-loss target at any
body weight, so block that goal below a BMI of 18.5 before linking to it.

## How a plan is built

- **Split:** full body for 2-3 days, upper/lower for 4, upper/lower plus a full
  body day for 5.
- **Exercises:** each session is a list of movement slots (squat, hinge, push,
  pull, single leg, core). Each slot is filled from the library by equipment,
  level and excluded movements.
- **Sets:** aim for about 10 weekly sets per muscle group for growth, and fewer
  for beginners. If the chosen time cannot fit that, cut sets and say so.
- **Reps:** lower reps for strength, moderate for muscle and fitness. The fat loss
  plan keeps the lifting and adds cardio; it does not claim to burn belly fat.
- **Progression:** add reps until the top of the range, then add weight. Use the
  same rule for all 8 weeks.
- **Editing:** swap any exercise for another that fits the same slot, or change an
  answer and rebuild.

The same answers always give the same plan, so every combination can be checked.
That is the main reason not to use AI, which also adds running costs.

## Build

| Piece | Where |
|---|---|
| Exercise library, about 80 entries: movement, muscles, equipment, level, exclusions, cues | `src/data/exercises.js` |
| Plan rules, as pure functions | `src/utils/buildPlan.js` |
| Questionnaire and plan view | `src/components/planner/WorkoutPlanner.jsx` |
| Page, metadata, how the plan is worked out, visible FAQ | `src/app/workout-planner/` |
| Links and sitemap | homepage, workouts page, six pack guide, related articles, `src/app/sitemap.js` |

- The existing guides cover only chest, legs and core. Back, shoulder, arm and
  hinge exercises need writing. This is the largest part of the work.
- Save the plan in `localStorage`. Keep answers out of the URL, because analytics can
  read the page address. Which choices analytics may record is in `docs/analytics.md`.
- Print styles cover "save as PDF"; no PDF library.
- The questionnaire and the explanatory content must be in the prerendered HTML.
- One indexable page. Do not generate a page per combination.
- Update the privacy page to describe what is kept on the device.

**Checks:** run every answer combination, including exclusions, through a script.
Fail on an empty slot, a repeated exercise within a session, equipment the visitor
lacks, an excluded movement, or a session over the chosen time. Then the usual
build and browser checks, plus a printed page.

## Before launch

Have a REPs-registered trainer review the rules, library and safety check. Do not
say the plans are trainer-reviewed unless that has happened.

## Making money

1. **Free planner.** Count plans started, finished and printed (only visitors who
   accept cookies are counted).
2. **Paid upgrade, if the free one is used.** Suggested trigger: 300 finished plans
   a month, with at least 20% printed or reopened. This is a starting guess, not a
   benchmark. Offer a one-off 12-week version with a training log, alternative
   exercises and an NZ supermarket meal guide. Test it at NZ$19.
3. **Trainer referrals.** Send people who want coaching to NZ trainers for a
   disclosed fee.

Stripe lists 2.65% + NZ$0.30 for NZ cards
([Stripe](https://stripe.com/nz/payments/pricing)), about 80c on a $19 sale. Avoid
Lemon Squeezy: it is
[reported to be closing](https://resources.rework.com/tools/billing-revenue/best-lemon-squeezy-alternatives)
in March 2027. GST registration is required from
[$60,000 turnover](https://www.ird.govt.nz/gst/registering-for-gst) in 12 months,
counting other business income. Selling also needs refund terms, and storing
customer details would need a proper privacy review. Marketing emails need
[consent and an unsubscribe option](https://www.dia.govt.nz/Spam-NZ-Spam-Law-for-Businesses).

## Not in the first version

Accounts, payments, email capture, meal plans, progress tracking, AI chat, and
plans for under-18s, pregnancy or injury rehab.

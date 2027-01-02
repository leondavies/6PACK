# Analytics

## Turn it on

1. In [Google Analytics](https://analytics.google.com), create a GA4 property for
   `https://www.6pack.co.nz` (time zone New Zealand, currency NZD) and add a web data stream.
2. In the stream's enhanced measurement settings, open **Page views** > advanced and turn off
   **Page changes based on browser history events**. The site sends its own page views, so
   leaving this on counts them twice.
3. Copy the measurement ID (`G-...`) into Vercel as `NEXT_PUBLIC_GA_ID`, then redeploy.
4. Open the site, accept cookies and check **Realtime** in Google Analytics.
5. Under Admin > Events, mark `planner_complete`, `email_confirmed`, `calculator_complete`, `share` and
   `cta_click` as key events once they appear.
6. Under Admin > Custom definitions, add event-scoped dimensions for: `calculator`, `cta`,
   `method`, `plan_goal`, `plan_level`, `plan_days`, `plan_minutes`, `plan_equipment`,
   `plan_focus`. They only collect from the day you add them.
7. Verify the site in [Search Console](https://search.google.com/search-console), submit
   `https://www.6pack.co.nz/sitemap.xml`, and link it to the GA4 property.

Until step 3 is done, events go to the Tag Manager container `GTM-P7M9CTMZ`, which needs its
own tags and triggers before it records them.

## What is recorded

| Event | When | Details sent |
|---|---|---|
| `page_view` | each page | address, without shared results |
| `planner_start` | first planner answer | none |
| `planner_complete` | plan built | goal, level, days, minutes, equipment, focus |
| `planner_swap` | exercise swapped | new exercise |
| `planner_print` | print or PDF button | none |
| `planner_email` | plan emailed | whether they asked to join the list |
| `program_signup` | asked to hear when the six pack program is ready, before confirming | none |
| `email_confirmed` | joined a list from the emailed link | which list: `newsletter` or `program` |
| `planner_reopen` | came back to a saved plan | none |
| `calculator_complete` | result calculated | which calculator |
| `share` | copy link, Facebook, Twitter | method, page |
| `gym_search` | gym search finished | number of results, live or fallback |
| `cta_click` | a link with `data-cta` | link name, page, destination |

Shared links carry `utm_source` and `utm_medium=share`, so visits from Facebook shares show up
as such. Use the same tags on links you post yourself, for example
`?utm_source=facebook&utm_medium=social&utm_campaign=pushups`.

Never recorded: email addresses, body measurements, calculator results, safety answers, avoided movements,
locations. Visitors who reject cookies are not counted in Google Analytics. Vercel Analytics
counts page views without cookies, so use it for total traffic.

## What to look at each month

| Question | Where |
|---|---|
| Which searches bring people in, and where do we rank? | Search Console, queries |
| Which pages start the most plans? | `planner_start` by landing page |
| How many who start finish? | `planner_complete` / `planner_start` |
| Do people come back? | `planner_reopen` |
| How many plans turn into subscribers? | `email_confirmed` with list `newsletter` / `planner_complete` |
| What would they buy? | `planner_complete` by goal and equipment |
| Which links move people along? | `cta_click` by `cta` and page |
| Are gyms getting leads from us? | `cta_click` for `gym_website` and `gym_call` |
| What gets shared? | `share` by page |

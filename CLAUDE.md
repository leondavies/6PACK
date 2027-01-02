# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

6Pack NZ (`https://www.6pack.co.nz`) is a New Zealand fitness content site: articles, calculators, workout guides and a gym finder. It is a Next.js 16 App Router app in plain JavaScript (ES modules, no TypeScript), styled with Tailwind and deployed on Vercel. `README.md` is a leftover Vite template; ignore it.

## Commands

- `npm run dev` - dev server on http://localhost:3000
- `npm run build` - production build; the main verification step. Its route table lists the prerendered articles and calculator variants.
- `npm start` - serve the production build
- `npm run check:planner` - builds a workout plan for every combination of answers and fails if one breaks a rule. Run it after any change to the planner.
- `npm run check:prices` - tests the supplement price page and its daily updater. Run it after any change to either.

`.github/workflows/update-prices.yml` runs `scripts/update-prices.mjs` every morning and pushes new prices straight to `main`. It only checks shops marked `auto` in `src/data/supplementPrices.js`. Do not turn a shop on, or disguise the request, if the shop refuses automated checks. Prices older than 30 days are hidden, so the other shops need checking by hand before then.

There is no other test suite. Verify with a build plus a manual check in the browser.

There is no linter. Do not add `output: 'export'` to the config; the gym finder needs its API routes.

Node is pinned to 22 in `package.json` `engines`, which Vercel uses. In pages and `generateMetadata`, `params` is a promise: `const params = await props.params`.

`GOOGLE_PLACES_API_KEY` is read only by the API routes, via `process.env`. Never expose it through `next.config.js` `env` or a `NEXT_PUBLIC_` name. The `VITE_` variable in `.env.example` is unused.

## Architecture

All content lives in JS modules; there is no CMS or database. Everything except `src/app/api/` is prerendered at build time.

### Articles

`src/data/products.js` (the name is historical) holds the `articles` array with full markdown inline, plus `fitnessCategories`. It is about 6,500 lines, so search it rather than reading it whole. Adding an entry creates the page and its sitemap URL.

`src/app/articles/[slug]/page.jsx` converts the markdown with `marked`, then post-processes the HTML with regexes that constrain the content:
- Only plain-text `##`/`###` headings get an `id`, and only those appear in the table of contents. Avoid bold, links or code in headings.
- The TLDR box needs a heading of exactly `## TLDR`, followed by one paragraph of `• **Point**: text` lines. Do not use `-` list syntax or blank lines between points.

Other field behaviour:
- `metaTitle` and `metaDescription` supply the search title and description, falling back to `title` and `excerpt`. Leave years and the `| 6Pack NZ` suffix out of `metaTitle`.
- The leading `# Title` line is stripped on render, because the page outputs its own `<h1>`.
- `image` needs `w=<n>&h=<n>` in its Unsplash URL; the page rewrites it to 1200x630 for social images.
- `category` must match a `fitnessCategories` name exactly, for the category filter and the homepage article counts.
- `author` is `6Pack NZ Team` on every article. Do not invent authors, credentials, quotes, trials or test results, or offer coaching the site does not sell.
- `updatedDate` is optional. Set it after a substantial rewrite; it drives the visible date and `dateModified`.
- If you change a `slug`, add a redirect in `next.config.js`.
- The homepage shows the first three articles with `featured: true`, in array order.

### Calculators

All six calculators share one pattern:
- The interactive widget is `src/components/calculators/<Name>Calculator.jsx`, a client component. It reads shared results from `window.location.search` in an effect. Do not switch it to `useSearchParams()`: that drops the widget from the prerendered HTML.
- `src/app/calculators/<name>/page.jsx` passes the widget to `CalculatorPage`, which adds the hero, schema and the content from `src/data/calculatorGuides.js`. Metadata is in the sibling `layout.jsx`.
- BMR, macro, body-fat and one-rep-max also have `[variant]/page.jsx`, which renders SEO landing pages from `src/data/calculatorLandingPages.js` through `CalculatorLandingTemplate`.

To add a landing page for one of those four, add an entry to `calculatorLandingPages.js`. The route, metadata, FAQ schema, sitemap entry and link from the parent page follow from it. Each page needs genuinely distinct content, not keyword swaps. The rationale is in `docs/plans/2026-06-28-calculator-landing-pages-design.md`.

### Six pack guide

`src/app/how-to-get-a-six-pack/page.jsx` is the main page for the site's core search topic. Link to it from related content, and do not create competing pages for the same query.

### Workouts

The data for the chest, legs and core guides is inline in `src/app/workouts/[slug]/page.jsx`. New guides must also be added by hand to `src/app/sitemap.js`.

### Workout planner

`src/app/workout-planner/page.jsx` renders `src/components/planner/WorkoutPlanner.jsx`. The questions and plan rules are pure functions in `src/utils/buildPlan.js`; the exercise library is `src/data/exercises.js`. The design is in `docs/plans/2027-01-02-workout-planner-design.md`.

- Plans come from fixed rules, not AI, so every combination can be checked.
- Answers and swaps are saved in `localStorage`. Do not put them in the URL.
- After cookie consent, analytics gets the goal, level, days, minutes, equipment, focus and swapped exercises. Never send or save the safety answers, and never send a stopped plan or the movements to leave out.
- Any yes to the health question, or an age under 18, must stop the plan from being built.
- Do not say a trainer reviewed the plans unless one has.

The macro and BMR calculators do not give weight-loss targets below a BMI of 18.5 (`src/utils/bodyWeight.js`).

### Email

`/api/plan-email/` emails a plan and `/api/email-confirm/` adds an address to the mailing list, both through Brevo (`src/utils/mailer.js`, server only). The email itself is `src/utils/planEmail.js`, which shares its wording with the page through `src/utils/planText.js`. The form is hidden unless `BREVO_API_KEY` and `BREVO_LIST_ID` are set at build time. Setup is in `docs/email.md`.

- An address joins the newsletter list only after the box is ticked and the emailed link confirmed. Never tick the box by default, make it a condition of getting the plan, or add anyone another way.
- Keep promotions out of the plan email, and never log or track an address.

### Six pack program

`/six-pack-program/` describes the 12-week program and gives week 1 away (`src/data/programWeek1.js`). `/api/program-signup/` lets people ask to hear when it is ready; the form is hidden unless `BREVO_PROGRAM_LIST_ID` is also set at build time.

- The full program is paid content and this repository is public. Never commit weeks 2–12, the meals or the PDF.
- The program is not on sale yet. Keep saying so until the owner says that has changed.
- The owner has decided to sell it without a trainer's review. Never say or imply that a trainer wrote or checked it.
- The program list is only for news about the program, and an address joins it only through the emailed link.

### Gym finder

`src/app/gym-finder/page.jsx` calls `src/services/googlePlaces.js`, which calls the proxies in `src/app/api/` (`geocode`, `autocomplete`, `gyms/nearby`, `gyms/photo`), which call Google. If that fails, the page falls back to the static list in `src/data/gyms.js`, whose ratings, hours, phone numbers and photos are unchecked, so the page shows only names, addresses and websites from it. The photo route must never send the Google URL to the browser, because it contains the API key. Each API route repeats its own CORS origin allowlist, so change all four together.

### Analytics

`src/utils/analytics.js` is the only code that loads or sends to Google, and only after the visitor accepts cookies. Do not add tags to the root layout. Events, setup and what to watch are in `docs/analytics.md`.

- Count an action with `track('event_name', { ... })`. Count a link with `data-cta="name"`; `src/components/SiteAnalytics.jsx` picks up the click.
- `NEXT_PUBLIC_GA_ID` switches from the Tag Manager container to GA4 directly. It is public and needs a redeploy to take effect.
- Never send body measurements, calculator results, health answers or locations. Shared calculator links carry measurements in the URL, so page addresses must go through `safeUrl()`.
- If you track something new about a person, update the privacy page.

## SEO conventions

- Use the Next.js metadata API; client-component pages need a sibling `layout.jsx` for it. JSON-LD helpers are in `src/components/SEO.jsx` and `src/utils/seo-enhanced.js`.
- The root layout's title template appends `| 6Pack NZ`. A title that already includes the suffix gets it twice. Omit it, or use `title: { absolute: '...' }`. Articles and calculator variants sit under a layout that sets its own title, so they do not inherit the template and include the suffix themselves.
- Set a canonical on every page, with `www` and a trailing slash (`trailingSlash: true`). Otherwise it inherits the homepage canonical from the root layout.
- New static routes must be added by hand to `src/app/sitemap.js`.
- Do not put `sitemap.xml` or `robots.txt` in `public/`; they conflict with `src/app/sitemap.js` and `src/app/robots.js`.
- Social images are 1200x630.
- FAQ schema must match questions that are visible on the page.
- `src/data/products.js` holds all article text, so import it only from server components. Client components should receive trimmed props, as in `src/app/articles/page.jsx`.
- Do not add unverifiable marketing claims; they were deliberately removed.

## Design

The look is black, white and one red, set in condensed Archivo, with rules and rows instead of cards. It is deliberately plain so it does not read as a generated template.

- Use the shared pieces: `PageHeader` for inner-page headings, and `.wrap`, `.display`, `.section-title`, `.btn`, `.btn-line` and `.link` from `src/index.css`.
- Do not add gradients, shadows, glows, pill badges, icon tiles, emoji, entrance animations, photo-overlay heroes or three-across card grids.
- The logo is a 2×3 six pack (`src/components/layout/Logo.jsx`), repeated by the calculators on the homepage. Labels for the calculators are in `src/data/calculators.js`.
- Red (`primary`) is for the brand, links and hover. Calculator results are black, because red reads as a warning.
- Write plain, specific copy. Avoid lines such as "transform your body", "fitness journey", "science-backed" and "comprehensive".
- Do not reuse a photo that another article already has.

## Legacy code

- There is no shop. The `supplements`, `products` and `breweries` exports in `products.js`, are leftovers.
- `react-hook-form` and `zod` are installed but unused; calculators use `useState` with manual validation.
- Images use plain `<img>` or `ImageWithFallback`. `next/image` is configured for `images.unsplash.com` but not used yet.

## Writing new articles

When the user asks for an article, they want something built to be shared and debated on Facebook that is also useful:

- Check the existing articles first and choose an angle that does not overlap.
- Use an attention-grabbing, myth-busting or controversial hook, such as "7 Fat Loss Lies Keeping You Overweight" or "Your Push-Ups Are Probably Cheating You". Open with a warning, surprising statistic or bold claim.
- Support claims with real research and statistics, and link each study. Leave out any figure you cannot source. Make the hook true, and give practical takeaways in every section.
- Make it specific to New Zealand: local brands, prices, supermarkets, climate, food culture and terminology.
- Keep it scannable: bold text, bullets and clear headings.
- Put the TLDR near the end, immediately before the conclusion, never at the start. Many older articles have it after the conclusion; do not copy that order.

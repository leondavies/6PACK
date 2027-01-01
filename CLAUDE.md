# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

6Pack NZ (`https://www.6pack.co.nz`) is a New Zealand fitness content site: articles, calculators, workout guides and a gym finder. It is a Next.js 14 App Router app in plain JavaScript (ES modules, no TypeScript), styled with Tailwind and deployed on Vercel. `README.md` is a leftover Vite template; ignore it.

## Commands

- `npm run dev` - dev server on http://localhost:3000
- `npm run build` - production build; the main verification step. Its route table lists the prerendered articles and calculator variants.
- `npm start` - serve the production build

There is no test suite. Verify with a build plus a manual check in the browser.

Two scripts in `package.json` do not work:
- `npm run lint` - no ESLint config is committed, so it stops at an interactive setup prompt. `npm run build` does not lint either.
- `npm run export` - `next export` was removed in Next 14. Do not add `output: 'export'`; the gym finder needs its API routes.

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

### Gym finder

`src/app/gym-finder/page.jsx` calls `src/services/googlePlaces.js`, which calls the proxies in `src/app/api/` (`geocode`, `autocomplete`, `gyms/nearby`, `gyms/photo`), which call Google. If that fails, the page falls back to the static list in `src/data/gyms.js`. Each API route repeats its own CORS origin allowlist, so change all four together.

### Analytics

Google Tag Manager is loaded only after the visitor accepts cookies, in `src/components/CookieConsent.jsx`. Do not add it to the root layout.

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

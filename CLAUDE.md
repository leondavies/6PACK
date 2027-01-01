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
- `title` and `excerpt` supply the page metadata. `metaTitle` and `metaDescription` exist on articles but are not read.
- `image` needs `w=<n>&h=<n>` in its Unsplash URL; the page rewrites it to 1200x630 for social images.
- `category` must match a `fitnessCategories` name for the article listing's category filter to find it.
- `author` is looked up by exact name in `src/components/AuthorBio.jsx`; unknown names get a generic team bio.
- The homepage shows the first three articles with `featured: true`, in array order.

### Calculators

BMR, macro, body-fat and one-rep-max share one pattern:
- The interactive widget is in `src/components/calculators/<Name>Calculator.jsx`. It accepts `prefill`, restores shared results from URL parameters, and has its own `Suspense` boundary for `useSearchParams()`.
- `src/app/calculators/<name>/page.jsx` is the main page. It is a client component, so its metadata is in the sibling `layout.jsx`.
- `src/app/calculators/<name>/[variant]/page.jsx` renders SEO landing pages from `src/data/calculatorLandingPages.js` through `CalculatorLandingTemplate`.

To add a landing page for one of these four, add an entry to `calculatorLandingPages.js`. The route, metadata, FAQ schema, sitemap entry and link from the parent page follow from it. Each page needs genuinely distinct content, not keyword swaps. The rationale is in `docs/plans/2026-06-28-calculator-landing-pages-design.md`.

BMI and ideal-weight are still self-contained in their `page.jsx` and have no variants. All calculator pages use `CalculatorHero`.

### Workouts

The data for the chest, legs and core guides is inline in `src/app/workouts/[slug]/page.jsx`. New guides must also be added by hand to `src/app/sitemap.js`.

### Gym finder

`src/app/gym-finder/page.jsx` calls `src/services/googlePlaces.js`, which calls the proxies in `src/app/api/` (`geocode`, `autocomplete`, `gyms/nearby`, `gyms/photo`), which call Google. If that fails, the page falls back to the static list in `src/data/gyms.js`. Each API route repeats its own CORS origin allowlist, so change all four together.

### Analytics

Google Tag Manager is loaded only after the visitor accepts cookies, in `src/components/CookieConsent.jsx`. Do not add it to the root layout.

## SEO conventions

- Use the Next.js metadata API; client-component pages need a sibling `layout.jsx` for it. JSON-LD helpers are in `src/components/SEO.jsx` and `src/utils/seo-enhanced.js`.
- The root layout's title template appends `| 6Pack NZ`. A title that already includes the suffix gets it twice (currently visible on `/about/` and `/calculators/bmr/`). Omit it, or use `title: { absolute: '...' }`. Articles and calculator variants sit under a layout that sets its own title, so they do not inherit the template and include the suffix themselves.
- Set a canonical on every page, with `www` and a trailing slash (`trailingSlash: true`). Otherwise it inherits the homepage canonical from the root layout.
- New static routes must be added by hand to `src/app/sitemap.js`.
- Do not put `sitemap.xml` or `robots.txt` in `public/`; they conflict with `src/app/sitemap.js` and `src/app/robots.js`.
- Social images are 1200x630.
- Do not add unverifiable marketing claims; they were deliberately removed.

## Legacy code

- There is no shop. `useCart` and the cart icon in `Header.jsx`, and the `supplements`, `products` and `breweries` exports in `products.js`, are leftovers.
- `react-hook-form` and `zod` are installed but unused; calculators use `useState` with manual validation.
- Images use plain `<img>` or `ImageWithFallback`. `next/image` is configured for `images.unsplash.com` but not used yet.

## Writing new articles

When the user asks for an article, they want something built to be shared and debated on Facebook that is also useful:

- Check the existing articles first and choose an angle that does not overlap.
- Use an attention-grabbing, myth-busting or controversial hook, such as "7 Fat Loss Lies Keeping You Overweight" or "Why 90% of Kiwis Are Doing Push-Ups Wrong". Open with a warning, surprising statistic or bold claim.
- Support claims with real research and statistics, and give practical takeaways in every section.
- Make it specific to New Zealand: local brands, prices, supermarkets, climate, food culture and terminology.
- Keep it scannable: bold text, bullets and clear headings.
- Put the TLDR near the end, immediately before the conclusion, never at the start. Many older articles have it after the conclusion; do not copy that order.

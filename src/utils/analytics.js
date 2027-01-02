// The only place that talks to Google. Nothing loads or sends until the visitor
// accepts cookies. Event names and setup steps are in docs/analytics.md.
//
// With NEXT_PUBLIC_GA_ID set (a GA4 ID such as G-ABC123), events go straight to
// GA4. Without it, they go to the Tag Manager container as custom events.

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = 'GTM-P7M9CTMZ';
const CONSENT_KEY = 'cookie-consent';

let loaded = false;

export function hasConsent() {
  try { return localStorage.getItem(CONSENT_KEY) === 'accepted'; } catch { return false; }
}

// Shared calculator links hold age, height and weight, so only campaign tags and
// the article filter are ever kept from a page's query string.
export function safeUrl(href) {
  const url = new URL(href);
  for (const key of [...url.searchParams.keys()]) {
    if (!/^(utm_[a-z]+|gclid|fbclid|category)$/.test(key)) url.searchParams.delete(key);
  }
  url.hash = '';
  return url.toString();
}

function gtag() {
  window.dataLayer.push(arguments);
}

function load() {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  const script = document.createElement('script');
  script.async = true;
  if (GA_ID) {
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('set', { page_location: safeUrl(window.location.href) });
    gtag('config', GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  } else {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js', safe_page_location: safeUrl(window.location.href) });
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  }
  document.head.appendChild(script);
}

// Never pass body measurements, results or health answers in params
export function track(event, params = {}) {
  if (!hasConsent()) return;
  load();
  if (GA_ID) gtag('event', event, params);
  else window.dataLayer.push({ event, ...params });
}

export function trackPageView() {
  if (!hasConsent()) return;
  load();
  // Tag Manager counts its own page views
  if (!GA_ID) return;
  const page_location = safeUrl(window.location.href);
  gtag('set', { page_location });
  gtag('event', 'page_view', { page_location, page_title: document.title });
}

export function setConsent(accepted) {
  try { localStorage.setItem(CONSENT_KEY, accepted ? 'accepted' : 'rejected'); } catch {}
  if (accepted) trackPageView();
}

// Tags a shared link so visits from it show up under the right source
export function shareUrl(href, source) {
  const url = new URL(href, window.location.origin);
  url.searchParams.set('utm_source', source);
  url.searchParams.set('utm_medium', 'share');
  return url.toString();
}

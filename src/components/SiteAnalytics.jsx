'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Analytics } from '@vercel/analytics/react';
import { safeUrl, track, trackPageView } from '../utils/analytics';

export default function SiteAnalytics() {
  const pathname = usePathname();

  // Short wait so the new page's title is in place
  useEffect(() => {
    const timer = setTimeout(trackPageView, 150);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Any link with data-cta="name" is counted when clicked
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('[data-cta]');
      if (link) track('cta_click', { cta: link.dataset.cta, page: window.location.pathname, link_to: link.getAttribute('href') });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return <Analytics beforeSend={(event) => ({ ...event, url: safeUrl(event.url) })} />;
}

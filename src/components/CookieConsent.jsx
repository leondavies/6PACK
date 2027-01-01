'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent');

    if (!consent) {
      // Show banner after a short delay for better UX
      setTimeout(() => {
        setShowBanner(true);
        setTimeout(() => setIsVisible(true), 100); // Trigger animation
      }, 1000);
    } else if (consent === 'accepted') {
      // Load GTM if previously accepted
      loadGTM();
    }
  }, []);

  const loadGTM = () => {
    // Only load GTM if it hasn't been loaded yet
    if (window.dataLayer) return;

    // Google Tag Manager
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GTM-P7M9CTMZ');

    // Load GTM script
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=GTM-P7M9CTMZ';
    document.head.appendChild(script);
  };

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    loadGTM();
    closeBanner();
  };

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected');
    closeBanner();
  };

  const closeBanner = () => {
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300); // Wait for animation to complete
  };

  if (!showBanner) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className={`fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white shadow-lg transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <p className="flex-1 text-sm text-gray-700">
          We use analytics cookies to see how the site is used. We don&apos;t sell your data or use it for advertising.{' '}
          <Link href="/privacy/" className="text-primary-700 underline">Privacy Policy</Link>
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleReject}
            className="flex-1 sm:flex-none rounded-lg border border-gray-300 px-5 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50"
          >
            Reject
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 sm:flex-none rounded-lg bg-primary-700 px-5 py-2 text-sm font-semibold text-white hover:bg-primary-800"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;

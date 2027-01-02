'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { setConsent } from '../utils/analytics';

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
    }
  }, []);

  const handleAccept = () => {
    setConsent(true);
    closeBanner();
  };

  const handleReject = () => {
    setConsent(false);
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
      className={`fixed bottom-0 left-0 right-0 z-50 border-t-2 border-ink bg-white print:hidden transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="wrap py-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <p className="flex-1 text-sm text-gray-700">
          We use analytics cookies to see how the site is used. We don&apos;t sell your data or use it for advertising.{' '}
          <Link href="/privacy/" className="link">Privacy Policy</Link>
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleReject}
            className="btn-line flex-1 sm:flex-none"
          >
            Reject
          </button>
          <button
            onClick={handleAccept}
            className="btn flex-1 sm:flex-none"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;

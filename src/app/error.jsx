'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import PageHeader from '../components/PageHeader';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('Application Error:', error);
  }, [error]);

  return (
    <>
      <PageHeader title="Something broke" intro="This page hit an error. Trying again often fixes it." />
      <div className="wrap pb-20">
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn">Try again</button>
          <Link href="/" className="btn-line">Go to the homepage</Link>
        </div>
        {process.env.NODE_ENV === 'development' && (
          <pre className="mt-6 overflow-auto bg-gray-100 p-4 text-sm">{error.message}</pre>
        )}
        <p className="mt-6 text-gray-700">
          Still broken? <a href="mailto:info@6pack.co.nz" className="link">Email us</a> with what you were doing.
        </p>
      </div>
    </>
  );
}

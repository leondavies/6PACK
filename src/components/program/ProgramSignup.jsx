'use client';

import { useState } from 'react';
import Link from 'next/link';
import { track } from '../../utils/analytics';

export default function ProgramSignup() {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/program-signup/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, website }),
      });
      if (!response.ok) throw new Error((await response.json()).error);
      // Never the address
      track('program_signup');
      setStatus('sent');
    } catch (problem) {
      setError(problem instanceof TypeError || problem instanceof SyntaxError || !problem.message ? 'We couldn’t send it. Check your connection and try again.' : problem.message);
      setStatus('idle');
    }
  };

  return (
    <section id="tell-me" className="scroll-mt-24 bg-gray-100 p-5 sm:p-8" aria-labelledby="program-signup">
      <h2 id="program-signup" className="section-title">Tell me when it’s ready</h2>
      <div role="status">
        {status === 'sent' && (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            Nearly there. We sent a link to <strong className="break-all">{email}</strong>. Click it to confirm, or we won’t add you.
            Check your spam folder if it isn’t there in a few minutes.
          </p>
        )}
      </div>
      {status === 'sent' ? (
        <button type="button" className="link mt-3 py-2" onClick={() => setStatus('idle')}>Send it again or change the address</button>
      ) : (
        <form onSubmit={submit} className="mt-4">
          <label htmlFor="program-email" className="mb-1.5 block font-medium">Your email address</label>
          <div className="flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              id="program-email" type="email" required autoComplete="email" maxLength={254} value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby={error ? 'program-email-error' : undefined}
              className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
            />
            <button type="submit" disabled={status === 'sending'} className="btn flex-shrink-0">
              {status === 'sending' ? 'Sending…' : 'Tell me'}
            </button>
          </div>
          {/* Bots fill this in. People never see it. */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label htmlFor="program-website">Leave this empty</label>
            <input id="program-website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
          </div>
          {error && <p id="program-email-error" role="alert" className="mt-3 font-semibold text-primary-700">{error}</p>}
          <p className="mt-3 max-w-2xl text-sm text-gray-700">
            We’ll only use this to tell you about the program. Signing up doesn’t commit you to buying it. See our{' '}
            <Link href="/privacy/" className="link">privacy policy</Link>.
          </p>
        </form>
      )}
    </section>
  );
}

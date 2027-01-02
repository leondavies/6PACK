'use client';

import { useState } from 'react';
import Link from 'next/link';
import { track } from '../../utils/analytics';

export default function EmailPlan({ answers, swaps }) {
  const [email, setEmail] = useState('');
  const [join, setJoin] = useState(false);
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/plan-email/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, join, website, answers, swaps }),
      });
      if (!response.ok) throw new Error((await response.json()).error);
      // Never the address
      track('planner_email', { join_list: join });
      setStatus('sent');
    } catch (problem) {
      setError(problem instanceof TypeError || problem instanceof SyntaxError || !problem.message ? 'We couldn’t send it. Check your connection and try again.' : problem.message);
      setStatus('idle');
    }
  };

  return (
    <section className="mt-8 bg-gray-100 p-5 sm:p-8 print:hidden" aria-labelledby="email-plan">
      <h3 id="email-plan" className="text-2xl font-extrabold">Email me this plan</h3>
      <div role="status">
        {status === 'sent' && (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            Sent to <strong className="break-all">{email}</strong>. Check your spam folder if it isn’t there in a few minutes.
            {join && ' To join our emails, click the confirm button inside it.'}
          </p>
        )}
      </div>
      {status === 'sent' ? (
        <button type="button" className="link mt-3 py-2" onClick={() => setStatus('idle')}>Send it again or change the address</button>
      ) : (
        <form onSubmit={submit} className="mt-4">
          <label htmlFor="plan-email" className="mb-1.5 block font-medium">Your email address</label>
          <div className="flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              id="plan-email" type="email" required autoComplete="email" maxLength={254} value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-describedby={error ? 'plan-email-error' : undefined}
              className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
            />
            <button type="submit" disabled={status === 'sending'} className="btn flex-shrink-0">
              {status === 'sending' ? 'Sending…' : 'Send my plan'}
            </button>
          </div>
          {/* Bots fill this in. People never see it. */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label htmlFor="plan-website">Leave this empty</label>
            <input id="plan-website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
          </div>
          {error && <p id="plan-email-error" role="alert" className="mt-3 font-semibold text-primary-700">{error}</p>}
          <label className="mt-4 flex max-w-2xl items-start gap-3">
            <input type="checkbox" checked={join} onChange={(event) => setJoin(event.target.checked)} className="mt-1 h-5 w-5 flex-shrink-0 accent-ink" />
            <span>Also send me new plans, articles and offers from 6Pack NZ. Unsubscribe at any time.</span>
          </label>
          <p className="mt-3 max-w-2xl text-sm text-gray-700">
            Leave the box empty and we’ll only send the plan. See our <Link href="/privacy/" className="link">privacy policy</Link>.
          </p>
        </form>
      )}
    </section>
  );
}

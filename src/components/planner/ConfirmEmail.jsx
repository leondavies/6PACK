'use client';

import { useState } from 'react';
import Link from 'next/link';
import { track } from '../../utils/analytics';

// The token sits after the # in the link. It is read on click, so the button is in
// the prerendered page.
export default function ConfirmEmail() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [list, setList] = useState('');

  const confirm = async () => {
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/email-confirm/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token: window.location.hash.slice(1) }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      track('email_confirmed', { list: result.list });
      setList(result.list);
      setStatus('done');
    } catch (problem) {
      setError(problem instanceof TypeError || problem instanceof SyntaxError || !problem.message ? 'That didn’t work. Check your connection and try again.' : problem.message);
      setStatus('idle');
    }
  };

  return (
    <div className="wrap pb-20">
      <div role="status">
        {status === 'done' && (
          <p className="max-w-2xl text-lg leading-relaxed">
            You’re on the list.{list === 'program' && ' We’ll email you when the program is ready.'} While you’re here, read <Link href="/how-to-get-a-six-pack/" className="link">how to get a six pack</Link> or
            go back to the <Link href="/workout-planner/" className="link">workout planner</Link>.
          </p>
        )}
      </div>
      {status !== 'done' && (
        <button type="button" onClick={confirm} disabled={status === 'sending'} className="btn text-lg">
          {status === 'sending' ? 'Signing you up…' : 'Yes, sign me up'}
        </button>
      )}
      {error && <p role="alert" className="mt-4 max-w-2xl font-semibold text-primary-700">{error}</p>}
    </div>
  );
}

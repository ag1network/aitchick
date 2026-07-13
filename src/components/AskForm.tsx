'use client';

import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function AskForm() {
  const [status, setStatus] = useState<Status>('idle');

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    // Placeholder submission handler.
    // TODO(owner): wire this up to a real inbox / backend
    // (Formspree, Basin, Netlify Forms, an Ascend Networks endpoint, etc).
    // For now the form composes a mailto: message so nothing is dropped.
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const problem = String(fd.get('problem') || '').trim();
    const scope = String(fd.get('scope') || '').trim();
    const publicOk = String(fd.get('publicOk') || '').trim();

    const subject = encodeURIComponent(`[Ask A IT Chick] From ${name || 'reader'}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Personal or business: ${scope}`,
        `Can I answer publicly (anonymized)? ${publicOk}`,
        '',
        'Problem:',
        problem,
      ].join('\n'),
    );

    // TODO(owner): replace with your real inbox
    const to = 'hey@aitchick.com';
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    setStatus('sent');
    (e.target as HTMLFormElement).reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="ask-name">Your name</label>
        <input
          id="ask-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={80}
        />
      </div>

      <div className="field">
        <label htmlFor="ask-email">Email</label>
        <input
          id="ask-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={120}
        />
        <span className="helper">
          So I can actually answer you back. I won&apos;t hand it to anyone.
        </span>
      </div>

      <div className="field">
        <label htmlFor="ask-problem">
          What&apos;s the problem? Plain English.
        </label>
        <textarea
          id="ask-problem"
          name="problem"
          required
          minLength={10}
          maxLength={3000}
          placeholder="Wi-Fi keeps dropping, my new-hire setup is a mess, I don't know if this AI tool is worth paying for, whatever it is."
        />
      </div>

      <fieldset
        className="field"
        style={{ border: 'none', padding: 0, margin: '0 0 18px' }}
      >
        <legend
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--ink-2)',
            fontWeight: 600,
            marginBottom: 6,
          }}
        >
          Personal or business?
        </legend>
        <div className="field-radio">
          <label>
            <input type="radio" name="scope" value="Personal" defaultChecked />
            Personal
          </label>
          <label>
            <input type="radio" name="scope" value="Business" />
            Business
          </label>
        </div>
      </fieldset>

      <fieldset
        className="field"
        style={{ border: 'none', padding: 0, margin: '0 0 18px' }}
      >
        <legend
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--ink-2)',
            fontWeight: 600,
            marginBottom: 6,
          }}
        >
          Can I answer this publicly (without your name or company)?
        </legend>
        <div className="field-radio">
          <label>
            <input type="radio" name="publicOk" value="Yes" defaultChecked />
            Yes, go ahead
          </label>
          <label>
            <input type="radio" name="publicOk" value="No" />
            No, keep it private
          </label>
        </div>
      </fieldset>

      <button className="btn primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send it'}
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </button>

      {status === 'sent' && (
        <p
          className="mono"
          style={{ marginTop: 14, color: 'var(--signal)' }}
          role="status"
        >
          Opened your email client. If nothing happened, email hey@aitchick.com
          directly.
        </p>
      )}
    </form>
  );
}

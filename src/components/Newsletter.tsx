'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO(owner): wire to a real newsletter provider (Buttondown, Kit,
    // Beehiiv, Substack, or an owned endpoint) before shipping publicly.
    setSent(true);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <div className="newsletter" aria-labelledby="nl-title">
      <span className="helper">// FIELD-NOTES DIGEST</span>
      <h3 id="nl-title">Get new posts by email.</h3>
      <p style={{ margin: 0, color: 'var(--ink-2)', fontSize: 14.5 }}>
        No spam, no course pitch, no funnel. When I publish a new one, it
        shows up. That&apos;s it.
      </p>
      <form onSubmit={onSubmit}>
        <input
          type="email"
          name="email"
          placeholder="you@wherever.com"
          aria-label="Email address"
          required
        />
        <button type="submit" className="btn primary">
          Subscribe
        </button>
      </form>
      {sent && (
        <p className="success" role="status">
          ✓ Placeholder confirmed. Real subscribe endpoint not wired up yet.
        </p>
      )}
    </div>
  );
}

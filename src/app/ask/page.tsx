import type { Metadata } from 'next';
import AskForm from '@/components/AskForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Ask A IT Chick',
  description:
    "Tell me what's pissing you off. Real IT and AI questions answered in plain English.",
  alternates: { canonical: `${site.url}/ask` },
};

export default function AskPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="stamp">// Intake Form</span>
          <h1 style={{ marginTop: 22 }}>
            Tell me what&apos;s <span style={{ color: 'var(--accent)' }}>pissing you off.</span>
          </h1>
          <p className="lead">
            An IT problem that will not go away. An AI tool you cannot tell is
            worth paying for. Something at work that does not add up. Describe
            it in plain English. I will read it. If it is a good one, I will
            answer it publicly.
          </p>
        </div>
      </section>

      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="narrow">
          <div
            style={{
              border: '1px solid var(--rule-strong)',
              padding: '28px 24px',
              borderRadius: 4,
              background: 'var(--paper-2)',
            }}
          >
            <AskForm />
          </div>

          <div
            className="mono"
            style={{
              marginTop: 24,
              color: 'var(--muted)',
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            // NOTE: for the MVP this form opens your email client so no
            question is dropped. A proper backend inbox is coming.
          </div>
        </div>
      </section>
    </>
  );
}

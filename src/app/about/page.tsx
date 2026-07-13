import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name} — 20+ years in IT, now building with AI.`,
  alternates: { canonical: `${site.url}/about` },
};

export default function AboutPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="stamp">// About</span>
          <h1 style={{ marginTop: 22 }}>
            One person. 20+ years of IT. Still doing the work.
          </h1>
          <p className="lead">
            This is not a persona. It is not a marketing project. It is one
            person writing down what actually happens in IT and what actually
            happens when you build with AI.
          </p>
        </div>
      </section>

      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="narrow about-body">
          <h2>Who I am.</h2>
          <p>
            I started in desktop support. Wiring closets, hardware installs,
            printers that everyone hated, users who called me before they
            called their manager. Two decades later I run IT services for a
            business with offices, warehouses, and roughly a hundred retail
            locations.
          </p>
          <p>
            Along the way I have supported small offices, remote users,
            executives, warehouses, retail stores, and just about every kind
            of IT problem a distributed business can hand you.
          </p>
          <p>
            I also own <strong>Ascend Networks</strong>, a South Florida IT
            services company. That is where the paid business work lives. This
            site is the writing side.
          </p>

          <h2>What I do here.</h2>
          <p>
            I write about IT the way I actually talk about it. Plain English.
            Opinions. Stories from the field with the names filed off. And
            increasingly, I write about how I use AI to build software,
            automations, and internal tooling.
          </p>
          <p>
            I am not a developer by title. I am not an AI researcher. I am not
            an influencer, not a guru, and not selling a course. I am an
            experienced IT professional who has spent a long time solving real
            problems for real people and now uses AI as part of the job.
          </p>

          <h2>What you will find on this site.</h2>
          <ul>
            <li>
              Real IT stories and opinions. Why the form still exists after
              25 years. Why the ticket matters. Why your Wi-Fi is not your
              internet.
            </li>
            <li>
              What I have learned building with AI, day to day, without the
              hype.
            </li>
            <li>
              Recommendations for hardware, software, and AI tools I actually
              use.
            </li>
            <li>
              Answers to reader questions in the{' '}
              <Link href="/ask">Ask A IT Chick</Link> series.
            </li>
          </ul>

          <h2>What you will not find on this site.</h2>
          <ul>
            <li>Employer names. Client names. Employee names. None of it.</li>
            <li>
              Made up outcomes, fake testimonials, borrowed war stories, or
              LinkedIn hustle language.
            </li>
            <li>A newsletter that becomes a funnel.</li>
          </ul>

          <p style={{ marginTop: 32 }}>
            <Link href="/articles" className="btn primary">
              Read the latest →
            </Link>{' '}
            <Link href="/ask" className="btn" style={{ marginLeft: 8 }}>
              Ask a question
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}

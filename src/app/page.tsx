import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import Newsletter from '@/components/Newsletter';
import { getAllArticles } from '@/content/articles';
import { site } from '@/lib/site';

export default function HomePage() {
  const latest = getAllArticles().slice(0, 5);

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="stamp">
            <span className="dot" aria-hidden="true" />
            Field Notes · Live
          </span>

          <div className="margin-annotation" aria-hidden="true">
            not another AI blog
          </div>

          <h1>
            A IT Chick.
            <br />
            <span style={{ color: 'var(--accent)' }}>{site.tagline}</span>
          </h1>

          <p className="lead">{site.description}</p>

          <div className="hero-ctas">
            <Link className="btn primary" href="/articles">
              Read the latest <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link className="btn" href="/ask">
              Ask A IT Chick
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="latest-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">// Log · Latest entries</span>
              <h2 id="latest-heading" style={{ marginTop: 6 }}>
                Latest posts
              </h2>
            </div>
            <Link href="/articles" className="mono" style={{ fontWeight: 700 }}>
              See all →
            </Link>
          </div>

          <div className="grid-articles">
            {latest.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="topics-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">// What I Talk About</span>
              <h2 id="topics-heading" style={{ marginTop: 6 }}>
                What I talk about.
              </h2>
            </div>
          </div>

          <div className="topics">
            <div className="topic">
              <div className="num">01 / REAL IT</div>
              <h3>Real IT.</h3>
              <p>
                Field-tested opinions and stories from 20+ years actually
                working in IT. Support desks, help queues, wiring closets, new
                hire setups, printers that will never die.
              </p>
            </div>
            <div className="topic">
              <div className="num">02 / AI</div>
              <h3>AI without the bullshit.</h3>
              <p>
                What AI is actually doing when you strip out the marketing.
                Where it is useful, where it is dangerous, and how I use it in
                real work.
              </p>
            </div>
            <div className="topic">
              <div className="num">03 / RECOMMENDATIONS</div>
              <h3>Stuff I actually recommend.</h3>
              <p>
                Hardware, software, and AI tools I have actually used and would
                put my name on. Not affiliate slop dressed up as a review.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ask-heading">
        <div className="container">
          <div className="ask-teaser">
            <span className="eyebrow">// Ask A IT Chick</span>
            <h2 id="ask-heading" style={{ marginTop: 6 }}>
              Tell me what&apos;s pissing you off.
            </h2>
            <p>
              An IT problem that will not go away. An AI tool you cannot tell
              if it is worth paying for. A vendor stringing you along. Send it
              over. If it is a good one, I will answer it publicly.
            </p>
            <Link href="/ask" className="btn primary">
              Ask a question <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="about-heading">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
              gap: 40,
              alignItems: 'start',
            }}
          >
            <div>
              <span className="eyebrow">// About</span>
              <h2 id="about-heading" style={{ marginTop: 6 }}>
                One person, 20+ years, still doing the work.
              </h2>
              <p style={{ fontSize: 18, color: 'var(--ink-2)' }}>
                I have spent more than two decades in IT. Desktop support to
                IT services management. Corporate environments to hundred-plus
                site retail networks. I still show up on the ticket, and now I
                build with AI too.
              </p>
              <p style={{ fontSize: 18, color: 'var(--ink-2)' }}>
                This site is where I write down what I have learned in plain
                English so the next person does not have to figure it out the
                slow way.
              </p>
              <Link href="/about" className="btn" style={{ marginTop: 8 }}>
                Read the whole story
              </Link>
            </div>
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  );
}

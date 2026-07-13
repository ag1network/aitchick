import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles, getArticleBySlug } from '@/content/articles';
import { site } from '@/lib/site';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Params;
}): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: 'Not found' };
  const url = `${site.url}/articles/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      authors: [site.name],
      images: [{ url: site.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
    },
  };
}

function formatDate(iso: string) {
  const d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function ArticlePage({ params }: { params: Params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    articleSection: article.category,
    author: { '@type': 'Person', name: site.name },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: `${site.url}/aitchick-logo.png` },
    },
    mainEntityOfPage: `${site.url}/articles/${article.slug}`,
    image: `${site.url}${site.ogImage}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="article-head">
        <div className="narrow">
          <div className="meta">
            <span className="chip">{article.category}</span>
            <span>{formatDate(article.date)}</span>
            <span>· {article.readingMinutes} min read</span>
            <span>· TKT-{article.id.toString().padStart(4, '0')}</span>
          </div>
          <h1>{article.title}</h1>
          <p className="desc">{article.description}</p>
        </div>
      </header>

      <div className="section" style={{ borderBottom: 'none' }}>
        <div className="article-body">
          {article.body.map((block, i) => {
            if (block.type === 'p') return <p key={i}>{block.text}</p>;
            if (block.type === 'h2') return <h2 key={i}>{block.text}</h2>;
            return (
              <div key={i} className="placeholder-note" role="note">
                <strong>Placeholder · {block.label}</strong>
                {block.text}
              </div>
            );
          })}

          <hr
            style={{
              border: 'none',
              borderTop: '1px solid var(--rule-strong)',
              margin: '40px 0 24px',
            }}
          />
          <p
            className="mono"
            style={{ color: 'var(--muted)', fontSize: 13.5 }}
          >
            Filed under {article.category} · TKT-
            {article.id.toString().padStart(4, '0')} ·{' '}
            {formatDate(article.date)}
          </p>
          <p>
            <Link href="/ask" className="btn primary">
              Got a related question? Ask A IT Chick →
            </Link>
          </p>
          <p style={{ marginTop: 12 }}>
            <Link href="/articles" className="mono" style={{ fontWeight: 700 }}>
              ← Back to all articles
            </Link>
          </p>
        </div>
      </div>
    </article>
  );
}

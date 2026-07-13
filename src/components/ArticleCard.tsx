import Link from 'next/link';
import type { Article } from '@/content/articles';

function formatDate(iso: string) {
  const d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="article-card"
      aria-label={`${article.title} — read article`}
    >
      <span className="ticket">TKT-{article.id.toString().padStart(4, '0')}</span>
      <span className="meta">
        <span className="chip">{article.category}</span>
        <span>{formatDate(article.date)}</span>
        <span>· {article.readingMinutes} min</span>
      </span>
      <h3>{article.title}</h3>
      <p>{article.description}</p>
      <span
        className="mono"
        style={{
          marginTop: 'auto',
          color: 'var(--accent)',
          fontWeight: 700,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}
      >
        Read →
      </span>
    </Link>
  );
}

import type { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import { getAllArticles } from '@/content/articles';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Articles',
  description: `Real IT stories, AI experiments, and plain-English answers from ${site.name}.`,
  alternates: { canonical: `${site.url}/articles` },
};

export default function ArticlesPage() {
  const all = getAllArticles();
  const categories = Array.from(new Set(all.map((a) => a.category)));

  return (
    <>
      <section className="hero" style={{ paddingBottom: 30 }}>
        <div className="container">
          <span className="stamp">// Log · All Entries</span>
          <h1 style={{ marginTop: 22 }}>Articles.</h1>
          <p className="lead">
            Real IT stories, AI experiments, and opinions that came from
            actually doing the work. Sorted newest first.
          </p>

          <div className="filter-row" aria-label="Categories">
            <span className="chip filled">All</span>
            {categories.map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="grid-articles">
            {all.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

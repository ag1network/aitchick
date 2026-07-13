import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
  const year = 2026;
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--ink)' }}>
            {site.name}
          </div>
          <div className="mono" style={{ marginTop: 4, color: 'var(--muted)' }}>
            {site.tagline}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          <Link href="/articles">Articles</Link>
          <Link href="/ask">Ask</Link>
          <Link href="/stuff">Stuff I Use</Link>
          <Link href="/about">About</Link>
        </div>
        <div className="mono" style={{ color: 'var(--muted)' }}>
          © {year} {site.name}
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="hero">
      <div className="container">
        <span className="stamp">// 404 · Ticket Not Found</span>
        <h1 style={{ marginTop: 22 }}>Nothing here.</h1>
        <p className="lead">
          This URL does not point at anything I have written yet. Head back
          to the field notes.
        </p>
        <div className="hero-ctas">
          <Link href="/" className="btn primary">
            Back to home
          </Link>
          <Link href="/articles" className="btn">
            Browse articles
          </Link>
        </div>
      </div>
    </section>
  );
}

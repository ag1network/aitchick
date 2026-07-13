import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Stuff I Actually Use',
  description:
    "Hardware, software, and AI tools I've actually used in real IT work. No affiliate slop.",
  alternates: { canonical: `${site.url}/stuff` },
};

const groups = [
  {
    label: 'Networking & Wi-Fi',
    items: [
      'Prosumer / mesh routers I use for real houses.',
      'Switches worth the extra money.',
      'The access points I put in offices.',
    ],
  },
  {
    label: 'Laptops & Peripherals',
    items: [
      'Laptops that survive a business user.',
      'Docks and monitors that do not fight you.',
      'The keyboards, headsets and webcams that stay on my desk.',
    ],
  },
  {
    label: 'Software & IT Tools',
    items: [
      'Remote support tools I actually reach for.',
      'Password managers I trust for teams.',
      'Backup and monitoring gear that has saved me.',
    ],
  },
  {
    label: 'AI Tools',
    items: [
      'Coding assistants I use daily.',
      'Writing and research tools worth their subscription.',
      'Automations that replaced a task I hated.',
    ],
  },
];

export default function StuffPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="stamp">// Recommendations</span>
          <h1 style={{ marginTop: 22 }}>Stuff I actually use.</h1>
          <p className="lead">
            This page is going to fill up with the hardware, software, and AI
            tools I actually put on my own desk, in my own house, and in the
            businesses I support. Nothing goes here unless I have used it.
          </p>
        </div>
      </section>

      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="container">
          <div className="stack-40">
            {groups.map((group) => (
              <div key={group.label}>
                <div
                  className="section-head"
                  style={{ marginBottom: 16 }}
                >
                  <div>
                    <span className="eyebrow">// {group.label}</span>
                    <h2 style={{ marginTop: 6 }}>{group.label}</h2>
                  </div>
                </div>
                <div className="stuff-grid">
                  {group.items.map((item) => (
                    <div key={item} className="stuff-card">
                      <div className="status">Coming soon · TBD</div>
                      <h3>Placeholder recommendation</h3>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="disclosure">
              <strong>Disclosure.</strong> Some links on this page will
              eventually be affiliate links. When they are, I will say so on
              that specific item. Nothing shows up on this page unless I have
              actually used it. If it does not earn its spot, it does not stay.
              I do not accept payment to include a product.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

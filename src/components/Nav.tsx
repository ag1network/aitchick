'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { href: '/articles', label: 'Articles' },
  { href: '/ask', label: 'Ask A IT Chick' },
  { href: '/stuff', label: 'Stuff I Use' },
  { href: '/about', label: 'About' },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-inner">
        <Link href="/" className="nav-brand" aria-label="A IT Chick — home">
          <Image
            src="/aitchick-logo.png"
            alt=""
            width={36}
            height={36}
            priority
          />
          <span className="nav-brand-name">
            A IT Chick
            <span className="nav-brand-tag">Field Notes</span>
          </span>
        </Link>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <ul
          id="nav-links"
          className={`nav-links${open ? ' open' : ''}`}
          onClick={() => setOpen(false)}
        >
          {links.map((l) => {
            const active =
              pathname === l.href ||
              (l.href !== '/' && pathname?.startsWith(l.href));
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import Icon from './Icon';
import { GITHUB_URL } from '@/lib/site';

const LINKS = [
  { href: '/find', label: 'Find' },
  { href: '/countries', label: 'Countries' },
  { href: '/data', label: 'Data' },
  { href: '/faq', label: 'Q&A' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" aria-label="SupaCraft home" onClick={() => setOpen(false)}>
          <Logo size={30} />
        </Link>
        <nav className={`nav-links${open ? ' open' : ''}`} id="nav-links" aria-label="Main navigation">
          {LINKS.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + '/');
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link${active ? ' active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href={GITHUB_URL}
            className="nav-link nav-github only-mobile"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <Icon name="github" size={15} />
            Star on GitHub
          </a>
        </nav>
        <div className="nav-right">
          <ThemeToggle />
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="badge-grad hide-sm"
            aria-label="Star SupaCraft on GitHub"
          >
            <Icon name="star" size={14} />
            Star on GitHub
          </a>
          <button
            className="icon-btn menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

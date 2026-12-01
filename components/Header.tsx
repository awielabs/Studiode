'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface NavLinkItem {
  num: string;
  label: string;
  href: string;
}

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: NavLinkItem[] = [
    { num: '01', label: 'HOME', href: '/' },
    { num: '02', label: 'ABOUT US', href: '/about' },
    { num: '03', label: 'PROJECTS', href: '/projects' },
    { num: '04', label: 'CONTACT US', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="site-header header-demo-final">
      <div className="container header-inner">
        {/* Brand / Logo */}
        <Link href="/" className="brand-link" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }}>
          {/* Logo image — bigger & prominent */}
          <Image
            src="/logo/studio-depth-nav-logo.svg"
            alt="Studio De.PTH Logo"
            width={113}
            height={68}
            priority
            className="brand-logo-img brand-logo-img-final"
            style={{ height: '68px', width: 'auto' }}
          />
          {/* Brand text */}
          <span
            style={{
              fontFamily: "var(--font-typewriter, 'Courier Prime', monospace)",
              fontSize: '1.45rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#111111',
              lineHeight: 1,
            }}
          >
            STUDIO{' '}
            <span style={{ color: '#941B1B' }}>
              D<span className="brand-e">e</span>.
            </span>
            PTH
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href} className="nav-item">
                  <Link
                    href={link.href}
                    className={`nav-link ${active ? 'active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className={`mobile-nav-toggle ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-drawer-list">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`mobile-drawer-link ${active ? 'active' : ''}`}
                    onClick={closeMenu}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

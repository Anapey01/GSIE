'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#executives', label: 'Executives' },
  { href: '/news', label: 'News' },
  { href: '/#events', label: 'Events' },
];

export default function Header({ portalUrl }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[200] border-b bg-white transition-[border-color,box-shadow] duration-500 ${
        scrolled || open ? 'border-slate-200 shadow-[0_8px_30px_-18px_rgba(12,35,64,0.35)]' : 'border-transparent'
      }`}
    >
      <div className="container-page flex h-[76px] items-center justify-between gap-4">
        <Link
          href="/"
          className={`flex shrink-0 origin-left items-center gap-3 transition-transform sm:gap-4 duration-500 ${scrolled ? 'lg:scale-90' : ''}`}
        >
          <Image src="/images/ghie-logo.png" alt="Ghana Institution of Engineering" width={435} height={141} sizes="124px" className="h-8 w-auto max-[359px]:h-6 sm:h-10" priority />
          <span className="h-8 w-px bg-slate-200" />
          <Image src="/images/aamusted-logo.png" alt="University of Skills Training and Entrepreneurial Development" width={951} height={235} sizes="162px" className="h-8 w-auto max-[359px]:h-6 sm:h-10" priority />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-9">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-slate-600 transition-colors duration-300 hover:text-ghie-navy">
              {link.label}
            </a>
          ))}
          {portalUrl && (
            <a href={portalUrl} className="border border-slate-300 px-4 py-3 font-semibold transition-colors duration-300 hover:border-ghie-navy xl:-mr-5 xl:px-6">
              Sign in
            </a>
          )}
          <a href="/#membership" className="btn-primary border border-transparent px-4 py-3 xl:px-6">
            Become a member
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 p-2 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="name-fade absolute inset-x-0 top-full border-b border-slate-200 bg-white px-5 pb-6 pt-2 lg:hidden"
        >
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block border-b border-slate-100 py-4 text-xl font-medium">
              {link.label}
            </a>
          ))}
          {portalUrl && (
            <a href={portalUrl} className="mr-3 mt-6 inline-flex border border-slate-300 px-7 py-4 font-semibold">
              Sign in
            </a>
          )}
          <a href="/#membership" onClick={() => setOpen(false)} className="btn-primary mt-6 border border-transparent">
            Become a member
          </a>
        </nav>
      )}
    </header>
  );
}

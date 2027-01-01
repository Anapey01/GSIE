import Image from 'next/image';
import { SITE } from '@/lib/site';

const CONTACTS = [
  SITE.email && { label: SITE.email, href: `mailto:${SITE.email}` },
  SITE.phone && { label: SITE.phone, href: `tel:${SITE.phone.replace(/[^+\d]/g, '')}` },
].filter(Boolean);

// Brand marks from Simple Icons, drawn in the text colour.
const SOCIAL = [
  SITE.linkedin && {
    label: 'LinkedIn',
    href: SITE.linkedin,
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  SITE.instagram && {
    label: 'Instagram',
    href: SITE.instagram,
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
  },
  SITE.facebook && {
    label: 'Facebook',
    href: SITE.facebook,
    path: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  },
].filter(Boolean);

const LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Executives', href: '/#executives' },
  { label: 'News', href: '/news' },
  { label: 'Events', href: '/#events' },
  { label: 'Membership', href: '/#membership' },
];

const GHIE = { label: 'ghie.org.gh', href: 'https://ghie.org.gh' };

export default function FooterSection({ portalUrl }) {
  return (
    <footer className="bg-ghie-navy text-slate-300">
      <div className="container-page py-16 lg:py-20">
        {portalUrl && (
          <div className="mb-14 flex flex-col gap-8 border-b border-white/20 pb-14 lg:mb-20 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
            <div>
              <h2 className="headline text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.08] tracking-[-0.03em] text-white">Member portal</h2>
              <p className="mt-4 max-w-[30rem] text-lg leading-relaxed">
                Members can check their card and dues. Alumni can join the chapter directory.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={portalUrl} className="btn-primary border border-transparent">
                Sign in
              </a>
              <a
                href={`${portalUrl}/signup`}
                className="inline-flex items-center justify-center border border-white/40 px-7 py-4 font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ghie-navy"
              >
                Create an account
              </a>
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
              <Image src="/images/ghie-logo-white.png" alt="Ghana Institution of Engineering" width={435} height={141} sizes="150px" className="h-12 w-auto" />
              <Image src="/images/aamusted-logo-white.png" alt="University of Skills Training and Entrepreneurial Development" width={951} height={235} sizes="200px" className="h-12 w-auto" />
            </div>
            <p className="mt-7 max-w-[26rem] text-lg leading-relaxed">
              The Ghana Institution of Engineering student chapter at USTED.
            </p>
            {SOCIAL.length > 0 && (
              <ul aria-label="Follow the chapter" className="mt-7 flex gap-3">
                {SOCIAL.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} (opens in a new tab)`}
                      title={s.label}
                      className="flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ghie-navy"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <LinkList title="On this page" links={LINKS} className="lg:col-span-3" />
          {/* Full width on phones, so a long email address fits on one line */}
          <LinkList title={CONTACTS.length > 0 ? 'Contact' : 'GhIE'} links={[...CONTACTS, GHIE]} className="col-span-2 sm:col-span-1 lg:col-span-3" />
        </div>
      </div>
    </footer>
  );
}

function LinkList({ title, links, className }) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="transition-colors duration-300 [overflow-wrap:anywhere] hover:text-white">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

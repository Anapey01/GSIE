import Image from 'next/image';
import { SITE } from '@/lib/site';

const CONTACTS = [
  SITE.email && { label: SITE.email, href: `mailto:${SITE.email}` },
  SITE.phone && { label: SITE.phone, href: `tel:${SITE.phone.replace(/[^+\d]/g, '')}` },
  SITE.instagram && { label: 'Instagram', href: SITE.instagram },
  SITE.linkedin && { label: 'LinkedIn', href: SITE.linkedin },
  SITE.facebook && { label: 'Facebook', href: SITE.facebook },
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
          </div>
          <LinkList title="On this page" links={LINKS} className="lg:col-span-3" />
          <LinkList title={CONTACTS.length > 0 ? 'Contact' : 'GhIE'} links={[...CONTACTS, GHIE]} className="lg:col-span-3" />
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
            <a href={link.href} className="transition-colors duration-300 hover:text-white">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

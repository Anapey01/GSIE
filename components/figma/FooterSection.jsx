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
  { label: 'About', href: '#about' },
  { label: 'Executives', href: '#executives' },
  { label: 'News', href: '#news' },
  { label: 'Events', href: '#events' },
  { label: 'Membership', href: '#membership' },
];

const GHIE = { label: 'ghie.org.gh', href: 'https://ghie.org.gh' };

export default function FooterSection() {
  return (
    <footer className="bg-ghie-navy text-slate-300">
      <div className="container-page py-16 lg:py-20">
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

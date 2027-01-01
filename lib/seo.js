// Search engine and link preview details shared by every page.
import { FOUNDER, SITE } from './site';
import { isCloudinary } from './photos';

// The chapter's own domain. Search engines, the sitemap and link previews all use it, even when a page
// is opened on gsie.vercel.app, so Google lists one address. SITE_URL overrides it.
export const DOMAIN = 'https://ghieustedchapter.com';

function readSiteUrl() {
  const onVercel = Boolean(process.env.VERCEL_ENV);
  const raw = process.env.SITE_URL || (onVercel ? DOMAIN : 'http://localhost:3000');
  return raw.replace(/\/+$/, '');
}

export const SITE_URL = readSiteUrl();

// Preview deployments on Vercel copy the whole site; only production should be in search results.
export const INDEXABLE = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';

export const NAME = 'GhIE Student Chapter, USTED';
export const SHORT_NAME = 'GhIE USTED';
// About 150 characters, so Google shows it whole.
export const DESCRIPTION =
  'The Ghana Institution of Engineering (GhIE) student chapter at USTED. Meet the executives, read chapter news, see upcoming events and become a member.';
export const KEYWORDS = [
  'GhIE USTED',
  'GhIE student chapter',
  'Ghana Institution of Engineering',
  'USTED engineering students',
  'University of Skills Training and Entrepreneurial Development',
  'engineering students Ghana',
  'GhIE membership',
];

// Search results show about 155 characters of a description and 60 of a title.
export function shorten(text, max = 155) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:–-]+$/, '')}…`;
}

// A page title with " · GhIE USTED" after it, unless that would make it too long to show in full.
export const pageTitle = (title) => (title.length + SHORT_NAME.length + 3 > 60 ? { absolute: title } : title);

export const absolute = (path) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

// Open Graph keeps only the fields a page gives, so every page starts from these.
export const openGraph = (extra = {}) => ({
  siteName: NAME,
  locale: 'en_GH',
  type: 'website',
  ...extra,
});

// A 1200x630 copy of a story photo for link previews.
export function shareImage(url) {
  if (!url) return undefined;
  if (isCloudinary(url)) return url.replace('/image/upload/', '/image/upload/c_fill,g_auto,w_1200,h_630,f_jpg,q_auto/');
  return absolute(url);
}

const sameAs = [SITE.instagram, SITE.linkedin, SITE.facebook].filter(Boolean);

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: NAME,
  alternateName: ['GhIE USTED', 'Ghana Institution of Engineering Student Chapter, USTED'],
  url: SITE_URL,
  logo: absolute('/images/ghie-logo.png'),
  description: DESCRIPTION,
  ...(FOUNDER.name && { founder: { '@type': 'Person', name: FOUNDER.name } }),
  parentOrganization: { '@type': 'Organization', name: 'Ghana Institution of Engineering', alternateName: 'GhIE' },
  address: { '@type': 'PostalAddress', addressCountry: 'GH' },
  areaServed: 'Ghana',
  ...(SITE.email && {
    email: SITE.email,
    contactPoint: { '@type': 'ContactPoint', contactType: 'enquiries', email: SITE.email, availableLanguage: 'English' },
  }),
  ...(sameAs.length > 0 && { sameAs }),
};

// Upcoming events as schema.org events, so search results can show their date and place.
export const eventData = (events) =>
  events.map((event) => ({
    '@type': 'Event',
    name: event.title,
    startDate: event.date,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.venue || 'USTED campus',
      address: { '@type': 'PostalAddress', addressCountry: 'GH' },
    },
    organizer: { '@id': `${SITE_URL}/#organization` },
    ...(event.url && { url: event.url }),
  }));

export const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

// Structured data in a script tag. "<" is escaped so text from a story cannot close the tag.
export function JsonLd({ data }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

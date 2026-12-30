// Search engine and link preview details shared by every page.
import { FOUNDER, SITE } from './site';
import { isCloudinary } from './photos';

// The address search engines should list. Set SITE_URL once the chapter has its own domain;
// until then Vercel's production address is used.
function readSiteUrl() {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    'http://localhost:3000';
  return raw.replace(/\/+$/, '');
}

export const SITE_URL = readSiteUrl();

// Preview deployments on Vercel copy the whole site; only production should be in search results.
export const INDEXABLE = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';

export const NAME = 'GhIE Student Chapter, USTED';
export const SHORT_NAME = 'GhIE USTED';
export const DESCRIPTION =
  'The Ghana Institution of Engineering (GhIE) student chapter at the University of Skills Training and Entrepreneurial Development (USTED): executives, news, events, photos and membership.';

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
  ...(SITE.email && { email: SITE.email }),
  ...(sameAs.length > 0 && { sameAs }),
};

export const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
});

// Structured data in a script tag. "<" is escaped so text from a story cannot close the tag.
export function JsonLd({ data }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

import './globals.css';
import { Archivo, Hanken_Grotesk } from 'next/font/google';
import { DESCRIPTION, INDEXABLE, KEYWORDS, NAME, SHORT_NAME, SITE_URL, openGraph } from '@/lib/seo';

const hanken = Hanken_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-hanken' });
const archivo = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'], variable: '--font-archivo' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${NAME} · Ghana Institution of Engineering`, template: `%s · ${SHORT_NAME}` },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SHORT_NAME,
  alternates: { canonical: '/' },
  openGraph: openGraph({ url: '/', title: NAME, description: DESCRIPTION }),
  twitter: { card: 'summary_large_image' },
  robots: INDEXABLE ? { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } } : { index: false, follow: false },
  // Stops iPhones turning numbers and addresses into blue links. Real phone links use tel: on purpose.
  formatDetection: { telephone: false, address: false, email: false, date: false },
  // Google Search Console's HTML tag check. DNS verification in Cloudflare works too and needs nothing here.
  ...(process.env.GOOGLE_SITE_VERIFICATION && { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }),
  appleWebApp: { title: SHORT_NAME, statusBarStyle: 'default' },
};

// The colour Safari uses for its bars around the page.
export const viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GH" className={`${hanken.variable} ${archivo.variable}`}>
      <body className="bg-white font-sans text-ghie-navy antialiased">{children}</body>
    </html>
  );
}

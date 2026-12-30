import './globals.css';
import { Archivo, Hanken_Grotesk } from 'next/font/google';

const hanken = Hanken_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-hanken' });
const archivo = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'], variable: '--font-archivo' });

export const metadata = {
  title: 'GhIE Student Chapter, USTED',
  description:
    'The Ghana Institution of Engineering student chapter at USTED: executives, news, events and membership.',
  // Stops iPhones turning numbers and addresses into blue links. Real phone links use tel: on purpose.
  formatDetection: { telephone: false, address: false, email: false, date: false },
  appleWebApp: { title: 'GhIE USTED', statusBarStyle: 'default' },
};

// The colour Safari uses for its bars around the page.
export const viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${hanken.variable} ${archivo.variable}`}>
      <body className="bg-white font-sans text-ghie-navy antialiased">{children}</body>
    </html>
  );
}

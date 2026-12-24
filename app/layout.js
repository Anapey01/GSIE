import './globals.css';
import { Archivo, Hanken_Grotesk } from 'next/font/google';

const hanken = Hanken_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-hanken' });
const archivo = Archivo({ subsets: ['latin'], display: 'swap', axes: ['wdth'], variable: '--font-archivo' });

export const metadata = {
  title: 'GhIE Student Chapter, USTED',
  description:
    'The Ghana Institution of Engineering student chapter at USTED: executives, news, events and membership.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${hanken.variable} ${archivo.variable}`}>
      <body className="bg-white font-sans text-ghie-navy antialiased">{children}</body>
    </html>
  );
}

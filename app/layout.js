import './globals.css';
import { Inter, Syne } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
});

export const metadata = {
  title: 'Temporarily Unavailable',
  description: 'This website is temporarily unavailable while maintenance is underway.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Temporarily Unavailable',
    description: 'This website is temporarily unavailable while maintenance is underway.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Temporarily Unavailable',
    description: 'This website is temporarily unavailable while maintenance is underway.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#050B18" />
        <meta httpEquiv="x-ua-compatible" content="IE=edge" />
      </head>
      <body>{children}</body>
    </html>
  );
}

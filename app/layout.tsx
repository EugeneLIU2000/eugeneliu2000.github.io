/* eslint-disable nextjs/no-page-custom-font -- App Router root layout loads webfonts for static export. */
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://eugeneliu2000.github.io'),
  alternates: { canonical: '/' },
  title: 'Yingjian Liu | Theoretical Quantum Physics',
  description:
    'Yingjian Liu is a PhD candidate in theoretical physics at Leiden University, researching quantum algorithms and quantum simulation. Publications, academic updates, education, and photographs.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    url: '/',
    title: 'Yingjian Liu | Theoretical Quantum Physics',
    description:
      'Quantum algorithms and quantum simulation. PhD candidate at Leiden University.',
    type: 'website',
    locale: 'en_GB',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400..500;1,6..72,400..500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

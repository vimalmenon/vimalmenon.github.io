import { JSX } from 'react';

import type { Metadata } from 'next';

import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

import { ThemeContext } from '@contexts';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

const SITE_URL = 'https://vimalmenon.com';

const DESCRIPTION =
  'Full-stack developer in Hong Kong with 16 years building React, TypeScript and Python ' +
  'web products, Kubernetes platforms and cloud architecture. CKAD certified.';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  authors: [{ name: 'Vimal Menon', url: SITE_URL }],
  creator: 'Vimal Menon',
  description: DESCRIPTION,
  keywords: [
    'Vimal Menon',
    'full-stack developer',
    'Hong Kong developer',
    'React developer',
    'TypeScript',
    'Next.js',
    'Python',
    'FastAPI',
    'Kubernetes',
    'cloud architecture',
    'CKAD',
  ],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    description: DESCRIPTION,
    images: [
      {
        alt: 'Vimal Menon — Senior Full-Stack Engineer',
        height: 630,
        url: '/og-image.png',
        width: 1200,
      },
    ],
    locale: 'en_HK',
    siteName: 'Vimal Menon',
    title: 'Vimal Menon | Full-Stack Developer & Cloud Architect',
    type: 'website',
    url: SITE_URL,
  },
  robots: {
    follow: true,
    googleBot: {
      follow: true,
      index: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
    index: true,
  },
  title: {
    default: 'Vimal Menon | Full-Stack Developer & Cloud Architect',
    template: '%s | Vimal Menon',
  },
  twitter: {
    card: 'summary_large_image',
    description: DESCRIPTION,
    images: ['/og-image.png'],
    title: 'Vimal Menon | Full-Stack Developer & Cloud Architect',
  },
};

// Person + WebSite structured data. sameAs ties the entity to the profiles that
// prove it exists, which is what a knowledge panel is built from.
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@id': `${SITE_URL}/#person`,
      '@type': 'Person',
      jobTitle: 'Senior Full-Stack Engineer',
      knowsAbout: [
        'React',
        'TypeScript',
        'Next.js',
        'Python',
        'FastAPI',
        'Kubernetes',
        'Cloud architecture',
        'Azure',
      ],
      name: 'Vimal Menon',
      sameAs: ['https://github.com/vimalmenon', 'https://www.linkedin.com/in/real-vimal-menon/'],
      url: SITE_URL,
      worksFor: { '@type': 'Organization', name: 'Société Générale' },
    },
    {
      '@id': `${SITE_URL}/#website`,
      '@type': 'WebSite',
      author: { '@id': `${SITE_URL}/#person` },
      description: DESCRIPTION,
      inLanguage: 'en-HK',
      name: 'Vimal Menon',
      publisher: { '@id': `${SITE_URL}/#person` },
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}>
        <ThemeContext>{children}</ThemeContext>
      </body>
    </html>
  );
}

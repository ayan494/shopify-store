import React from 'react';
import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-d',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
});

const inter = Inter({
  variable: '--font-b',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-m',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Orenza - Luxury Performance & Lifestyle Essentials',
  description:
    'Orenza engineers premium audio, wearables, recovery tech and refined apparel for the discerning lifestyle. Luxury redefined. Elevate your experience.',
  metadataBase: new URL('https://orenza.example.com'),
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/logo-icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.svg',
    apple: '/logo-icon.png',
  },
  openGraph: {
    title: 'Orenza - Elevate. Refine. Perform.',
    description: 'Luxury performance tech and lifestyle essentials. Engineered for excellence.',
    type: 'website',
    images: [
      {
        url: '/logo-full.png',
        width: 1200,
        height: 320,
        alt: 'Orenza logo',
      },
    ],
  },
  other: {
    'theme-color': '#07070c',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
      </head>
      <body>{children}</body>
    </html>
  );
}

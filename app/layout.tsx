import type { Metadata } from 'next';
import { Courier_Prime, Space_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import LoadingScreen from '@/components/LoadingScreen';

const courierPrime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-typewriter',
  display: 'swap',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Studio De.PTH — Design for People + Transformative Habitats',
  description:
    'Studio De.PTH is a multidisciplinary Urban Design, Architecture and Interior Design practice based in Mumbai, rooted in the belief that Form Follows People.',
  keywords: [
    'Studio De.PTH',
    'Urban Design',
    'Architecture',
    'Interior Design',
    'Transformative Habitats',
    'Mumbai Architecture',
  ],
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${courierPrime.variable} ${spaceMono.variable}`}>
      <body>
        <div className="demo-concept-wrapper demo-concept-final" data-concept="final">
          <LoadingScreen />
          <Header />
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}

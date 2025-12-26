import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Serif_Devanagari } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { AuthProvider } from '@/components/providers/AuthProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const notoSerif = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  display: 'swap',
  variable: '--font-devanagari',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vichaarvimarsh.com'),
  title: {
    default: 'विचार विमर्श - Vichaar Vimarsh | Hindi & English Blog',
    template: '%s | विचार विमर्श',
  },
  description:
    'A beautiful bilingual platform for sharing thoughts, poems, and stories in Hindi and English. Discover inspiring content in कविताएं (poems), कहानियां (stories), and विचार (thoughts).',
  keywords: [
    'Hindi blog',
    'Hindi poems',
    'Hindi stories',
    'Hindi thoughts',
    'कविताएं',
    'कहानियां',
    'विचार',
    'bilingual blog',
    'Indian literature',
    'Hindi English blog',
  ],
  authors: [{ name: 'Vichaar Vimarsh' }],
  creator: 'Vichaar Vimarsh',
  publisher: 'Vichaar Vimarsh',
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    alternateLocale: 'en_US',
    url: 'https://vichaarvimarsh.com',
    siteName: 'विचार विमर्श - Vichaar Vimarsh',
    title: 'विचार विमर्श - Vichaar Vimarsh | Hindi & English Blog',
    description:
      'A beautiful bilingual platform for sharing thoughts, poems, and stories in Hindi and English.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'विचार विमर्श - Vichaar Vimarsh',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'विचार विमर्श - Vichaar Vimarsh',
    description:
      'A beautiful bilingual platform for sharing thoughts, poems, and stories in Hindi and English.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" suppressHydrationWarning>
      <body className={`${inter.variable} ${notoSerif.variable} antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-black transition-colors duration-300">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

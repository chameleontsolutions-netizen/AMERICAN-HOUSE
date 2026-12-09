import type { Metadata, Viewport } from 'next';
import { Aref_Ruqaa, Cairo, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-aref',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AMERICAN HOUSE — لأن راحتك هي الأهم',
  description:
    'تجربة النوم الفندقي الفاخر — مراتب طبية، كفرات حماية، مخدات، وألحفة فاخرة من أمريكان هاوس. لأن راحتك هي الأهم.',
  openGraph: {
    title: 'AMERICAN HOUSE — لأن راحتك هي الأهم',
    description:
      'تجربة النوم الفندقي الفاخر — مراتب طبية، كفرات حماية، مخدات، وألحفة فاخرة من أمريكان هاوس.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AMERICAN HOUSE — لأن راحتك هي الأهم',
    description:
      'تجربة النوم الفندقي الفاخر — مراتب طبية، كفرات حماية، مخدات، وألحفة فاخرة من أمريكان هاوس.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0052FF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${arefRuqaa.variable} ${plusJakarta.variable}`}
    >
      <body className="antialiased selection:bg-[#0052FF]/15 selection:text-[#0B2265]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

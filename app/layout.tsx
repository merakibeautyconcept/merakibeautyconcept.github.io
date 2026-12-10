import type {Metadata} from 'next';
import { Montserrat, Noto_Serif_Display } from 'next/font/google';
import './globals.css'; // Global styles

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

const notoSerif = Noto_Serif_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://merakibeautyconcept.com.br'),
  title: 'Meraki Beauty Concept | Beleza com Intenção',
  description: 'Elevar a autoestima através de um cuidado sofisticado, natural e intencional. Salão de beleza premium em Mossoró, RN.',
  authors: [{ name: 'Meraki Beauty Concept' }],
  keywords: ['salão de beleza', 'Mossoró', 'estética', 'unhas', 'coloração', 'beauty concept', 'Meraki'],
  openGraph: {
    title: 'Meraki Beauty Concept | Beleza com Intenção',
    description: 'Transformamos o cuidado estético em uma experiência profunda, sensorial e significativa. Sofisticação, naturalidade e intencionalidade em Mossoró.',
    siteName: 'Meraki Beauty Concept',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Meraki Beauty Concept',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meraki Beauty Concept | Beleza com Intenção',
    description: 'Transformamos o cuidado estético em uma experiência profunda, sensorial e significativa.',
    images: ['/assets/og-image.jpg'],
  },
  icons: {
    icon: '/assets/logo.png',
    apple: '/assets/logo.png',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: 'Meraki Beauty Concept',
  description: 'Elevar a autoestima através de um cuidado sofisticado, natural e intencional.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Amâncio Leite, 59A, Boa Vista',
    addressLocality: 'Mossoró',
    addressRegion: 'RN',
    postalCode: '59606-040',
    addressCountry: 'BR',
  },
  telephone: '+55-84-98765-8021',
  email: 'merakibeautconcept@gmail.com',
  openingHours: 'Su-Sa 07:00-21:00',
  url: 'https://merakibeautyconcept.com.br',
  sameAs: [
    'https://www.instagram.com/meraki.beautyconcept',
    'https://www.facebook.com/merakibeautyconcept',
    'https://www.tiktok.com/@meraki.beauty.con',
  ],
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${montserrat.variable} ${notoSerif.variable} font-sans antialiased bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

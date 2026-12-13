import type {Metadata, Viewport} from 'next';
import { Montserrat, Noto_Serif_Display } from 'next/font/google';
import './globals.css'; // Global styles
import AnalyticsEvents from '@/components/AnalyticsEvents';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

const notoSerif = Noto_Serif_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  axes: ['wdth'],
});

export const viewport: Viewport = {
  themeColor: '#141414',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://merakibeautyconcept.com.br'),
  title: 'Unhas em Gel e Spa em Mossoró-RN | Meraki Beauty Concept',
  description: 'Unhas em gel, blindagem, alongamento natural e spa sensorial na Boa Vista, Mossoró-RN. Cutilagem com brocas, sem alicate e sem dor. Nota 5,0 no Google. Agende sua experiência.',
  authors: [{ name: 'Meraki Beauty Concept' }],
  keywords: ['unhas em gel Mossoró', 'manicure Mossoró', 'pedicure Mossoró', 'spa Mossoró', 'blindagem em gel', 'alongamento natural', 'cutilagem com brocas', 'Boa Vista Mossoró', 'Meraki Beauty Concept'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Meraki Beauty Concept | Unhas em Gel e Spa em Mossoró-RN',
    description: 'Unhas em gel, blindagem e spa sensorial na Boa Vista, Mossoró-RN. Transformamos o cuidado estético em uma experiência profunda, sensorial e significativa.',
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
    title: 'Meraki Beauty Concept | Unhas em Gel e Spa em Mossoró-RN',
    description: 'Unhas em gel, blindagem e spa sensorial na Boa Vista, Mossoró-RN. Nota 5,0 no Google.',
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
  priceRange: 'R$ 20 - R$ 180',
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -5.19407,
    longitude: -37.35527,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '28',
  },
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
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MG9NGGFL');`,
          }}
        />
        {/* Microsoft Clarity */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zrkf0ibpak");`,
          }}
        />
        {/* Google Analytics 4 */}

        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','826708260453700');fbq('track','PageView');`,
          }}
        />
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }} src="https://www.facebook.com/tr?id=826708260453700&ev=PageView&noscript=1" alt="" />
        </noscript>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-RWNGH4QTN9" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-RWNGH4QTN9');
            `,
          }}
        />
      </head>
      <body className={`${montserrat.variable} ${notoSerif.variable} font-sans antialiased bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300`} suppressHydrationWarning>
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MG9NGGFL" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
        </noscript>
        {children}
        <AnalyticsEvents />
      </body>
    </html>
  );
}

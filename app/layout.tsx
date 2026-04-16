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
  title: 'Meraki Beauty Concept | Beleza com Intenção',
  description: 'Elevar a autoestima através de um cuidado sofisticado, natural e intencional.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth">
      <body className={`${montserrat.variable} ${notoSerif.variable} font-sans antialiased bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

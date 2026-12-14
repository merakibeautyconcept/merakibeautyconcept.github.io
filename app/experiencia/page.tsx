import type { Metadata } from 'next';
import ExperienciaPage from '@/components/ExperienciaPage';

export const metadata: Metadata = {
  title: 'Experiência do Cliente | Spa Sensorial em Mossoró-RN | Meraki Beauty Concept',
  description:
    'Netflix e Spotify para você, menu de bebidas e cápsulas, ambiente climatizado com aroma exclusivo: conheça a experiência sensorial da Meraki Beauty Concept no Boa Vista, Mossoró-RN. Nota 5,0 no Google.',
  alternates: {
    canonical: '/experiencia',
  },
  openGraph: {
    title: 'Experiência do Cliente | Meraki Beauty Concept — Mossoró-RN',
    description:
      'Muito além das unhas: um ambiente sensorial e acolhedor, com Netflix, Spotify, drinks de boas-vindas e aroma exclusivo no Boa Vista, Mossoró-RN.',
    url: '/experiencia',
  },
};

export default function Experiencia() {
  return <ExperienciaPage />;
}

import type { Metadata } from 'next';
import ServicosPage from '@/components/ServicosPage';

export const metadata: Metadata = {
  title: 'Serviços | Unhas em Gel, Manicure e Spa em Mossoró-RN | Meraki Beauty Concept',
  description:
    'Blindagem em gel, alongamento natural, manicure, pedicure, Quartzo Rosa Moment e spa sensorial no Boa Vista, Mossoró-RN. Veja serviços, duração e investimento. Nota 5,0 no Google. Agende online ou pelo WhatsApp.',
  alternates: {
    canonical: '/servicos',
  },
  openGraph: {
    title: 'Serviços | Meraki Beauty Concept — Mossoró-RN',
    description:
      'Serviços Essenciais, serviços em gel e experiências de spa no Boa Vista, Mossoró-RN. Blindagem em Gel, Quartzo Rosa Moment e muito mais, com hora marcada.',
    url: '/servicos',
  },
};

export default function Servicos() {
  return <ServicosPage />;
}

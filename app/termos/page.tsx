import type { Metadata } from 'next';
import TermosPage from '@/components/TermosPage';

export const metadata: Metadata = {
  title: 'Termos de Uso | Meraki Beauty Concept — Mossoró-RN',
  description:
    'Regras de agendamento da Meraki Beauty Concept em Mossoró-RN: sinal de reserva via Pix, pontualidade, cancelamento, remarcação, acompanhantes e formas de pagamento.',
  alternates: {
    canonical: '/termos',
  },
  openGraph: {
    title: 'Termos de Uso | Meraki Beauty Concept',
    description:
      'Como funciona o agendamento: sinal via Pix, tolerância de atraso, remarcação com 48h e formas de pagamento.',
    url: '/termos',
  },
};

export default function Termos() {
  return <TermosPage />;
}

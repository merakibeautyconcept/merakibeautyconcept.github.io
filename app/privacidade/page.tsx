import type { Metadata } from 'next';
import PrivacidadePage from '@/components/PrivacidadePage';

export const metadata: Metadata = {
  title: 'Política de Privacidade | Meraki Beauty Concept — Mossoró-RN',
  description:
    'Como a Meraki Beauty Concept coleta, usa e protege seus dados pessoais no agendamento online, no WhatsApp e na navegação do site, conforme a LGPD.',
  alternates: {
    canonical: '/privacidade',
  },
  openGraph: {
    title: 'Política de Privacidade | Meraki Beauty Concept',
    description:
      'Como cuidamos dos seus dados pessoais: agendamento, WhatsApp, cookies e seus direitos pela LGPD.',
    url: '/privacidade',
  },
};

export default function Privacidade() {
  return <PrivacidadePage />;
}

'use client';

import LegalPage, { type LegalSection } from '@/components/LegalPage';

const SECTIONS: LegalSection[] = [
  {
    title: 'Agendamento',
    paragraphs: [
      'Atendemos com hora marcada, de domingo a sábado, das 07h às 21h, na Rua Amâncio Leite, 59A, Boa Vista, Mossoró-RN.',
      'Você pode agendar pelo nosso site ou pelo WhatsApp (84) 98765-8021, informando o serviço, a data e o horário desejados. A confirmação do horário depende da disponibilidade da agenda.',
    ],
  },
  {
    title: 'Sinal de reserva',
    paragraphs: [
      'Para garantir sua reserva, pedimos um sinal de R$ 40,00 via Pix (chave: merakibeautconcept@gmail.com). O valor é abatido do preço final do serviço.',
      'Envie o comprovante pelo WhatsApp: sem o comprovante, o horário não fica reservado e pode ser ocupado por outra cliente.',
    ],
  },
  {
    title: 'Pontualidade',
    paragraphs: [
      'Temos tolerância de até 10 minutos de atraso. Depois disso, o atendimento pode ser reduzido ou precisar ser remarcado, para não prejudicar as próximas clientes.',
    ],
  },
  {
    title: 'Cancelamento e falta',
    paragraphs: [
      'Em caso de cancelamento ou falta sem remarcação dentro do prazo, o sinal de reserva não é reembolsado, pois o horário ficou bloqueado exclusivamente para você.',
    ],
  },
  {
    title: 'Remarcação',
    paragraphs: [
      'Precisou mudar o dia? Avise com pelo menos 48 horas de antecedência pelo WhatsApp. A remarcação depende da disponibilidade da agenda.',
    ],
  },
  {
    title: 'Acompanhantes',
    paragraphs: [
      'Para manter o ambiente tranquilo e o atendimento focado em você, não recebemos acompanhantes. A exceção é para menores de idade, que devem estar acompanhados de um responsável, com autorização dos pais ou responsáveis.',
    ],
  },
  {
    title: 'Serviços e preços',
    paragraphs: [
      'Os serviços, durações estimadas e preços vigentes estão na página de Serviços deste site. Os preços podem ser atualizados; vale o valor informado no momento da confirmação do agendamento.',
      'As durações são estimativas e podem variar conforme a avaliação das suas unhas e pés no atendimento.',
    ],
  },
  {
    title: 'Pagamento',
    paragraphs: [
      'Aceitamos Pix, cartão de débito, cartão de crédito e dinheiro. O sinal de reserva é abatido do valor final no dia do atendimento.',
    ],
  },
  {
    title: 'Indicação',
    paragraphs: [
      'Indicou uma amiga e ela agendou? Vocês duas ganham 10% de desconto: quem indica e quem foi indicada. Avise a gente no WhatsApp para aplicar o benefício.',
    ],
  },
  {
    title: 'Privacidade',
    paragraphs: [
      'O tratamento dos seus dados pessoais segue a nossa Política de Privacidade, disponível neste site.',
    ],
  },
  {
    title: 'Contato',
    paragraphs: [
      'Dúvidas sobre estes termos ou sobre seu agendamento? Chame no WhatsApp (84) 98765-8021 ou envie um e-mail para merakibeautconcept@gmail.com.',
    ],
  },
];

export default function TermosPage() {
  return (
    <LegalPage
      eyebrow="Termos"
      title="Termos de Uso"
      subtitle="As regras de agendamento e atendimento da Meraki Beauty Concept."
      updatedAt="11 de dezembro de 2026"
      sections={SECTIONS}
    />
  );
}

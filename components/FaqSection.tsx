'use client';

import { motion } from 'motion/react';
import { ChevronDown, CalendarCheck } from 'lucide-react';

const FAQS = [
  {
    q: 'A cutilagem com brocas dói?',
    a: 'Não. Trabalhamos sem alicate e sem cortes: as brocas cauterizam o excesso de cutícula de forma limpa e indolor, com menor risco de contaminação. Com a manutenção regular, sua cutícula cresce cada vez menos.',
  },
  {
    q: 'Qual a diferença entre Blindagem, Banho em Gel e Alongamento?',
    a: 'A Blindagem em Gel (R$ 80) protege a unha natural com uma camada fina de gel estrutural, sem alongar. O Banho em Gel (R$ 100) reforça com gel construtor, ideal para unhas mais longas. O Alongamento Natural (R$ 180) estende o tamanho da unha com acabamento natural. Todos incluem cutilagem com brocas, esmaltação em gel e velaterapia, com produtos Bluwe de alto padrão.',
  },
  {
    q: 'Quanto tempo dura o gel?',
    a: 'Com os cuidados em casa, o gel dura até 30 dias. A Manutenção do Gel (R$ 130) é feita a cada 30 dias para reconstruir a estrutura e renovar a esmaltação.',
  },
  {
    q: 'Como faço para agendar?',
    a: 'Você pode agendar aqui pelo site, na seção de agendamento, ou pelo WhatsApp (84) 98765-8021. Atendemos com hora marcada, de domingo a sábado, das 07h às 21h.',
  },
  {
    q: 'Quais as formas de pagamento?',
    a: 'Aceitamos Pix, cartão de débito, cartão de crédito e dinheiro. E no nosso programa de indicação, quem indica e quem é indicada ganham 10% de desconto.',
  },
  {
    q: 'Onde fica o estúdio?',
    a: 'Rua Amâncio Leite, 59A, Boa Vista, Mossoró-RN — pertinho dos bairros 12 Anos e Nova Bethânia.',
  },
  {
    q: 'Posso levar acompanhante?',
    a: 'Para manter o ambiente tranquilo e exclusivo, não recebemos acompanhantes. A exceção é para menores de idade, acompanhadas de um responsável e com autorização dos pais.',
  },
];

const POLICY = [
  'Reserva garantida com sinal de R$ 40,00 via Pix (chave: merakibeautconcept@gmail.com), abatido do valor final do serviço.',
  'Envie o comprovante pelo WhatsApp para confirmar seu horário — sem o comprovante, o horário não fica reservado.',
  'Tolerância de atraso de até 10 minutos; após esse tempo, o atendimento pode ser comprometido.',
  'Em caso de cancelamento ou falta, o sinal não é reembolsável.',
  'Para remarcar, avise com pelo menos 48 horas de antecedência, sujeito à disponibilidade.',
];

export default function FaqSection() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section className="py-20 md:py-32 px-4 bg-background-light dark:bg-background-dark overflow-hidden" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">Dúvidas Frequentes</h2>
          <h3 className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white font-display">Perguntas e Respostas</h3>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-4">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group bg-white dark:bg-white/5 border border-primary/20 rounded-3xl px-6 py-5 shadow-sm"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-slate-900 dark:text-white text-base md:text-lg [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="w-5 h-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-background-dark border border-primary/30 rounded-[2rem] p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-5">
            <CalendarCheck className="w-6 h-6 text-primary" />
            <h4 className="text-2xl font-black text-white font-display">Política de Agendamento</h4>
          </div>
          <ul className="space-y-3 text-slate-300 leading-relaxed">
            {POLICY.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-primary mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-400">
            Detalhes completos nos{' '}
            <a href="/termos" className="underline underline-offset-4 hover:text-white transition-colors">
              Termos de Uso
            </a>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
}

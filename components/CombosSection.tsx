'use client';

import Image from 'next/image';
import { Calendar, Clock, MessageCircle, Wallet } from 'lucide-react';
import { motion } from 'motion/react';

type Combo = {
  title: string;
  tagline: string;
  image: string;
  includes: string[];
  duration: string;
  // Preço = soma dos serviços do catálogo confirmado (09/12/2026).
  // Incentivo (desconto/brinde do combo) aguarda decisão da Meraki — não inventar.
  price: string;
  incentive?: string;
  whatsappText: string;
};

const COMBOS: Combo[] = [
  {
    title: 'Alongamento + Manutenção',
    tagline: 'O comprimento dos sonhos, cuidado do primeiro dia ao retorno.',
    image: '/assets/alongamento-em-gel-1.jpg',
    includes: [
      'Alongamento Natural (R$ 180,00)',
      'Manutenção do Gel (R$ 130,00)',
      'Cutilagem com brocas nos dois atendimentos',
      'Esmaltação em gel e velaterapia',
    ],
    duration: 'Alongamento: 3 a 4 horas · Manutenção: 2 a 3 horas, a cada 30 dias',
    price: 'R$ 310,00',
    incentive: 'Condições especiais de pagamento adquirindo o combo — consulte pelo WhatsApp 🤎✨',
    whatsappText: 'Olá! Quero saber as condições especiais de pagamento do combo Alongamento + Manutenção 🤎✨',
  },
  {
    title: 'Blindagem + Pedicure Essencial',
    tagline: 'Mãos protegidas e pés renovados em uma única visita.',
    image: '/assets/blindagem-em-gel.jpg',
    includes: [
      'Blindagem em Gel (R$ 80,00)',
      'Pedicure Essencial (R$ 60,00)',
      'Cutilagem com brocas nas mãos e nos pés',
      'Esmaltação em gel, hidratação das cutículas e velaterapia',
    ],
    duration: '1 hora e 30 minutos a 2 horas e 30 minutos, na mesma visita',
    price: 'R$ 140,00',
    incentive: 'Condições especiais de pagamento adquirindo o combo — consulte pelo WhatsApp 🤎✨',
    whatsappText: 'Olá! Quero saber as condições especiais de pagamento do combo Blindagem + Pedicure Essencial 🤎✨',
  },
  {
    title: 'Quartzo Rosa Moment + Blindagem',
    tagline: 'A experiência sensorial completa, da cabeça aos pés — literalmente.',
    image: '/assets/quartzo-rosa-moment-1.jpg',
    includes: [
      'Quartzo Rosa Moment (R$ 160,00)',
      'Blindagem em Gel (R$ 80,00)',
      'Ritual sensorial dos pés com aromaterapia',
      'Unhas das mãos protegidas com gel Bluwe',
    ],
    duration: '2 a 3 horas e 30 minutos, na mesma visita',
    price: 'R$ 240,00',
    incentive: 'Condições especiais de pagamento adquirindo o combo — consulte pelo WhatsApp 🤎✨',
    whatsappText: 'Olá! Quero saber as condições especiais de pagamento do combo Quartzo Rosa Moment + Blindagem 🤎✨',
  },
];

function ComboCard({ combo }: { combo: Combo }) {
  const whatsappUrl = `https://wa.me/5584987658021?text=${encodeURIComponent(combo.whatsappText)}`;
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className="bg-white dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-xl p-10 lg:p-6 rounded-3xl group hover:border-primary transition-all duration-500 flex flex-col"
    >
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-8">
        <Image
          alt={combo.title}
          className="object-cover"
          src={combo.image}
          fill
          referrerPolicy="no-referrer"
          unoptimized
        />
      </div>
      <span className="inline-flex self-start items-center gap-1.5 bg-primary text-background-dark text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
        Mais Procurado
      </span>
      <h4 className="text-xl md:text-2xl font-black mb-4 text-slate-900 dark:text-white font-display">{combo.title}</h4>
      <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">{combo.tagline}</p>
      <div className="border-t border-slate-200 dark:border-white/10 mt-6 pt-6">
        <p className="font-bold text-slate-900 dark:text-white mb-3">O que está incluso</p>
        <ul className="space-y-2">
          {combo.includes.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-400 text-sm md:text-base">
              <span className="text-primary shrink-0">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-slate-200 dark:border-white/10 mt-6 pt-6 space-y-4">
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-slate-400 shrink-0" />
          <div>
            <p className="font-bold text-slate-900 dark:text-white">Duração</p>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">{combo.duration}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Wallet className="w-5 h-5 text-slate-400 shrink-0" />
          <div>
            <p className="font-bold text-slate-900 dark:text-white">Investimento</p>
            <p className="text-primary font-black text-lg">{combo.price}</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs">Valor somado dos serviços avulsos</p>
            {combo.incentive && (
              <p className="text-accent font-bold text-sm">{combo.incentive}</p>
            )}
          </div>
        </div>
      </div>
      <div className="mt-auto pt-6 flex flex-col gap-3 sm:flex-row">
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:flex-1 flex items-center justify-center gap-2 lg:gap-1.5 bg-primary text-background-dark px-4 py-3 lg:px-2 lg:py-2.5 rounded-full font-black text-sm lg:text-xs shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all whitespace-nowrap">
          <MessageCircle className="w-4 h-4 shrink-0" />
          Condições Especiais
        </a>
        <a href="#agendamento" className="w-full sm:flex-1 flex items-center justify-center gap-2 lg:gap-1.5 border-2 border-primary/50 text-slate-900 dark:text-white px-4 py-3 lg:px-2 lg:py-2.5 rounded-full font-black text-sm lg:text-xs hover:bg-primary/10 transition-all whitespace-nowrap">
          <Calendar className="w-4 h-4 shrink-0" />
          Agende agora
        </a>
      </div>
    </motion.div>
  );
}

export default function CombosSection() {
  return (
    <section className="py-20 md:py-24 px-4 bg-background-light dark:bg-background-dark overflow-hidden" id="combos">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">Os Mais Procurados</h2>
          <h3 className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white font-display">Combos Meraki</h3>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 mt-8 max-w-2xl mx-auto leading-relaxed">
            Os combos que as clientes mais procuram: combinações pensadas para você viver a experiência inteira — mãos, pés e aquele tempo só seu — com condições especiais para quem fecha o combo.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {COMBOS.map((combo) => (
            <ComboCard key={combo.title} combo={combo} />
          ))}
        </motion.div>

        <div className="text-center mt-14">
          <a href="/servicos" className="inline-flex items-center justify-center gap-2 border-2 border-primary/50 text-slate-900 dark:text-white px-8 py-3 md:px-10 md:py-4 rounded-full font-black text-base md:text-lg hover:bg-primary/10 transition-all">
            Ver Todos os Serviços
          </a>
        </div>
      </div>
    </section>
  );
}

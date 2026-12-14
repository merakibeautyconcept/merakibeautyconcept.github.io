'use client';

import Image from 'next/image';
import { Gift, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

const WHATSAPP_URL = `https://wa.me/5584987658021?text=${encodeURIComponent('Olá! Quero um Vale Presente Meraki 🤎✨')}`;

const ANCORAS = [
  {
    valor: 'R$ 80,00',
    descricao: 'Cobre a Blindagem em Gel completa',
  },
  {
    valor: 'R$ 160,00',
    descricao: 'Cobre o Quartzo Rosa Moment, nossa experiência sensorial',
  },
  {
    valor: 'Valor Livre',
    descricao: 'Você escolhe o valor da recarga, do seu jeito',
  },
];

export default function ValePresenteSection() {
  return (
    <section className="py-20 md:py-24 px-4 bg-nude dark:bg-background-dark overflow-hidden" id="vale-presente">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute -top-3 left-0 sm:-top-6 sm:-left-6 w-24 h-24 border-t-4 border-l-4 border-primary rounded-tl-3xl z-0"></div>
          <div className="relative z-10 w-full aspect-[800/1229] max-w-md mx-auto md:max-w-none rounded-[2.5rem] overflow-hidden shadow-2xl -skew-y-1">
            <Image
              alt="Vale Presente Meraki Beauty Concept"
              className="object-cover"
              src="/assets/vale-presente-dona-v2.svg"
              fill
              referrerPolicy="no-referrer"
              unoptimized
            />
          </div>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="absolute -bottom-8 right-2 sm:-bottom-10 sm:-right-6 bg-primary p-5 sm:p-6 md:p-8 rounded-3xl z-20 shadow-2xl flex items-center gap-4"
          >
            <Gift className="text-background-dark w-10 h-10 shrink-0" />
            <div>
              <p className="text-background-dark font-black text-2xl md:text-3xl leading-none">6 Meses</p>
              <p className="text-background-dark/80 font-bold text-xs md:text-sm uppercase tracking-tighter mt-1">De Validade</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <h2 className="text-accent dark:text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-4">Para Presentear</h2>
          <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-slate-900 dark:text-white font-display">Vale Presente Meraki</h3>
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
            Um cartão presente recarregável para você presentear alguém especial com um momento de cuidado e experiência: unhas, spa e aquele tempo só dela.
          </p>
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
            Você escolhe o valor da recarga e ela agenda quando quiser: o cartão vale por <strong className="font-black">6 meses</strong> e pode ser usado em qualquer serviço da Meraki.
          </p>
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 mb-10 leading-relaxed">
            Adquira seu cartão presente recarregável: cartão + embalagem de presente por <strong className="font-black">R$ 15,00</strong>. O valor do cartão sai <strong className="font-black">inteiramente grátis em recargas a partir de R$ 200,00</strong> 🤎✨
          </p>

          <div className="space-y-4 mb-12">
            {ANCORAS.map((ancora) => (
              <div
                key={ancora.valor}
                className="flex items-center gap-5 bg-white/70 dark:bg-white/5 backdrop-blur-md border border-primary/30 rounded-2xl px-6 py-4 shadow-lg"
              >
                <p className="text-accent dark:text-primary font-black text-xl md:text-2xl whitespace-nowrap">{ancora.valor}</p>
                <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base leading-snug">{ancora.descricao}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-background-dark px-8 py-3 md:px-10 md:py-4 rounded-full font-black text-base md:text-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              Pedir pelo WhatsApp
            </motion.a>
            <a
              href="/servicos"
              className="inline-flex items-center justify-center gap-2 border-2 border-primary/50 text-slate-900 dark:text-white px-8 py-3 md:px-10 md:py-4 rounded-full font-black text-base md:text-lg hover:bg-primary/10 transition-all whitespace-nowrap"
            >
              Ver os Serviços
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

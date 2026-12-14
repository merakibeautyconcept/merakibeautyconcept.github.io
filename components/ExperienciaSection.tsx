'use client';

import Image from 'next/image';
import { Coffee, Snowflake, Tv } from 'lucide-react';
import { motion } from 'motion/react';

const EXPERIENCIAS = [
  {
    icon: Tv,
    image: '/assets/experiencia-atendimento.jpg',
    title: 'Netflix e Spotify Para Você',
    tagline: 'Sua série favorita ou a playlist que você ama, enquanto cuidamos das suas unhas.',
  },
  {
    icon: Coffee,
    image: '/assets/experiencia-drink.jpg',
    title: 'Menu de Bebidas e Cápsulas',
    tagline: 'Um drink de boas-vindas e cápsulas para acompanhar o seu momento.',
  },
  {
    icon: Snowflake,
    image: '/assets/banner.jpg',
    title: 'Ambiente Climatizado e Aroma Exclusivo',
    tagline: 'Conforto do início ao fim, em um espaço climatizado com uma fragrância exclusiva que abraça você assim que entra.',
  },
];

export default function ExperienciaSection({ hideHeading = false }: { hideHeading?: boolean }) {
  return (
    <section className="py-20 md:py-24 px-4 bg-background-dark overflow-hidden" id="experiencia">
      <div className="max-w-7xl mx-auto">
        {!hideHeading && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">Muito Além das Unhas</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-4 text-white font-display">Experiência do Cliente</h3>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
            <p className="text-base md:text-lg text-slate-300 mt-8 max-w-2xl mx-auto leading-relaxed">
              Na Meraki, o cuidado começa antes da primeira pincelada: um ambiente sensorial, acolhedor e feito para o seu momento ser só seu.
            </p>
          </motion.div>
        )}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {EXPERIENCIAS.map((item, index) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className={`bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl p-6 rounded-3xl group hover:border-primary transition-all duration-500 flex flex-col${index === EXPERIENCIAS.length - 1 ? ' sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                <Image
                  alt={item.title}
                  className="object-cover"
                  src={item.image}
                  fill
                  referrerPolicy="no-referrer"
                  unoptimized
                />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <item.icon className="text-primary w-5 h-5" />
                </div>
                <h4 className="text-lg md:text-xl font-black text-white font-display">{item.title}</h4>
              </div>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">{item.tagline}</p>
            </motion.div>
          ))}

        </motion.div>
      </div>
    </section>
  );
}

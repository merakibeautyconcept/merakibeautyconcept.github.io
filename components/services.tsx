'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Calendar, Clock, MessageCircle, Wallet } from 'lucide-react';
import { motion } from 'motion/react';

export type ServiceCategory = 'essenciais' | 'gel' | 'spa' | 'maquiagem';

export type ServiceMediaItem = { image?: string; video?: string };

export type Service = {
  title: string;
  tagline: string;
  includes: string[];
  duration: string;
  price: string;
  category: ServiceCategory;
  badge?: string;
  image?: string;
  video?: string;
  media?: ServiceMediaItem[];
};

export const CATEGORIES: { id: ServiceCategory; title: string; description: string }[] = [
  {
    id: 'essenciais',
    title: 'Serviços Essenciais',
    description: 'O cuidado clássico, com cutilagem com brocas: sem alicate, sem cortes e sem dor.',
  },
  {
    id: 'gel',
    title: 'Serviços em Gel',
    description: 'Produtos Bluwe de alto padrão, com naturalidade, resistência e durabilidade de até 30 dias.',
  },
  {
    id: 'spa',
    title: 'Experiências de Spa',
    description: 'Rituais de relaxamento e cuidado para os pés, com aromaterapia e sensorial. Um momento só seu.',
  },
  {
    id: 'maquiagem',
    title: 'Maquiagem',
    description: 'Beleza com intenção para o seu momento especial, com preparação de pele e acabamento que dura a festa inteira.',
  },
];

export const SERVICES: Service[] = [
  // Serviços Essenciais
  { category: 'essenciais', image: '/assets/manicure-essencial.jpg', title: 'Manicure Essencial', tagline: 'Uma experiência de cuidado e beleza para suas mãos.', includes: ['Cutilagem com brocas', 'Esmaltação tradicional', 'Hidratação das cutículas'], duration: '30 minutos a 1 hora', price: 'R$ 40,00' },
  { category: 'essenciais', image: '/assets/pedicure-essencial-nova.jpg', title: 'Pedicure Essencial', tagline: 'Uma experiência de cuidado e beleza para seus pés.', includes: ['Cutilagem com brocas', 'Esmaltação tradicional', 'Hidratação das cutículas'], duration: '30 minutos a 1 hora', price: 'R$ 60,00' },
  { category: 'essenciais', media: [{ image: '/assets/esmaltacao-tradicional-1.jpg' }, { image: '/assets/esmaltacao-tradicional-2.jpg' }], title: 'Esmaltação Tradicional', tagline: 'Troca rápida do esmalte para renovar a cor.', includes: ['Troca do esmalte tradicional (mãos ou pés)'], duration: '15 a 30 minutos', price: 'R$ 20,00' },
  { category: 'essenciais', video: '/assets/cutilagem-com-brocas-final.mp4', title: 'Cutilagem com Brocas', tagline: 'Cutícula limpa, sem alicate e sem cortes.', includes: ['Cutilagem com brocas', 'Processo indolor', 'Sem alicate e sem cortes', 'Menor risco de contaminação'], duration: '15 a 30 minutos', price: 'R$ 30,00' },
  // Serviços em Gel
  { category: 'gel', badge: 'Mais procurado', image: '/assets/blindagem-em-gel.jpg', title: 'Blindagem em Gel', tagline: 'Proteção e força para a unha natural, sem alongar.', includes: ['Cutilagem com brocas', 'Gel base estrutural Bluwe', 'Esmaltação em gel', 'Hidratação das cutículas', 'Velaterapia'], duration: '60 a 90 minutos', price: 'R$ 80,00' },
  { category: 'gel', video: '/assets/banho-em-gel.mp4', title: 'Banho em Gel', tagline: 'Mais brilho, proteção e durabilidade para unhas já compridas.', includes: ['Cutilagem com brocas', 'Gel construtor', 'Esmaltação em gel', 'Hidratação das cutículas', 'Velaterapia'], duration: '1 a 2 horas', price: 'R$ 100,00' },
  { category: 'gel', media: [{ image: '/assets/alongamento-em-gel-1.jpg' }, { image: '/assets/alongamento-em-gel-2.jpg' }, { image: '/assets/alongamento-em-gel-3.jpg' }], title: 'Alongamento Natural', tagline: 'Unhas maiores, com acabamento natural e elegante, indolor e sem lixamento excessivo.', includes: ['Cutilagem com brocas', 'Alongamento em gel', 'Esmaltação em gel', 'Hidratação das cutículas', 'Velaterapia'], duration: '3 a 4 horas', price: 'R$ 180,00' },
  { category: 'gel', media: [{ image: '/assets/manutencao-do-gel-1.jpg' }, { image: '/assets/manutencao-do-gel-2.jpg' }], title: 'Manutenção do Gel', tagline: 'Remoção do gel sem lixamento excessivo.', includes: ['Reconstrução do gel', 'Esmaltação em gel', 'Hidratação das cutículas', 'Velaterapia'], duration: '2 a 3 horas (a cada 30 dias)', price: 'R$ 130,00' },
  { category: 'gel', video: '/assets/remocao-do-gel.mp4', title: 'Remoção do Gel', tagline: 'Volte à unha natural com segurança.', includes: ['Remoção do gel'], duration: '15 a 30 minutos', price: 'R$ 30,00' },
  // Experiências de Spa
  { category: 'spa', badge: 'Para presentear', media: [{ image: '/assets/quartzo-rosa-moment-1.jpg' }, { image: '/assets/quartzo-rosa-moment-2.jpg' }, { video: '/assets/quartzo-rosa-moment-video.mp4' }], title: 'Quartzo Rosa Moment', tagline: 'Uma experiência sensorial e aromática só sua.', includes: ['Espuma higienizadora da linha Premium', 'Sensorial com bolinhas', 'Jelly Spa ou escalda pés (você escolhe)', 'Hidratação profunda antiestresse', 'Reflexologia com massageadores', 'Aromaterapia', 'Cutilagem com brocas', 'Esmaltação tradicional', 'Finalização com linha Avatim Figo'], duration: '1 a 2 horas', price: 'R$ 160,00' },
  { category: 'spa', media: [{ image: '/assets/podal-premium-resultado.svg' }, { image: '/assets/podal-premium-durante.svg' }, { image: '/assets/podal-premium-processo.svg' }], title: 'Podal Premium', tagline: 'O cuidado completo para pés renovados e macios.', includes: ['Cutilagem com brocas', 'Esmaltação tradicional', 'Esfoliação', 'Hidratação', 'Óleo nutritivo nas cutículas'], duration: '60 a 90 minutos', price: 'R$ 80,00' },
  { category: 'spa', media: [{ video: '/assets/podal-premium-video.mp4' }, { image: '/assets/podal-premium-antes.jpg' }, { image: '/assets/podal-premium-depois.jpg' }], title: 'Plástica dos Pés', tagline: 'Pés renovados, livres de calos e ressecamento.', includes: ['Lixamento técnico', 'Lixamento químico', 'Remoção de calos e calosidades'], duration: '60 a 90 minutos', price: 'R$ 60,00' },
  { category: 'spa', image: '/assets/escalda-pes.jpg', title: 'Escalda Pés', tagline: 'Um momento de calma, relaxamento e equilíbrio.', includes: ['Blend de sais, ervas e óleos essenciais', 'Imersão em água morna'], duration: '15 a 30 minutos', price: 'R$ 40,00' },
  { category: 'spa', media: [{ image: '/assets/jelly-spa-1.jpg' }, { image: '/assets/jelly-spa-3.jpg' }], title: 'Jelly Spa', tagline: 'Relaxamento e cuidado para os seus pés.', includes: ['Gel terapêutico', 'Óleos essenciais'], duration: '15 a 30 minutos', price: 'R$ 40,00' },
  { category: 'spa', media: [{ video: '/assets/reflexologia-vela-video.mp4' }, { video: '/assets/reflexologia-video.mp4' }, { video: '/assets/reflexologia-massagem-maos.mp4' }], title: 'Reflexologia', tagline: 'Terapia para alívio de dores e bem-estar.', includes: ['Massageadores', 'Massagem com as mãos', 'Velaterapia com vela de maracujá'], duration: '15 a 30 minutos', price: 'R$ 60,00' },
  { category: 'spa', video: '/assets/esfoliacao-hidratacao-video.mp4', title: 'Esfoliação + Hidratação', tagline: 'Pele renovada e nutrida, nos pés e nas mãos.', includes: ['Esfoliação (remove a pele morta)', 'Hidratação profunda'], duration: '15 a 30 minutos', price: 'R$ 30,00' },
  // Maquiagem
  { category: 'maquiagem', badge: 'Novo serviço', title: 'Maquiagem Social', tagline: 'Para eventos, ensaios e ocasiões especiais, com acabamento que dura a festa inteira.', includes: ['Preparação de pele', 'Maquiagem completa', 'Cílios postiços inclusos'], duration: '60 a 90 minutos', price: 'R$ 160,00' },
];

export const HIGHLIGHT_TITLES = ['Blindagem em Gel', 'Quartzo Rosa Moment'];

function ServiceMedia({ media, title }: { media: ServiceMediaItem[]; title: string }) {
  const [idx, setIdx] = useState(0);
  const item = media[idx];
  const prev = () => setIdx((idx - 1 + media.length) % media.length);
  const next = () => setIdx((idx + 1) % media.length);
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-8">
      {item.video ? (
        <video
          key={item.video}
          className="absolute inset-0 w-full h-full object-cover"
          src={item.video}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <Image
          alt={title}
          className="object-cover"
          src={item.image as string}
          fill
          referrerPolicy="no-referrer"
          unoptimized
        />
      )}
      {media.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Mídia anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white text-lg leading-none flex items-center justify-center"
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label="Próxima mídia"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white text-lg leading-none flex items-center justify-center"
          >
            ›
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {media.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Ver mídia ${i + 1}`}
                className={`w-2 h-2 rounded-full ${i === idx ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function ServiceCard({ service, bookingHref = '#agendamento' }: { service: Service; bookingHref?: string }) {
  const whatsappUrl = `https://wa.me/5584987658021?text=${encodeURIComponent(`Olá! Quero agendar ${service.title} 🤎✨`)}`;
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className="bg-white dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-xl p-10 lg:p-6 rounded-3xl group hover:border-primary transition-all duration-500 flex flex-col"
    >
      {service.media ? (
        <ServiceMedia media={service.media} title={service.title} />
      ) : service.video ? (
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-8">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={service.video}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      ) : service.image ? (
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-8">
          <Image
            alt={service.title}
            className="object-cover"
            src={service.image}
            fill
            referrerPolicy="no-referrer"
            unoptimized
          />
        </div>
      ) : (
        <div className="hidden lg:flex relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-8 bg-nude/60 items-center justify-center">
          <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">Foto em breve</span>
        </div>
      )}
      {service.badge && (
        <span className="inline-flex self-start items-center gap-1.5 bg-primary text-background-dark text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
          {service.badge}
        </span>
      )}
      <h4 className="text-xl md:text-2xl font-black mb-4 text-slate-900 dark:text-white font-display">{service.title}</h4>
      <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
        {service.tagline}
      </p>
      <div className="border-t border-slate-200 dark:border-white/10 mt-6 pt-6">
        <p className="font-bold text-slate-900 dark:text-white mb-3">O que está incluso</p>
        <ul className="space-y-2">
          {service.includes.map((item, i) => (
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
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">{service.duration}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Wallet className="w-5 h-5 text-slate-400 shrink-0" />
          <div>
            <p className="font-bold text-slate-900 dark:text-white">Investimento</p>
            <p className="text-primary font-black text-lg">{service.price}</p>
          </div>
        </div>
      </div>
      <div className="mt-auto pt-6 flex gap-3">
        <a href={bookingHref} className="flex-1 min-w-0 flex items-center justify-center gap-2 lg:gap-1.5 bg-primary text-background-dark px-4 py-3 lg:px-2 lg:py-2.5 rounded-full font-black text-sm lg:text-xs shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all whitespace-nowrap">
          <Calendar className="w-4 h-4 shrink-0" />
          Agende agora
        </a>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-0 flex items-center justify-center gap-2 lg:gap-1.5 border-2 border-primary/50 text-slate-900 dark:text-white px-4 py-3 lg:px-2 lg:py-2.5 rounded-full font-black text-sm lg:text-xs hover:bg-primary/10 transition-all whitespace-nowrap">
          <MessageCircle className="w-4 h-4 shrink-0" />
          WhatsApp
        </a>
      </div>
    </motion.div>
  );
}

'use client';

import { useRef, useState } from 'react';
import { CalendarCheck, Loader2, MessageCircle, Play } from 'lucide-react';
import { motion } from 'motion/react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import ExperienciaSection from '@/components/ExperienciaSection';

const WHATSAPP_URL =
  'https://wa.me/5584987658021?text=' +
  encodeURIComponent('Olá! Quero conhecer a experiência Meraki e agendar meu momento 🤎✨');

function VideoConhecaNossoEspaco() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handlePlay() {
    const video = videoRef.current;
    if (!video || loading) return;
    setLoading(true);
    try {
      const parts = await Promise.all(
        Array.from({ length: 8 }, (_, i) =>
          fetch(`/assets/conheca-nosso-espaco-parte-${i + 1}.b64.txt`).then((r) => r.text())
        )
      );
      const b64 = parts.join('').replace(/\s/g, '');
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
      video.src = url;
      setStarted(true);
      await video.play();
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-primary/30 bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster="/assets/conheca-nosso-espaco-poster.svg"
        controls={started}
        playsInline
        preload="none"
        aria-label="Vídeo Conheça Nosso Espaço, tour pelo estúdio Meraki Beauty Concept"
      />
      {!started && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Assistir ao vídeo Conheça Nosso Espaço"
          className="absolute inset-0 flex flex-col items-center justify-center bg-black/25 hover:bg-black/35 transition-colors"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/90 text-background-dark flex items-center justify-center shadow-lg shadow-primary/30">
            {loading ? (
              <Loader2 className="w-7 h-7 md:w-9 md:h-9 animate-spin" />
            ) : (
              <Play className="w-7 h-7 md:w-9 md:h-9 ml-1" fill="currentColor" />
            )}
          </span>
          <span className="text-white font-bold text-sm md:text-base mt-4 drop-shadow">
            {loading ? 'Carregando...' : 'Assistir ao tour'}
          </span>
        </button>
      )}
    </div>
  );
}

export default function ExperienciaPage() {
  return (
    <div className="min-h-screen selection:bg-primary/30">
      <SiteHeader />

      {/* Page heading */}
      <section className="pt-36 md:pt-44 pb-10 px-4 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">Muito Além das Unhas</h1>
            <p className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white font-display">Experiência do Cliente</p>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Na Meraki, o cuidado começa antes da primeira pincelada: um ambiente sensorial, acolhedor e feito para o seu momento ser só seu.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vídeo: Conheça Nosso Espaço */}
      <section className="pb-4 px-4 bg-background-light dark:bg-background-dark">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-black mb-3 text-slate-900 dark:text-white font-display">Conheça Nosso Espaço</h2>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-8">
              Faça um tour pelo estúdio e sinta de perto o clima do seu momento Meraki.
            </p>
            <VideoConhecaNossoEspaco />
          </motion.div>
        </div>
      </section>

      <ExperienciaSection hideHeading />

      {/* CTA */}
      <section className="py-16 md:py-20 px-4 bg-background-light dark:bg-background-dark">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4 text-slate-900 dark:text-white font-display">Viva Essa Experiência</h2>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg mb-8 leading-relaxed">
            Escolha o seu momento e agende online ou pelo WhatsApp. A gente cuida do resto.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href="/#agendamento"
              className="inline-flex items-center justify-center gap-2 bg-primary text-background-dark px-8 py-3 md:px-10 md:py-4 rounded-full font-black text-base md:text-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
            >
              <CalendarCheck className="w-5 h-5" />
              Agendar Agora
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-primary/50 text-slate-900 dark:text-white px-8 py-3 md:px-10 md:py-4 rounded-full font-black text-base md:text-lg hover:bg-primary/10 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}

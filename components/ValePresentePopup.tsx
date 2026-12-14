'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Gift, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const WHATSAPP_URL = `https://wa.me/5584987658021?text=${encodeURIComponent('Olá! Quero um Vale Presente Meraki 🤎✨')}`;
const SESSION_KEY = 'meraki-vale-presente-popup-visto';

export default function ValePresentePopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      seen = false;
    }
    if (seen) return;
    const timer = window.setTimeout(() => setVisible(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Sem sessionStorage, o pop-up simplesmente fecha nesta visita.
    }
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Vale Presente Meraki"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', damping: 24, stiffness: 260 }}
            className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto bg-background-light dark:bg-background-dark rounded-[2rem] shadow-2xl border border-primary/30"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={close}
              aria-label="Fechar"
              className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-background-dark/80 text-white flex items-center justify-center shadow-lg hover:bg-background-dark transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <Image
                alt="Vale Presente Meraki Beauty Concept"
                className="object-cover"
                style={{ objectPosition: '50% 35%' }}
                src="/assets/vale-presente-dona-v2.svg"
                fill
                referrerPolicy="no-referrer"
                unoptimized
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-primary text-background-dark text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                <Gift className="w-4 h-4" />
                Cartão Presente de Natal
              </span>
            </div>

            <div className="p-6 md:p-8 text-center">
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white font-display mb-3">
                O Presente Certo Existe.
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed mb-6">
                Presenteie alguém especial neste Natal com uma experiência única: um presente memorável, de cuidado e pausa de verdade.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-white/70 dark:bg-white/5 border border-primary/30 rounded-2xl px-4 py-3">
                  <p className="text-accent dark:text-primary font-black text-lg leading-none">R$ 80,00</p>
                  <p className="text-slate-600 dark:text-slate-300 text-xs mt-1.5 leading-snug">Cobre a Blindagem em Gel</p>
                </div>
                <div className="bg-white/70 dark:bg-white/5 border border-primary/30 rounded-2xl px-4 py-3">
                  <p className="text-accent dark:text-primary font-black text-lg leading-none">R$ 160,00</p>
                  <p className="text-slate-600 dark:text-slate-300 text-xs mt-1.5 leading-snug">Cobre o Quartzo Rosa Moment</p>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                Adquira seu cartão presente recarregável por <strong className="font-black">R$ 15,00</strong> e recarregue quanto quiser. O valor do cartão sai <strong className="font-black">inteiramente grátis em recargas a partir de R$ 200,00</strong> 🤎✨
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">
                Cartão recarregável · Validade de 6 meses
              </p>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 bg-primary text-background-dark px-6 py-3.5 rounded-full font-black text-base shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                Quero Presentear
              </motion.a>
              <button
                onClick={close}
                className="mt-4 text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-accent dark:hover:text-primary transition-colors underline underline-offset-4"
              >
                Agora não
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

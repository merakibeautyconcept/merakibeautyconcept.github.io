'use client';

import { motion } from 'motion/react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export type LegalSection = { title: string; paragraphs: string[] };

export default function LegalPage({
  eyebrow,
  title,
  subtitle,
  updatedAt,
  sections,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen selection:bg-primary/30">
      <SiteHeader />

      <section className="pt-36 md:pt-44 pb-20 md:pb-28 px-4 bg-background-light dark:bg-background-dark">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-14"
          >
            <h1 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">{eyebrow}</h1>
            <p className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white">{title}</p>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg">{subtitle}</p>
            <p className="text-slate-500 dark:text-slate-500 text-sm mt-3">Última atualização: {updatedAt}</p>
          </motion.div>

          <div className="space-y-12">
            {sections.map((section) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-black mb-4 text-slate-900 dark:text-white font-display">{section.title}</h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}

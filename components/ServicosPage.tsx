'use client';

import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { CATEGORIES, SERVICES, ServiceCard } from '@/components/services';

export default function ServicosPage() {
  return (
    <div className="min-h-screen selection:bg-primary/30">
      <SiteHeader />

      {/* Page heading */}
      <section className="pt-36 md:pt-44 pb-4 px-4 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">O que fazemos</h1>
            <p className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white">Nossos Serviços</p>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
              Unhas em gel, manicure, pedicure e spa sensorial no Boa Vista, Mossoró-RN. Escolha o seu momento e agende online ou pelo WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {CATEGORIES.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="border-2 border-primary text-slate-900 dark:text-white px-5 py-2.5 rounded-full font-bold text-sm md:text-base hover:bg-primary hover:text-background-dark transition-all"
                >
                  {category.title}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      {CATEGORIES.map((category) => (
        <section key={category.id} className="py-14 md:py-20 px-4 bg-background-light dark:bg-background-dark overflow-hidden scroll-mt-24" id={category.id}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-black mb-4 text-slate-900 dark:text-white font-display">{category.title}</h2>
              <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-6"></div>
              <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-2xl mx-auto">{category.description}</p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
              }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {SERVICES.filter((s) => s.category === category.id).map((service) => (
                <ServiceCard key={service.title} service={service} bookingHref="/#agendamento" />
              ))}
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 bg-background-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4 text-white font-display">Reserve Sua Experiência</h2>
          <p className="text-white/70 text-base md:text-lg mb-10">
            Atendimento com hora marcada, domingo a sábado, das 07h às 21h. Rua Amâncio Leite, 59A, Boa Vista, Mossoró-RN.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a className="bg-primary text-background-dark px-8 py-3 md:px-10 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20" href="/#agendamento">
              Ver Disponibilidade
            </a>
            <a
              className="border border-white/30 backdrop-blur-sm text-white px-8 py-3 md:px-10 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2"
              href="https://wa.me/5584987658021?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio%20na%20Meraki%20Beauty%20Concept%20%F0%9F%A4%8E%E2%9C%A8"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5" />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}

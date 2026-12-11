'use client';

import Image from 'next/image';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CATEGORIES, SERVICES, ServiceCard } from '@/components/services';

const NAV = [
  { label: 'Início', href: '/' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Agendamento', href: '/#agendamento' },
  { label: 'Localização', href: '/#localizacao' },
];

export default function ServicosPage() {
  return (
    <div className="min-h-screen selection:bg-primary/30">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background-dark/95 backdrop-blur-md border-b border-primary/30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="/" className="flex items-center shrink-0">
              <Image src="/assets/logo-white.png" alt="Meraki Beauty Concept" width={866} height={266} className="h-10 md:h-12 w-auto" priority />
            </a>
            <nav className="hidden md:flex space-x-8">
              {NAV.map((item) => (
                <a key={item.label} className="text-sm font-bold text-white/80 hover:text-primary transition-colors relative group" href={item.href}>
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-background-dark px-5 py-2 md:px-6 md:py-2.5 rounded-full font-black text-xs md:text-sm shadow-lg shadow-primary/20 text-center whitespace-nowrap"
                href="/#agendamento"
              >
                Agendar Agora
              </motion.a>
            </div>
          </div>
        </div>
      </header>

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
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      {CATEGORIES.map((category) => (
        <section key={category.id} className="py-14 md:py-20 px-4 bg-background-light dark:bg-background-dark overflow-hidden" id={category.id}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12 md:mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-black mb-4 text-slate-900 dark:text-white">{category.title}</h2>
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
          <h2 className="text-3xl md:text-4xl font-black mb-4 text-white">Reserve sua experiência</h2>
          <p className="text-white/70 text-base md:text-lg mb-10">
            Atendimento com hora marcada, domingo a sábado, das 07h às 21h. Rua Amâncio Leite, 59A, Boa Vista, Mossoró-RN.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a className="bg-primary text-background-dark px-8 py-3 md:px-10 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20" href="/#agendamento">
              Ver Disponibilidade
            </a>
            <a
              className="border border-white/30 backdrop-blur-sm text-white px-8 py-3 md:px-10 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2"
              href="https://wa.me/5584987658021?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio%20na%20Meraki%20Beauty%20Concept%20%F0%9F%92%97"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5" />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 md:py-24 bg-background-dark border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <Image src="/assets/logo-white.png" alt="Meraki Beauty Concept" width={866} height={266} className="h-12 md:h-14 w-auto" />
            <div className="flex gap-6 text-white/60">
              <a href="https://www.instagram.com/meraki.beautyconcept" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://www.facebook.com/merakibeautyconcept" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="https://wa.me/5584987658021" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="text-center pt-12 border-t border-white/5 text-white/40 text-sm">
            <p>© 2026 Meraki Beauty Concept. Todos os direitos reservados. Mossoró, RN.</p>
            <p className="mt-4 text-primary font-black tracking-widest uppercase text-xs">Beleza com Intenção. Entrega com alma.</p>
          </div>
        </div>
      </footer>
      <WhatsAppButton />
    </div>
  );
}

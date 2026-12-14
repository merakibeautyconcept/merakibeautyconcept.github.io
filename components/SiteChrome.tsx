'use client';

import Image from 'next/image';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

const NAV = [
  { label: 'Início', href: '/' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Experiência', href: '/experiencia' },
  { label: 'Vale Presente', href: '/#vale-presente' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Agendamento', href: '/#agendamento' },
  { label: 'Localização', href: '/#localizacao' },
];

export function SiteHeader() {
  return (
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
  );
}

export function SiteFooter() {
  return (
    <footer className="py-16 md:py-24 bg-background-dark border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <Image src="/assets/logo-white.png" alt="Meraki Beauty Concept" width={866} height={266} className="h-12 md:h-14 w-auto" />
          <div className="flex flex-wrap justify-center gap-10 text-sm font-bold text-white/60">
            <a className="hover:text-primary transition-colors" href="/servicos">Serviços</a>
            <a className="hover:text-primary transition-colors" href="/experiencia">Experiência</a>
            <a className="hover:text-primary transition-colors" href="/termos">Termos de Uso</a>
            <a className="hover:text-primary transition-colors" href="/privacidade">Privacidade</a>
          </div>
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
          <p className="mt-4 text-primary font-black tracking-widest uppercase text-xs">Beleza com Intenção. Entrega com Alma.</p>
        </div>
      </div>
    </footer>
  );
}

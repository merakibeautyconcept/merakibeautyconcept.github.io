'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { 
  Scissors, 
  Palette, 
  Flower2, 
  BadgeCheck, 
  Play, 
  Quote, 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Map as MapIcon, 
  Instagram, 
  Facebook,
  Camera, 
  MessageCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CalEmbed from '@/components/CalEmbed';
import GoogleMap from '@/components/GoogleMap';
import WhatsAppButton from '@/components/WhatsAppButton';
import { HIGHLIGHT_TITLES, SERVICES, ServiceCard } from '@/components/services';
import FaqSection from '@/components/FaqSection';
import TriagemSection from '@/components/TriagemSection';
import CombosSection from '@/components/CombosSection';
import ValePresenteSection from '@/components/ValePresenteSection';
import ValePresentePopup from '@/components/ValePresentePopup';

const HERO_IMAGES = [
  "/assets/banner.jpg",
  "/assets/blindagem-em-gel.jpg"
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen selection:bg-primary/30">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background-dark/95 backdrop-blur-md border-b border-primary/30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="#" className="flex items-center shrink-0">
              <Image src="/assets/logo-white.png" alt="Meraki Beauty Concept" width={866} height={266} className="h-10 md:h-12 w-auto" priority />
            </a>
            <nav className="hidden md:flex space-x-8">
              <a className="text-sm font-bold text-white/80 hover:text-primary transition-colors relative group" href="#">
                Início
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a className="text-sm font-bold text-white/80 hover:text-primary transition-colors relative group" href="/servicos">
                Serviços
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a className="text-sm font-bold text-white/80 hover:text-primary transition-colors relative group" href="/experiencia">
                Experiência
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a className="text-sm font-bold text-white/80 hover:text-primary transition-colors relative group" href="#vale-presente">
                Vale Presente
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a className="text-sm font-bold text-white/80 hover:text-primary transition-colors relative group" href="#sobre">
                Sobre
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a className="text-sm font-bold text-white/80 hover:text-primary transition-colors relative group" href="#agendamento">
                Agendamento
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
              <a className="text-sm font-bold text-white/80 hover:text-primary transition-colors relative group" href="#localizacao">
                Localização
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-background-dark px-5 py-2 md:px-6 md:py-2.5 rounded-full font-black text-xs md:text-sm shadow-lg shadow-primary/20 text-center whitespace-nowrap" 
                href="#agendamento"
              >
                Agendar Agora
              </motion.a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0"
            >
              <Image 
                alt="Hero Background" 
                className="object-cover" 
                src={HERO_IMAGES[currentImageIndex]}
                fill
                priority
                referrerPolicy="no-referrer"
                unoptimized
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="relative z-20 text-center px-4 max-w-4xl mt-20 md:mt-0">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary font-bold tracking-[0.3em] uppercase mb-4 block text-xs md:text-sm"
          >
            Unhas em gel e spa sensorial • Boa Vista, Mossoró-RN
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg font-display"
          >
            Meraki Beauty Concept<br/><span className="block mt-4 text-primary font-bold tracking-[0.3em] uppercase text-sm md:text-base">Beleza com Intenção</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-base md:text-lg text-slate-200 mb-10 max-w-2xl mx-auto drop-shadow-md"
          >
            Transformamos o cuidado estético em uma experiência profunda, sensorial e significativa.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a className="bg-primary text-background-dark px-8 py-3 md:px-10 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20" href="#agendamento">Ver Disponibilidade</a>
            <a className="border border-white/30 backdrop-blur-sm text-white px-8 py-3 md:px-10 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-white/10 transition-all" href="/servicos">Nossos Serviços</a>
          </motion.div>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            href="https://maps.google.com/maps?cid=2701793817327594620"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm md:text-base text-slate-200 hover:text-white transition-colors drop-shadow-md"
          >
            <span className="flex text-primary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </span>
            <span><strong className="text-white font-bold">5,0</strong> no Google • 28 avaliações</span>
          </motion.a>
          
          {/* Carousel Indicators */}
          <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-2">
            {HERO_IMAGES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${index === currentImageIndex ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white'}`}
                aria-label={`Ir para imagem ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-24 px-4 bg-background-light dark:bg-background-dark overflow-hidden" id="servicos">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">O que fazemos</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white font-display">Serviços em Destaque</h3>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {SERVICES.filter((service) => HIGHLIGHT_TITLES.includes(service.title)).map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </motion.div>
          <div className="text-center mt-14">
            <a href="/servicos" className="inline-flex items-center justify-center gap-2 bg-primary text-background-dark px-8 py-3 md:px-10 md:py-4 rounded-full font-black text-base md:text-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
              Ver Todos os Serviços
            </a>
          </div>
        </div>
      </section>

      <ValePresenteSection />

      <CombosSection />

      {/* About Section */}
      <section className="py-20 md:py-24 bg-background-dark overflow-hidden" id="sobre">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -top-3 left-0 sm:-top-6 sm:-left-6 w-24 h-24 border-t-4 border-l-4 border-primary rounded-tl-3xl z-0"></div>
            <div className="relative z-10 w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl skew-y-1">
              <Image 
                alt="Equipe Meraki Beauty Concept" 
                className="object-cover" 
                src="/assets/sobre-meraki.jpeg"
                fill
                referrerPolicy="no-referrer"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
              </div>
            </div>
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-8 right-2 sm:-bottom-10 sm:-right-6 bg-primary p-6 sm:p-8 md:p-10 rounded-3xl z-20 shadow-2xl"
            >
              <p className="text-background-dark font-black text-4xl md:text-5xl">5,0</p>
              <p className="text-background-dark/80 font-bold text-xs md:text-sm uppercase tracking-tighter">Avaliação no Google</p>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-4">Sobre a Marca</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-white font-display">Beleza com Intenção</h3>
            <p className="text-base md:text-lg text-slate-300 mb-6 leading-relaxed">
              A MERAKI Beauty Concept nasce do desejo de transformar o cuidado estético em uma experiência mais profunda, sensorial e significativa. Fundada por Tatianne Freitas e Ashaley Matos, a marca carrega em sua essência o significado da palavra Meraki: fazer tudo com alma, amor e intenção.
            </p>
            <p className="text-base md:text-lg text-slate-300 mb-10 leading-relaxed">
              Nosso propósito é elevar a autoestima através de um cuidado sofisticado, natural e intencional. Acreditamos que o verdadeiro luxo está na forma como as pessoas se sentem acolhidas, valorizadas e em paz consigo mesmas.
            </p>
            <p className="text-base md:text-lg text-slate-300 mb-10 leading-relaxed">
              Fundadoras: <a className="text-primary font-bold hover:underline" href="https://www.instagram.com/tatiannefreitas_" target="_blank" rel="noopener noreferrer">Tatianne Freitas</a> e <a className="text-primary font-bold hover:underline" href="https://www.instagram.com/ashley.matos_" target="_blank" rel="noopener noreferrer">Ashaley Matos</a>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <BadgeCheck className="text-primary w-6 h-6" />
                </div>
                <span className="font-bold text-white">Entrega Premium</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <BadgeCheck className="text-primary w-6 h-6" />
                </div>
                <span className="font-bold text-white">Naturalidade</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 md:py-24 bg-background-light dark:bg-background-dark px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="relative aspect-video rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] group"
          >
            <video
              className="absolute inset-0 w-full h-full object-cover z-0"
              src="/assets/espaco meraki.mp4"
              poster="/assets/blindagem-em-gel.jpg"
              controls
              playsInline
            />
            <div className="absolute bottom-0 left-0 right-0 p-10 md:p-14 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none">
              <h4 className="text-white text-2xl md:text-4xl font-black mb-2 font-display">Conheça Nosso Espaço</h4>
              <p className="text-white/70 text-base md:text-lg">Uma experiência sensorial completa em Mossoró.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-24 bg-background-dark px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">Depoimentos</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-4 text-white font-display">O Que Dizem Nossas Clientes</h3>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
            <a
              href="https://maps.google.com/maps?cid=2701793817327594620"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm md:text-base text-slate-300 hover:text-white transition-colors"
            >
              <span className="flex text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </span>
              <span><strong className="text-white font-bold">5,0</strong> no Google • 28 avaliações</span>
              <span className="underline underline-offset-4">Ver Todas</span>
            </a>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { name: "Erica Daiana", role: "Cliente — Avaliação no Google", initial: "ED", text: "Maravilhoso atendimento, saí relaxada, um verdadeiro spa, amei 🥰" },
              { name: "Monyque Tavares", role: "Cliente — Avaliação no Google", initial: "MT", text: "O melhor salão de Mossoró. Atendimento vip, um verdadeiro momento para se conectar consigo mesmo e viver uma imersão de bons momentos. Técnicas exclusivas para cada demanda. A Meraki é um sentimento que todos merecem sentir!!", featured: true },
              { name: "Duda Salvador", role: "Cliente — Avaliação no Google", initial: "DS", text: "Serviço impecável e atendimento excelente, superou todas as minhas expectativas, recomendo de olhos fechados sempre!!! ❤️" }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className={`bg-white/5 backdrop-blur-md border ${testimonial.featured ? 'border-primary' : 'border-white/10'} shadow-2xl p-6 sm:p-10 rounded-[2rem] relative group lg:flex lg:flex-col lg:h-full min-w-0`}
              >
                <Quote className="text-primary/10 w-20 h-20 absolute top-6 right-6 rotate-180 group-hover:text-primary/20 transition-colors" />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-primary w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-10 leading-relaxed relative z-10 text-base md:text-lg">
                  &quot;{testimonial.text}&quot;
                </p>
                <div className="flex items-center gap-4 sm:gap-5 lg:mt-auto min-w-0">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-primary/20 flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform">
                    <span className="font-black text-primary text-lg sm:text-xl">{testimonial.initial}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-black text-white text-base sm:text-lg">{testimonial.name}</p>
                    <p className="text-[11px] sm:text-xs font-bold text-primary uppercase tracking-wide sm:tracking-widest leading-snug">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />

      <TriagemSection />

      {/* Booking Section */}
      <section className="py-20 md:py-24 px-4 bg-background-light dark:bg-background-dark overflow-hidden" id="agendamento">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-4">Disponibilidade</h2>
            <h3 className="text-4xl md:text-6xl font-black mb-12 text-slate-900 dark:text-white font-display">Reserve Sua Experiência</h3>
            <div className="bg-white dark:bg-white/5 p-4 md:p-8 rounded-[3rem] shadow-2xl border border-primary/20">
              <CalEmbed />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-20 md:py-24 bg-background-dark px-4 overflow-hidden" id="localizacao">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-4">Contato</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-12 text-white font-display">Onde Estamos</h3>
            <div className="space-y-10">
              {[
                { icon: MapPin, title: "Endereço", content: "Rua Amâncio Leite, 59A, Boa Vista, Mossoró - RN, 59606‑040", link: null },
                { icon: Phone, title: "Telefone", content: "+55 (84) 9 8765-8021", link: "tel:55084987658021" },
                { icon: MessageCircle, title: "E-mail", content: "merakibeautconcept@gmail.com", link: "mailto:merakibeautconcept@gmail.com" },
                { icon: Clock, title: "Horário", content: "Domingo a sábado: 07:00 - 21:00", link: null }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-all duration-500">
                    <item.icon className="text-primary group-hover:text-background-dark w-7 h-7 transition-colors" />
                  </div>
                  <div>
                    <p className="font-black text-xl text-white mb-1">{item.title}</p>
                    {item.link ? (
                      <a className="text-lg text-white/70 hover:text-primary transition-colors font-medium" href={item.link}>{item.content}</a>
                    ) : (
                      <p className="text-lg text-white/70 font-medium">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-14 flex gap-6">
              <motion.a 
                whileHover={{ y: -5 }}
                className="w-14 h-14 rounded-2xl border border-primary/30 flex items-center justify-center hover:bg-primary hover:text-background-dark transition-all text-white" 
                href="https://www.instagram.com/meraki.beautyconcept"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="w-6 h-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -5 }}
                className="w-14 h-14 rounded-2xl border border-primary/30 flex items-center justify-center hover:bg-primary hover:text-background-dark transition-all text-white" 
                href="https://www.facebook.com/merakibeautyconcept"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="w-6 h-6" />
              </motion.a>
              <motion.a 
                whileHover={{ y: -5 }}
                className="w-14 h-14 rounded-2xl border border-primary/30 flex items-center justify-center hover:bg-primary hover:text-background-dark transition-all text-white" 
                href="https://wa.me/5584987658021"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-6 h-6" />
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] overflow-hidden shadow-2xl border-4 border-primary/20 h-[500px]"
          >
            <GoogleMap />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 md:py-24 bg-background-dark border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
            <Image src="/assets/logo-white.png" alt="Meraki Beauty Concept" width={866} height={266} className="h-12 md:h-14 w-auto" />
            <div className="flex flex-wrap justify-center gap-10 text-sm font-bold text-white/60">
              <a className="hover:text-primary transition-colors" href="/servicos">Serviços</a>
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
      <WhatsAppButton />
      <ValePresentePopup />
    </div>

  );
}

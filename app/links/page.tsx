import Image from 'next/image';
import { Calendar, MessageCircle, Instagram, Facebook, Music2, Sparkles } from 'lucide-react';

const LINKS = [
  {
    icon: Calendar,
    title: "Agendar Horário",
    desc: "Escolha seu horário online no Cal.com",
    href: "https://cal.com/meraki-beauty-concept/atendimentos",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    desc: "Fale com nosso atendimento no WhatsApp",
    href: "https://wa.me/5584987658021?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Meraki%20Beauty%20Concept.",
  },
  {
    icon: Instagram,
    title: "Instagram",
    desc: "@meraki.beautyconcept",
    href: "https://www.instagram.com/meraki.beautyconcept",
  },
  {
    icon: Music2,
    title: "TikTok",
    desc: "@meraki.beauty.con",
    href: "https://www.tiktok.com/@meraki.beauty.con",
  },
  {
    icon: Facebook,
    title: "Facebook",
    desc: "Página oficial no Facebook",
    href: "https://www.facebook.com/merakibeautyconcept",
  },
];

export default function LinksPage() {
  return (
    <div className="min-h-screen bg-background-dark flex flex-col items-center px-4 py-16">
      <div className="w-full max-w-md flex flex-col items-center text-center">
        <div className="relative w-28 h-28 rounded-full overflow-hidden mb-6 border-2 border-primary/40">
          <Image
            alt="Meraki Beauty Concept"
            className="object-cover"
            src="/assets/logo-white.png"
            fill
            unoptimized
          />
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="text-primary w-6 h-6" />
          <h1 className="text-2xl font-black tracking-tighter uppercase text-white">
            Meraki <span className="text-primary">Beauty Concept</span>
          </h1>
        </div>
        <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-2">Beleza com Intenção</p>
        <p className="text-white/60 text-sm mb-10">
          Rua Amâncio Leite, 59A, Boa Vista, Mossoró - RN · Domingo a sábado, 07h às 21h
        </p>

        <div className="w-full space-y-4">
          {LINKS.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary rounded-3xl p-5 transition-all text-left"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <link.icon className="text-primary w-6 h-6" />
              </div>
              <div>
                <p className="font-black text-white text-lg">{link.title}</p>
                <p className="text-white/60 text-sm">{link.desc}</p>
              </div>
            </a>
          ))}
        </div>

        <p className="text-white/40 text-sm mt-12">© 2026 Meraki Beauty Concept</p>
      </div>
    </div>
  );
}

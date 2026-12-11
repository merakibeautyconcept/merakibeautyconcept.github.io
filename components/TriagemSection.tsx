'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

const SERVICOS = [
  'Blindagem em Gel',
  'Banho em Gel',
  'Alongamento Natural',
  'Manutenção do Gel',
  'Manicure / Pedicure',
  'Spa e pés (Quartzo Rosa, Podal Premium…)',
  'Ainda não sei, quero indicação',
];

const UNHA_ATUAL = [
  'Natural, sem nada',
  'Com esmalte comum',
  'Com gel (blindagem, banho ou alongamento)',
  'Fraca, quebrando ou descamando',
];

const OCASIAO = [
  'Manutenção da rotina',
  'Evento ou festa em breve',
  'Viagem',
  'Quero começar a cuidar das unhas',
];

function OptionGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="font-bold text-slate-900 dark:text-white mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              value === opt
                ? 'bg-primary text-white border-primary'
                : 'bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 border-primary/30 hover:border-primary'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function TriagemSection() {
  const [nome, setNome] = useState('');
  const [servico, setServico] = useState('');
  const [unha, setUnha] = useState('');
  const [ocasiao, setOcasiao] = useState('');
  const [quando, setQuando] = useState('');

  const pronto = servico && unha && ocasiao;

  const mensagem = [
    `Olá! Sou ${nome.trim() || 'cliente'} e vim pelo site da Meraki 🤎✨`,
    `• Serviço que quero: ${servico}`,
    `• Minha unha hoje: ${unha}`,
    `• Ocasião: ${ocasiao}`,
    quando.trim() ? `• Preferência de dia/horário: ${quando.trim()}` : null,
    'Pode me passar os horários disponíveis?',
  ]
    .filter(Boolean)
    .join('\n');

  const waLink = `https://wa.me/5584987658021?text=${encodeURIComponent(mensagem)}`;

  return (
    <section className="py-20 md:py-32 px-4 bg-background-dark overflow-hidden" id="triagem">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">Atendimento Personalizado</h2>
          <h3 className="text-4xl md:text-5xl font-black mb-4 text-white font-display">Conte pra Gente o Que Você Procura</h3>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Responda em menos de 1 minuto e chegue no nosso WhatsApp já com tudo organizado.
            Assim a gente te indica o serviço ideal e os melhores horários, sem enrolação.
          </p>
          <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mt-6"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-white/5 border border-primary/20 rounded-[2rem] p-6 md:p-10 shadow-2xl space-y-8"
        >
          <div>
            <label htmlFor="triagem-nome" className="font-bold text-slate-900 dark:text-white block mb-3">
              Seu nome
            </label>
            <input
              id="triagem-nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Como podemos te chamar?"
              className="w-full px-4 py-3 rounded-2xl border border-primary/30 bg-white dark:bg-white/5 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary"
            />
          </div>

          <OptionGroup label="Qual serviço você procura?" options={SERVICOS} value={servico} onChange={setServico} />
          <OptionGroup label="Como está sua unha hoje?" options={UNHA_ATUAL} value={unha} onChange={setUnha} />
          <OptionGroup label="É para alguma ocasião?" options={OCASIAO} value={ocasiao} onChange={setOcasiao} />

          <div>
            <label htmlFor="triagem-quando" className="font-bold text-slate-900 dark:text-white block mb-3">
              Tem preferência de dia ou horário? <span className="font-normal text-slate-500">(opcional)</span>
            </label>
            <input
              id="triagem-quando"
              type="text"
              value={quando}
              onChange={(e) => setQuando(e.target.value)}
              placeholder="Ex.: sábado de manhã, ou qualquer dia após as 17h"
              className="w-full px-4 py-3 rounded-2xl border border-primary/30 bg-white dark:bg-white/5 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary"
            />
          </div>

          {pronto ? (
            <div className="bg-primary/10 border border-primary/30 rounded-3xl p-5">
              <p className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-2">
                <Sparkles className="w-5 h-5 text-primary" /> Sua mensagem está pronta:
              </p>
              <pre className="whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-200 font-sans mb-5">{mensagem}</pre>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-5 h-5" />
                Enviar no WhatsApp
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <ArrowLeft className="w-4 h-4 rotate-90" />
              Escolha as três opções acima para montar sua mensagem.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

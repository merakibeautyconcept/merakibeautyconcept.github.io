'use client';

import { motion } from 'motion/react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

const SECTIONS: { title: string; paragraphs: string[] }[] = [
  {
    title: 'Quem somos',
    paragraphs: [
      'A Meraki Beauty Concept é um estúdio de unhas em gel e spa sensorial localizado na Rua Amâncio Leite, 59A, Boa Vista, Mossoró-RN. Esta página explica, de forma simples, quais dados pessoais coletamos, para que usamos e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados (LGPD).',
      'Para qualquer assunto sobre privacidade, fale com a gente pelo e-mail merakibeautconcept@gmail.com ou pelo WhatsApp (84) 98765-8021.',
    ],
  },
  {
    title: 'Quais dados coletamos',
    paragraphs: [
      'Agendamento online: ao reservar um horário pelo nosso site, coletamos seu nome, e-mail e/ou telefone, além do serviço, data e horário escolhidos. Esse agendamento é processado pela plataforma Cal.com.',
      'WhatsApp e redes sociais: quando você chama a gente no WhatsApp ou no Instagram, recebemos seu nome, número de telefone e o conteúdo das mensagens que você envia.',
      'Navegação no site: usamos o Google Analytics para entender como as pessoas usam o site — páginas visitadas, tipo de aparelho, cidade aproximada e cliques em botões como "Agende agora" e WhatsApp. Esses dados são estatísticos e não identificam você pessoalmente.',
      'Mapa: a página inicial exibe um mapa do Google Maps, que pode coletar dados de navegação conforme a política de privacidade do Google.',
    ],
  },
  {
    title: 'Para que usamos seus dados',
    paragraphs: [
      'Usamos seus dados para confirmar, remarcar e lembrar você do seu horário; prestar o serviço contratado; responder suas mensagens; enviar informações sobre agenda e serviços quando você pedir; e melhorar o site e o atendimento.',
      'Não vendemos seus dados pessoais para ninguém.',
    ],
  },
  {
    title: 'Com quem compartilhamos',
    paragraphs: [
      'Compartilhamos dados apenas com os serviços necessários para o atendimento funcionar: Cal.com (agendamento), Google (Analytics e Maps) e Meta (WhatsApp, Instagram e Facebook). Cada um trata os dados conforme a própria política de privacidade.',
    ],
  },
  {
    title: 'Cookies',
    paragraphs: [
      'Cookies são pequenos arquivos que o site guarda no seu navegador. Usamos cookies do Google Analytics para medir visitas e cliques de forma estatística. Você pode bloquear ou apagar cookies nas configurações do seu navegador; o site continua funcionando, apenas perdemos essas estatísticas.',
    ],
  },
  {
    title: 'Por quanto tempo guardamos',
    paragraphs: [
      'Guardamos seus dados enquanto durar o relacionamento com você (por exemplo, seu histórico de agendamentos) ou pelo prazo exigido por lei. Depois disso, eles são apagados ou anonimizados.',
    ],
  },
  {
    title: 'Seus direitos',
    paragraphs: [
      'Pela LGPD, você pode pedir a qualquer momento: confirmação de que tratamos seus dados, acesso a eles, correção de dados incompletos ou desatualizados, exclusão dos dados que não precisamos guardar por lei, e informações sobre com quem compartilhamos.',
      'Para exercer qualquer direito, envie um e-mail para merakibeautconcept@gmail.com ou chame no WhatsApp (84) 98765-8021. Respondemos o mais rápido possível.',
    ],
  },
  {
    title: 'Segurança',
    paragraphs: [
      'Adotamos cuidados razoáveis para proteger seus dados, como acesso restrito às contas do estúdio e uso de plataformas reconhecidas. Nenhum sistema é 100% seguro, mas levamos a proteção das suas informações a sério.',
    ],
  },
  {
    title: 'Mudanças nesta política',
    paragraphs: [
      'Se mudarmos as ferramentas do site ou a forma de tratar dados, atualizaremos esta página e a data abaixo. Recomendamos revisitar de tempos em tempos.',
    ],
  },
];

export default function PrivacidadePage() {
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
            <h1 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm mb-2">Privacidade</h1>
            <p className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white">Política de Privacidade</p>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg">
              Como a Meraki Beauty Concept cuida dos seus dados pessoais.
            </p>
            <p className="text-slate-500 dark:text-slate-500 text-sm mt-3">Última atualização: 11 de dezembro de 2026</p>
          </motion.div>

          <div className="space-y-12">
            {SECTIONS.map((section) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-black mb-4 text-slate-900 dark:text-white">{section.title}</h2>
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

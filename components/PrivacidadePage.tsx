'use client';

import LegalPage, { type LegalSection } from '@/components/LegalPage';

const SECTIONS: LegalSection[] = [
  {
    title: 'Quem Somos',
    paragraphs: [
      'A Meraki Beauty Concept é um estúdio de unhas em gel e spa sensorial localizado na Rua Amâncio Leite, 59A, Boa Vista, Mossoró-RN. Esta página explica, de forma simples, quais dados pessoais coletamos, para que usamos e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados (LGPD).',
      'Para qualquer assunto sobre privacidade, fale com a gente pelo e-mail merakibeautconcept@gmail.com ou pelo WhatsApp (84) 98765-8021.',
    ],
  },
  {
    title: 'Quais Dados Coletamos',
    paragraphs: [
      'Agendamento online: ao reservar um horário pelo nosso site, coletamos seu nome, e-mail e/ou telefone, além do serviço, data e horário escolhidos. Esse agendamento é processado pela plataforma Cal.com.',
      'WhatsApp e redes sociais: quando você chama a gente no WhatsApp ou no Instagram, recebemos seu nome, número de telefone e o conteúdo das mensagens que você envia.',
      'Navegação no site: usamos o Google Analytics, o Microsoft Clarity e o Meta Pixel (para medir visitas e cliques e melhorar nossos anúncios no Instagram e Facebook) (mapas de calor e gravações anônimas de navegação, com dados sensíveis mascarados) para entender como as pessoas usam o site — páginas visitadas, tipo de aparelho, cidade aproximada e cliques em botões como "Agende agora" e WhatsApp. Esses dados são estatísticos e não identificam você pessoalmente.',
      'Mapa: a página inicial exibe um mapa do Google Maps, que pode coletar dados de navegação conforme a política de privacidade do Google.',
    ],
  },
  {
    title: 'Para Que Usamos Seus Dados',
    paragraphs: [
      'Usamos seus dados para confirmar, remarcar e lembrar você do seu horário; prestar o serviço contratado; responder suas mensagens; enviar informações sobre agenda e serviços quando você pedir; e melhorar o site e o atendimento.',
      'Não vendemos seus dados pessoais para ninguém.',
    ],
  },
  {
    title: 'Com Quem Compartilhamos',
    paragraphs: [
      'Compartilhamos dados apenas com os serviços necessários para o atendimento funcionar: Cal.com (agendamento), Google (Analytics, Tag Manager e Maps), Microsoft (Clarity) e Meta (WhatsApp, Instagram, Facebook e Pixel). Cada um trata os dados conforme a própria política de privacidade.',
    ],
  },
  {
    title: 'Cookies',
    paragraphs: [
      'Cookies são pequenos arquivos que o site guarda no seu navegador. Usamos cookies do Google Analytics, do Microsoft Clarity e do Meta Pixel para medir visitas, cliques e navegação de forma estatística. Você pode bloquear ou apagar cookies nas configurações do seu navegador; o site continua funcionando, apenas perdemos essas estatísticas.',
    ],
  },
  {
    title: 'Por Quanto Tempo Guardamos',
    paragraphs: [
      'Guardamos seus dados enquanto durar o relacionamento com você (por exemplo, seu histórico de agendamentos) ou pelo prazo exigido por lei. Depois disso, eles são apagados ou anonimizados.',
    ],
  },
  {
    title: 'Seus Direitos',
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
    title: 'Mudanças Nesta Política',
    paragraphs: [
      'Se mudarmos as ferramentas do site ou a forma de tratar dados, atualizaremos esta página e a data abaixo. Recomendamos revisitar de tempos em tempos.',
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <LegalPage
      eyebrow="Privacidade"
      title="Política de Privacidade"
      subtitle="Como a Meraki Beauty Concept cuida dos seus dados pessoais."
      updatedAt="11 de dezembro de 2026"
      sections={SECTIONS}
    />
  );
}

'use client';

// Mapa gratuito do Google (embed), sem chave de API e sem faturamento.
// Funciona direto no site estático: mostra o mapa com o marcador no endereço
// exato do estúdio e permite abrir a rota no Google Maps.
//
// Quando o faturamento do projeto "Meraki Beauty Concept" no Google Cloud
// estiver ativo, dá para voltar ao mapa interativo com a chave guardada em
// .env.local (NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) — a versão com
// @vis.gl/react-google-maps está no histórico do git deste arquivo.

const LAT = -5.19407; // Rua Amâncio Leite, 59A, Boa Vista, Mossoró - RN
const LNG = -37.35527;
const EMBED_SRC = `https://maps.google.com/maps?q=${LAT},${LNG}&z=16&output=embed`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`;

export default function GoogleMap() {
  return (
    <div className="relative h-full w-full">
      <iframe
        title="Mapa da Meraki Beauty Concept, Rua Amâncio Leite, 59A, Boa Vista, Mossoró - RN"
        src={EMBED_SRC}
        className="h-full w-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 font-black text-xs text-background-dark shadow-lg shadow-primary/30 transition hover:bg-primary/90 md:text-sm"
      >
        Ver rota no Google Maps
      </a>
    </div>
  );
}

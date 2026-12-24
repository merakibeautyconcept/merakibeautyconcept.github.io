'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, Play } from 'lucide-react';

// Vídeo "Conheça Nosso Espaço" (corte da Meraki, 42s).
// O MP4 é publicado em 8 partes base64 (o conector GitHub só aceita UTF-8);
// as partes são baixadas, montadas no navegador e tocadas via Blob.
// Correção 24/12/2026 (dead clicks no Clarity, 15/12, /experiencia mobile):
// antes o download de ~6,4 MB só começava no toque, sem progresso e com
// erro silencioso, então a visitante tocava repetido num player preto.
// Agora as partes são pré-buscadas quando o vídeo aparece na tela, o toque
// mostra progresso e falha aparece com opção de tentar de novo.
const PARTES = Array.from(
  { length: 8 },
  (_, i) => `/assets/conheca-nosso-espaco-v2-parte-${i + 1}.b64.txt`,
);

let urlCache: string | null = null;
let montagem: Promise<string> | null = null;

function montarVideo(aoProgredir?: (porcentagem: number) => void): Promise<string> {
  if (urlCache) return Promise.resolve(urlCache);
  if (!montagem) {
    let concluidas = 0;
    montagem = Promise.all(
      PARTES.map(async (url) => {
        const resposta = await fetch(url);
        if (!resposta.ok) throw new Error(`Falha ao buscar ${url}`);
        const texto = await resposta.text();
        concluidas += 1;
        aoProgredir?.(Math.round((concluidas / PARTES.length) * 100));
        return texto;
      }),
    )
      .then((textos) => {
        const binario = atob(textos.join('').replace(/\s/g, ''));
        const bytes = new Uint8Array(binario.length);
        for (let i = 0; i < binario.length; i++) bytes[i] = binario.charCodeAt(i);
        urlCache = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
        return urlCache;
      })
      .catch((erro) => {
        montagem = null;
        throw erro;
      });
  }
  return montagem;
}

export default function VideoConhecaNossoEspaco() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const caixaRef = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState<'parado' | 'carregando' | 'tocando' | 'erro'>('parado');
  const [progresso, setProgresso] = useState(0);

  // Pré-busca as partes quando o vídeo entra na tela, para o toque tocar na hora.
  useEffect(() => {
    const caixa = caixaRef.current;
    if (!caixa || urlCache) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          observador.disconnect();
          montarVideo().catch(() => {
            // Falha na pré-busca não mostra erro; o toque tenta de novo.
          });
        }
      },
      { rootMargin: '200px' },
    );
    observador.observe(caixa);
    return () => observador.disconnect();
  }, []);

  async function handlePlay() {
    const video = videoRef.current;
    if (!video || estado === 'carregando') return;
    setEstado('carregando');
    setProgresso(urlCache ? 100 : 0);
    try {
      video.src = await montarVideo(setProgresso);
      await video.play();
      setEstado('tocando');
    } catch {
      setEstado('erro');
    }
  }

  return (
    <div
      ref={caixaRef}
      className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-primary/30 bg-black"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster="/assets/conheca-nosso-espaco-poster-v2.svg"
        controls={estado === 'tocando'}
        playsInline
        preload="none"
        aria-label="Vídeo Conheça Nosso Espaço, tour pelo estúdio Meraki Beauty Concept"
      />
      {estado !== 'tocando' && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Assistir ao vídeo Conheça Nosso Espaço"
          className="absolute inset-0 flex flex-col items-center justify-center bg-black/25 hover:bg-black/35 transition-colors"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/90 text-background-dark flex items-center justify-center shadow-lg shadow-primary/30">
            {estado === 'carregando' ? (
              <Loader2 className="w-7 h-7 md:w-9 md:h-9 animate-spin" />
            ) : (
              <Play className="w-7 h-7 md:w-9 md:h-9 ml-1" fill="currentColor" />
            )}
          </span>
          <span className="text-white font-bold text-sm md:text-base mt-4 drop-shadow">
            {estado === 'carregando'
              ? `Carregando o tour... ${progresso}%`
              : estado === 'erro'
                ? 'Não carregou. Toque para tentar de novo'
                : 'Assistir ao tour'}
          </span>
        </button>
      )}
    </div>
  );
}

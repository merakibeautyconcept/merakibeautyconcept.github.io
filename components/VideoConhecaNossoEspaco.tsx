'use client';

import { useRef, useState } from 'react';
import { Loader2, Play } from 'lucide-react';

// Vídeo "Conheça Nosso Espaço" (corte da Meraki, 42s).
// O MP4 é publicado em 8 partes base64 (o conector GitHub só aceita UTF-8);
// ao clicar, as partes são baixadas, montadas no navegador e tocadas via Blob.
export default function VideoConhecaNossoEspaco() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handlePlay() {
    const video = videoRef.current;
    if (!video || loading) return;
    setLoading(true);
    try {
      const parts = await Promise.all(
        Array.from({ length: 8 }, (_, i) =>
          fetch(`/assets/conheca-nosso-espaco-v2-parte-${i + 1}.b64.txt`).then((r) => r.text())
        )
      );
      const b64 = parts.join('').replace(/\s/g, '');
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
      video.src = url;
      setStarted(true);
      await video.play();
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-primary/30 bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster="/assets/conheca-nosso-espaco-poster-v2.svg"
        controls={started}
        playsInline
        preload="none"
        aria-label="Vídeo Conheça Nosso Espaço, tour pelo estúdio Meraki Beauty Concept"
      />
      {!started && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Assistir ao vídeo Conheça Nosso Espaço"
          className="absolute inset-0 flex flex-col items-center justify-center bg-black/25 hover:bg-black/35 transition-colors"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/90 text-background-dark flex items-center justify-center shadow-lg shadow-primary/30">
            {loading ? (
              <Loader2 className="w-7 h-7 md:w-9 md:h-9 animate-spin" />
            ) : (
              <Play className="w-7 h-7 md:w-9 md:h-9 ml-1" fill="currentColor" />
            )}
          </span>
          <span className="text-white font-bold text-sm md:text-base mt-4 drop-shadow">
            {loading ? 'Carregando...' : 'Assistir ao tour'}
          </span>
        </button>
      )}
    </div>
  );
}

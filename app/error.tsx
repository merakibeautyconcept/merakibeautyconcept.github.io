'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white">
      <h2 className="text-4xl font-black mb-4">Algo deu errado!</h2>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">Ocorreu um erro inesperado ao carregar a página.</p>
      <button
        onClick={() => reset()}
        className="bg-primary text-background-dark px-6 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors"
      >
        Tentar novamente
      </button>
    </div>
  );
}

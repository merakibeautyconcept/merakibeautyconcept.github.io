import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white">
      <h2 className="text-4xl font-black mb-4">Página não encontrada</h2>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">Desculpe, a página que você está procurando não existe.</p>
      <Link href="/" className="bg-primary text-background-dark px-6 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors">
        Voltar para o Início
      </Link>
    </div>
  );
}

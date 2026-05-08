import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <p className="font-display font-bold text-8xl text-[var(--border-primary)] mb-4 select-none">404</p>
        <div className="divider-thick mx-auto mb-6" />
        <h1 className="headline-md text-[var(--text-primary)] mb-3">
          Página não encontrada
        </h1>
        <p className="font-sans text-[var(--text-secondary)] text-sm leading-relaxed mb-8">
          A reportagem ou página que você procura pode ter sido removida, renomeada
          ou temporariamente indisponível.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary gap-2">
            <ArrowLeft size={15} />
            Voltar para o início
          </Link>
          <Link href="/busca" className="btn-secondary gap-2">
            <Search size={15} />
            Pesquisar notícias
          </Link>
        </div>
      </div>
    </div>
  );
}

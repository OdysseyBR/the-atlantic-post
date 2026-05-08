"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { useSearch } from "@/hooks/useSearch";
import { formatPublishedDate, cn } from "@/lib/utils";

const TRENDING_SEARCHES = [
  "Banco Central Selic",
  "Eleições 2026",
  "OpenAI GPT-5",
  "Reforma Tributária",
  "Crise Climática",
];

interface SearchOverlayProps {
  onClose: () => void;
}

export default function SearchOverlay({ onClose }: SearchOverlayProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { query, results, isLoading, handleChange, clear } = useSearch();

  useEffect(() => {
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleClose = () => {
    clear();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex flex-col">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={handleClose}
      />

      {/* Panel */}
      <div className="relative z-10 mx-auto w-full max-w-2xl mt-16 sm:mt-24 px-4">
        <div className="bg-[var(--bg-card)] rounded-lg shadow-[var(--shadow-lg)] border border-[var(--border-primary)] overflow-hidden animate-[fadeUp_0.2s_ease-out]">
          {/* Search input */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-primary)]">
            <Search size={20} className="text-[var(--text-tertiary)] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Buscar notícias, autores, categorias..."
              className="flex-1 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none font-sans text-base"
            />
            {query && (
              <button
                onClick={() => handleChange("")}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              >
                <X size={16} />
              </button>
            )}
            <button
              onClick={handleClose}
              className="btn-ghost px-3 py-1.5 text-xs text-[var(--text-tertiary)]"
            >
              ESC
            </button>
          </div>

          {/* Results */}
          <div className="max-h-[60vh] overflow-y-auto">
            {isLoading && (
              <div className="py-8 flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-[var(--accent-red)] border-t-transparent rounded-full animate-spin" />
              </div>
            )}

            {!isLoading && query.length > 1 && results.length === 0 && (
              <div className="py-10 text-center">
                <p className="text-[var(--text-tertiary)] font-sans text-sm">
                  Nenhum resultado para <strong className="text-[var(--text-primary)]">&ldquo;{query}&rdquo;</strong>
                </p>
              </div>
            )}

            {!isLoading && results.length > 0 && (
              <div className="py-2">
                <p className="px-5 py-2 label-uppercase text-[var(--text-muted)]">
                  Resultados
                </p>
                {results.map((result) => (
                  <Link
                    key={result.id}
                    href={result.type === "article" ? `/noticia/${result.slug}` : `/${result.slug}`}
                    onClick={handleClose}
                    className="flex items-start gap-4 px-5 py-3 hover:bg-[var(--bg-secondary)] transition-colors group"
                  >
                    <div className="flex-1 min-w-0">
                      <span className="label-uppercase text-[var(--accent-red)] block mb-1">
                        {result.category?.name}
                      </span>
                      <p className="font-display font-semibold text-[var(--text-primary)] text-base leading-snug group-hover:text-[var(--accent-red)] transition-colors truncate">
                        {result.title}
                      </p>
                      {result.publishedAt && (
                        <p className="text-xs text-[var(--text-muted)] mt-1 font-sans">
                          {formatPublishedDate(result.publishedAt)} · {result.author?.name}
                        </p>
                      )}
                    </div>
                    <ArrowRight size={14} className="text-[var(--text-muted)] shrink-0 mt-1 group-hover:text-[var(--accent-red)] transition-colors" />
                  </Link>
                ))}
                {results.length > 0 && (
                  <div className="px-5 py-3 border-t border-[var(--border-primary)]">
                    <Link
                      href={`/busca?q=${encodeURIComponent(query)}`}
                      onClick={handleClose}
                      className="text-sm text-[var(--accent-red)] font-sans font-medium hover:underline flex items-center gap-1"
                    >
                      Ver todos os resultados para &ldquo;{query}&rdquo;
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Default state */}
            {!query && (
              <div className="py-5">
                <div className="px-5 pb-3">
                  <p className="label-uppercase text-[var(--text-muted)] mb-3 flex items-center gap-2">
                    <TrendingUp size={11} />
                    Em alta agora
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TRENDING_SEARCHES.map((term) => (
                      <button
                        key={term}
                        onClick={() => handleChange(term)}
                        className="px-3 py-1.5 bg-[var(--bg-secondary)] hover:bg-[var(--border-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-sans rounded-full transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

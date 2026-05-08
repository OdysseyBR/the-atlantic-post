import type { Metadata } from "next";
import ArticleCard from "@/components/editorial/ArticleCard";
import { MOCK_ARTICLES } from "@/lib/mock-data";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Busca | ${SITE_NAME}`,
  robots: { index: false },
};

interface SearchPageProps {
  searchParams: { q?: string; categoria?: string; page?: string };
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || "";

  const results = query
    ? MOCK_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.excerpt?.toLowerCase().includes(query.toLowerCase()) ||
          a.category.name.toLowerCase().includes(query.toLowerCase()) ||
          a.author.name.toLowerCase().includes(query.toLowerCase())
      )
    : MOCK_ARTICLES;

  return (
    <div className="bg-[var(--bg-primary)]">
      <div className="container-editorial py-10">
        {/* Header */}
        <div className="mb-8 pb-6 border-b border-[var(--border-primary)]">
          {query ? (
            <>
              <p className="label-uppercase text-[var(--text-muted)] mb-2">Resultados para</p>
              <h1 className="headline-md text-[var(--text-primary)]">&ldquo;{query}&rdquo;</h1>
              <p className="text-sm text-[var(--text-muted)] font-sans mt-2">
                {results.length} {results.length === 1 ? "resultado encontrado" : "resultados encontrados"}
              </p>
            </>
          ) : (
            <h1 className="headline-md text-[var(--text-primary)]">Buscar</h1>
          )}
        </div>

        {/* Search form */}
        <form method="GET" className="mb-8 max-w-xl">
          <div className="flex gap-2">
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Buscar notícias, autores, categorias..."
              className="input-editorial flex-1"
              autoFocus={!query}
            />
            <button type="submit" className="btn-primary px-6">Buscar</button>
          </div>
        </form>

        {/* Results */}
        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((article) => (
              <ArticleCard key={article.id} article={article} variant="default" showExcerpt />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-[var(--text-secondary)] font-sans mb-2">
              Nenhum resultado para <strong>&ldquo;{query}&rdquo;</strong>
            </p>
            <p className="text-sm text-[var(--text-muted)] font-sans">
              Tente outros termos ou navegue pelas editorias.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/editorial/ArticleCard";
import TrendingSection from "@/components/editorial/TrendingSection";
import NewsletterWidget from "@/components/editorial/NewsletterWidget";
import { MOCK_ARTICLES, TRENDING_ARTICLES, getArticlesByCategory } from "@/lib/mock-data";
import { CATEGORIES, CATEGORY_COLORS, SITE_NAME } from "@/lib/constants";

interface CategoryPageProps {
  params: { categoria: string };
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ categoria: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = CATEGORIES.find((c) => c.slug === params.categoria);
  if (!category) return { title: "Categoria não encontrada" };
  return {
    title: `${category.name} | ${SITE_NAME}`,
    description: `Últimas notícias de ${category.name} no ${SITE_NAME}.`,
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = CATEGORIES.find((c) => c.slug === params.categoria);
  if (!category) notFound();

  const articles = getArticlesByCategory(params.categoria);
  if (articles.length === 0) {
    // Fallback to general articles for demo
  }
  const displayArticles = articles.length > 0 ? articles : MOCK_ARTICLES;
  const hero = displayArticles[0];
  const rest = displayArticles.slice(1);
  const color = CATEGORY_COLORS[params.categoria] || "var(--accent-red)";

  return (
    <div className="bg-[var(--bg-primary)]">
      {/* Category header */}
      <div className="border-b border-[var(--border-primary)]" style={{ borderTopColor: color, borderTopWidth: 3 }}>
        <div className="container-editorial py-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="label-uppercase text-[0.65rem] text-[var(--text-muted)] block mb-2">Editoria</span>
              <h1 className="headline-lg text-[var(--text-primary)]" style={{ color }}>
                {category.name}
              </h1>
            </div>
            <p className="text-sm text-[var(--text-muted)] font-sans hidden sm:block">
              {displayArticles.length} reportagens
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-editorial py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <main className="lg:col-span-8">
            {/* Hero */}
            {hero && (
              <div className="mb-8">
                <ArticleCard article={hero} variant="hero" priority />
              </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {rest.map((article) => (
                <ArticleCard key={article.id} article={article} variant="featured" showExcerpt />
              ))}
            </div>

            {displayArticles.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-[var(--text-muted)] font-sans">Nenhuma reportagem encontrada nesta editoria.</p>
              </div>
            )}

            <div className="mt-10">
              <NewsletterWidget variant="banner" />
            </div>
          </main>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-8">
              <TrendingSection articles={TRENDING_ARTICLES} />
              <NewsletterWidget variant="sidebar" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

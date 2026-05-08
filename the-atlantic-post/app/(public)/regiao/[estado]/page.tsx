import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/editorial/ArticleCard";
import TrendingSection from "@/components/editorial/TrendingSection";
import NewsletterWidget from "@/components/editorial/NewsletterWidget";
import { MOCK_ARTICLES, TRENDING_ARTICLES } from "@/lib/mock-data";
import { REGIONS, SITE_NAME } from "@/lib/constants";

interface RegionPageProps {
  params: { estado: string };
}

export async function generateStaticParams() {
  return REGIONS.map((r) => ({ estado: r.slug }));
}

export async function generateMetadata({ params }: RegionPageProps): Promise<Metadata> {
  const region = REGIONS.find((r) => r.slug === params.estado);
  if (!region) return { title: "Edição não encontrada" };
  return {
    title: `${SITE_NAME} | ${region.state} — ${region.name}`,
    description: `Notícias e reportagens especiais de ${region.name} no ${SITE_NAME}.`,
  };
}

export default function RegionPage({ params }: RegionPageProps) {
  const region = REGIONS.find((r) => r.slug === params.estado);
  if (!region) notFound();

  // In production, filter by region from DB. For demo, use all articles.
  const articles = MOCK_ARTICLES;
  const hero = articles[0];
  const rest = articles.slice(1, 7);

  return (
    <div className="bg-[var(--bg-primary)]">
      {/* Regional header */}
      <div className="bg-[var(--accent-red)] text-white py-8">
        <div className="container-editorial">
          <p className="label-uppercase opacity-75 mb-1 text-[0.6rem] tracking-widest">
            The Atlantic Post — Edição Regional
          </p>
          <h1 className="font-display font-bold text-4xl">
            {SITE_NAME} | {region.state}
          </h1>
          <p className="font-sans text-white/80 text-sm mt-2">
            Cobertura jornalística premium de {region.name}
          </p>
        </div>
      </div>

      <div className="container-editorial py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <main className="lg:col-span-8 space-y-8">
            {hero && <ArticleCard article={hero} variant="hero" priority />}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {rest.map((article) => (
                <ArticleCard key={article.id} article={article} variant="featured" showExcerpt />
              ))}
            </div>
            <NewsletterWidget variant="banner" />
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

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame, BarChart2, Globe, Cpu, Feather } from "lucide-react";
import ArticleCard from "@/components/editorial/ArticleCard";
import NewsletterWidget from "@/components/editorial/NewsletterWidget";
import TrendingSection from "@/components/editorial/TrendingSection";
import {
  MOCK_ARTICLES,
  FEATURED_ARTICLES,
  TRENDING_ARTICLES,
  getArticlesByCategory,
} from "@/lib/mock-data";
import { SITE_NAME, SITE_DESCRIPTION, CATEGORY_COLORS } from "@/lib/constants";
import { formatPublishedDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Jornalismo Premium`,
  description: SITE_DESCRIPTION,
};

export default function HomePage() {
  const heroArticle = FEATURED_ARTICLES[0];
  const secondaryFeatured = FEATURED_ARTICLES.slice(1, 3);
  const recentArticles = MOCK_ARTICLES.slice(3, 7);
  const politicaArticles = getArticlesByCategory("politica").slice(0, 4);
  const economiaArticles = getArticlesByCategory("economia").slice(0, 3);
  const techArticles = getArticlesByCategory("tecnologia").slice(0, 3);

  return (
    <div className="bg-[var(--bg-primary)]">

      {/* ─── HERO SECTION ─────────────────────── */}
      <section className="border-b border-[var(--border-primary)]">
        <div className="container-editorial py-8">

          {/* Date bar */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-primary)]">
            <time className="label-uppercase text-[var(--text-muted)]">
              {new Date().toLocaleDateString("pt-BR", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <div className="flex items-center gap-4">
              <span className="badge-live text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-red)] inline-block mr-1.5 animate-pulse" />
                Ao vivo
              </span>
              <Link href="/busca" className="label-uppercase text-[var(--text-muted)] hover:text-[var(--accent-red)] transition-colors text-[0.6rem]">
                Edição de hoje
              </Link>
            </div>
          </div>

          {/* Main grid: hero + secondary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

            {/* Hero article */}
            <div className="lg:col-span-8">
              {heroArticle && <ArticleCard article={heroArticle} variant="hero" priority />}
            </div>

            {/* Secondary featured + sidebar strip */}
            <div className="lg:col-span-4 flex flex-col gap-0">
              {/* Top divider */}
              <div className="divider-thick mb-5" />

              {secondaryFeatured.map((article, i) => (
                <div key={article.id}>
                  <ArticleCard
                    article={article}
                    variant="featured"
                    showExcerpt={false}
                    showAuthor
                    className="mb-5"
                  />
                  {i < secondaryFeatured.length - 1 && (
                    <div className="divider-editorial mb-5" />
                  )}
                </div>
              ))}

              {/* Mini trending in sidebar */}
              <div className="mt-auto pt-4 border-t border-[var(--border-primary)]">
                <TrendingSection articles={TRENDING_ARTICLES.slice(0, 3)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── RECENT NEWS TICKER ROW ───────────── */}
      <section className="border-b border-[var(--border-primary)] bg-[var(--bg-card)]">
        <div className="container-editorial py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {recentArticles.map((article, i) => (
              <div
                key={article.id}
                className={`py-4 px-5 ${i < 3 ? "lg:border-r border-[var(--border-primary)]" : ""} ${i > 0 ? "border-t sm:border-t-0 border-[var(--border-primary)]" : ""}`}
              >
                <ArticleCard article={article} variant="compact" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT AREA ────────────────── */}
      <section className="container-editorial py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Main column */}
          <div className="lg:col-span-8 space-y-12">

            {/* Política section */}
            <div>
              <SectionHeader
                label="Política"
                href="/politica"
                icon={<Flame size={14} className="text-[var(--accent-red)]" />}
                color="var(--accent-red)"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                {politicaArticles.slice(0, 2).map((article) => (
                  <ArticleCard key={article.id} article={article} variant="featured" showExcerpt />
                ))}
              </div>
              {politicaArticles.slice(2).length > 0 && (
                <div className="mt-5 space-y-0 divide-y divide-[var(--border-primary)]">
                  {politicaArticles.slice(2).map((article) => (
                    <ArticleCard key={article.id} article={article} variant="horizontal" className="py-4" />
                  ))}
                </div>
              )}
            </div>

            {/* Newsletter inline */}
            <NewsletterWidget variant="banner" />

            {/* Economia section */}
            <div>
              <SectionHeader
                label="Economia"
                href="/economia"
                icon={<BarChart2 size={14} className="text-[#057a55]" />}
                color="#057a55"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
                {economiaArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="default" />
                ))}
              </div>
            </div>

            {/* Tecnologia section */}
            <div>
              <SectionHeader
                label="Tecnologia"
                href="/tecnologia"
                icon={<Cpu size={14} className="text-[#7e3af2]" />}
                color="#7e3af2"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
                {techArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="default" />
                ))}
              </div>
            </div>

            {/* Mundo section */}
            <div>
              <SectionHeader
                label="Mundo"
                href="/mundo"
                icon={<Globe size={14} className="text-[#c81e1e]" />}
                color="#c81e1e"
              />
              <div className="space-y-0 divide-y divide-[var(--border-primary)] mt-4">
                {MOCK_ARTICLES.filter((a) => a.category.slug === "mundo").slice(0, 3).map((article) => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" className="py-4" />
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">

            {/* Full trending */}
            <div className="sticky top-24">
              <TrendingSection articles={TRENDING_ARTICLES} />

              <div className="mt-8">
                <NewsletterWidget variant="sidebar" />
              </div>

              {/* Opinião box */}
              <div className="mt-8">
                <div className="section-header">
                  <div className="flex items-center gap-2">
                    <Feather size={13} className="text-[var(--accent-red)]" />
                    <span className="label-uppercase text-[var(--text-primary)]">Opinião</span>
                  </div>
                </div>
                <div className="space-y-5 mt-4">
                  {MOCK_ARTICLES.filter((a) => a.category.slug === "opiniao")
                    .concat(MOCK_ARTICLES.slice(0, 2))
                    .slice(0, 3)
                    .map((article) => (
                      <div key={article.id} className="flex items-start gap-3 group">
                        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-[var(--bg-secondary)]">
                          {article.author.avatar && (
                            <Image
                              src={article.author.avatar}
                              alt={article.author.name}
                              width={40}
                              height={40}
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <p className="text-xs text-[var(--text-muted)] font-sans mb-1">
                            {article.author.name}
                          </p>
                          <Link href={`/noticia/${article.slug}`}>
                            <p className="font-display font-semibold text-sm text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-red)] transition-colors line-clamp-2">
                              {article.title}
                            </p>
                          </Link>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Atlantic+ promo box */}
              <div className="mt-8 border border-[var(--accent-gold)]/30 rounded-sm p-5 bg-gradient-to-br from-[var(--bg-card)] to-[var(--bg-secondary)]">
                <span className="label-uppercase text-[var(--accent-gold)] block mb-2 text-[0.6rem]">
                  Atlantic+
                </span>
                <h4 className="font-display font-bold text-[var(--text-primary)] text-lg leading-tight mb-2">
                  Jornalismo sem restrições
                </h4>
                <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed mb-4">
                  Acesso ilimitado, newsletters exclusivas, arquivo completo e muito mais por R$ 19,90/mês.
                </p>
                <Link href="/assinar" className="btn-primary w-full justify-center text-xs py-2">
                  Assinar agora
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ─── CULTURA SECTION ─────────────────── */}
      <section className="bg-[var(--bg-secondary)] border-t border-[var(--border-primary)] py-10">
        <div className="container-editorial">
          <SectionHeader
            label="Cultura"
            href="/cultura"
            icon={<Feather size={14} className="text-[#c27803]" />}
            color="#c27803"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            {MOCK_ARTICLES.slice(2, 6).map((article) => (
              <ArticleCard key={article.id} article={article} variant="default" />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

// ─── Section Header Component ──────────────
function SectionHeader({
  label,
  href,
  icon,
  color,
}: {
  label: string;
  href: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between pb-3 border-b-2" style={{ borderColor: color }}>
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="label-uppercase text-[var(--text-primary)] text-xs tracking-[0.12em]">
          {label}
        </h2>
      </div>
      <Link
        href={href}
        className="flex items-center gap-1 text-[0.65rem] font-sans font-medium text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors group"
      >
        Ver mais
        <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}

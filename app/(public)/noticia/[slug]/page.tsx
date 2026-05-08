import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, Eye, Calendar, Tag } from "lucide-react";
import ReadingProgress from "@/components/editorial/ReadingProgress";
import ShareButtons from "@/components/editorial/ShareButtons";
import NewsletterWidget from "@/components/editorial/NewsletterWidget";
import Paywall from "@/components/editorial/Paywall";
import ArticleCard from "@/components/editorial/ArticleCard";
import TrendingSection from "@/components/editorial/TrendingSection";
import { getArticleBySlug, getRelatedArticles, TRENDING_ARTICLES } from "@/lib/mock-data";
import { SITE_NAME, SITE_URL, CATEGORY_COLORS } from "@/lib/constants";
import { formatDate, formatNumber } from "@/lib/utils";

interface ArticlePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: "Artigo não encontrado" };

  const seo = article.seo;
  return {
    title: seo?.metaTitle || article.title,
    description: seo?.metaDescription || article.excerpt,
    openGraph: {
      title: seo?.ogTitle || article.title,
      description: seo?.ogDescription || article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      images: seo?.ogImage
        ? [{ url: seo.ogImage }]
        : article.coverImage
        ? [{ url: article.coverImage, width: 1200, height: 630, alt: article.title }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: article.coverImage ? [article.coverImage] : [],
    },
  };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = getRelatedArticles(article, 3);
  const isPremium = article.tier === "premium";
  const isLimited = article.tier === "limited";
  const articleUrl = `${SITE_URL}/noticia/${article.slug}`;
  const categoryColor = CATEGORY_COLORS[article.category.slug] || "var(--accent-red)";

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage ? [article.coverImage] : [],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Person",
      name: article.author.name,
      url: `${SITE_URL}/autor/${article.author.slug}`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />

      <div className="bg-[var(--bg-primary)]">
        {/* ─── Article Header ─────────────────── */}
        <header className="container-article pt-8 pb-0">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[var(--text-muted)] font-sans mb-6">
            <Link href="/" className="hover:text-[var(--text-secondary)] transition-colors">Início</Link>
            <span>/</span>
            <Link
              href={`/${article.category.slug}`}
              className="hover:text-[var(--text-secondary)] transition-colors"
              style={{ color: categoryColor }}
            >
              {article.category.name}
            </Link>
          </nav>

          {/* Category + breaking */}
          <div className="flex items-center gap-3 mb-5">
            <Link
              href={`/${article.category.slug}`}
              className="label-uppercase text-[0.7rem] px-2.5 py-1 text-white rounded-sm"
              style={{ backgroundColor: categoryColor }}
            >
              {article.category.name}
            </Link>
            {article.breaking && (
              <span className="badge-live text-xs font-sans font-semibold text-[var(--accent-red)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-red)] inline-block mr-1.5 animate-pulse" />
                Urgente
              </span>
            )}
            {isPremium && (
              <span className="label-uppercase text-[0.65rem] px-2 py-1 bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] rounded-sm border border-[var(--accent-gold)]/30">
                Atlantic+
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="headline-xl text-[var(--text-primary)] mb-4 text-balance leading-[1.05]">
            {article.title}
          </h1>

          {/* Subtitle */}
          {article.subtitle && (
            <p className="font-serif text-xl sm:text-2xl text-[var(--text-secondary)] leading-relaxed mb-6 font-light">
              {article.subtitle}
            </p>
          )}

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4 border-y border-[var(--border-primary)] mb-6">
            <div className="flex items-center gap-2.5">
              {article.author.avatar && (
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                />
              )}
              <div>
                <Link
                  href={`/autor/${article.author.slug}`}
                  className="font-sans font-semibold text-sm text-[var(--text-primary)] hover:text-[var(--accent-red)] transition-colors block leading-tight"
                >
                  {article.author.name}
                </Link>
              </div>
            </div>
            <span className="h-4 w-px bg-[var(--border-primary)] hidden sm:block" />
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-sans">
              <Calendar size={12} />
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt!)}
              </time>
            </div>
            {article.readingTime && (
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-sans">
                <Clock size={12} />
                <span>{article.readingTime} min de leitura</span>
              </div>
            )}
            {article.viewCount && (
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-sans">
                <Eye size={12} />
                <span>{formatNumber(article.viewCount)} leituras</span>
              </div>
            )}
            <div className="ml-auto">
              <ShareButtons url={articleUrl} title={article.title} />
            </div>
          </div>
        </header>

        {/* ─── Cover Image ────────────────────── */}
        {article.coverImage && (
          <div className="container-article mb-8">
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-[var(--bg-secondary)]">
                <Image
                  src={article.coverImage}
                  alt={article.coverImageAlt || article.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 720px) 100vw, 720px"
                />
              </div>
              {article.coverImageCaption && (
                <figcaption className="text-center text-xs text-[var(--text-muted)] font-sans mt-2">
                  {article.coverImageCaption}
                </figcaption>
              )}
            </figure>
          </div>
        )}

        {/* ─── Article Body ────────────────────── */}
        <article className="container-article">
          {isPremium ? (
            <>
              {/* Show first 2 paragraphs then paywall */}
              <div
                className="article-body"
                dangerouslySetInnerHTML={{
                  __html: article.content.split("</p>").slice(0, 2).join("</p>") + "</p>",
                }}
              />
              <Paywall articleTitle={article.title} />
            </>
          ) : (
            <div
              className="article-body"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          )}

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-10 pt-6 border-t border-[var(--border-primary)]">
              <Tag size={13} className="text-[var(--text-muted)]" />
              {article.tags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/busca?tag=${tag.slug}`}
                  className="px-3 py-1 bg-[var(--bg-secondary)] hover:bg-[var(--border-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-sans rounded-full transition-colors"
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          )}

          {/* Share row bottom */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[var(--border-primary)]">
            <div>
              <p className="text-xs text-[var(--text-muted)] font-sans mb-1">Por</p>
              <Link href={`/autor/${article.author.slug}`} className="font-sans font-semibold text-sm text-[var(--text-primary)] hover:text-[var(--accent-red)] transition-colors">
                {article.author.name}
              </Link>
            </div>
            <ShareButtons url={articleUrl} title={article.title} />
          </div>
        </article>

        {/* ─── Newsletter ──────────────────────── */}
        <div className="container-article mt-10">
          <NewsletterWidget variant="inline" />
        </div>

        {/* ─── Related + Sidebar ───────────────── */}
        <div className="container-editorial mt-12 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Related articles */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between pb-3 mb-6 border-b-2 border-[var(--accent-red)]">
                <h2 className="label-uppercase text-[var(--text-primary)] text-xs tracking-[0.12em]">
                  Leia também
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map((a) => (
                  <ArticleCard key={a.id} article={a} variant="default" />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <TrendingSection articles={TRENDING_ARTICLES} />
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

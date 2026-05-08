import Link from "next/link";
import Image from "next/image";
import { Lock } from "lucide-react";
import type { Article } from "@/types";
import { formatPublishedDate, cn } from "@/lib/utils";
import { CATEGORY_COLORS } from "@/lib/constants";

interface ArticleCardProps {
  article: Article;
  variant?: "default" | "horizontal" | "compact" | "featured" | "hero";
  priority?: boolean;
  className?: string;
  showExcerpt?: boolean;
  showAuthor?: boolean;
}

export default function ArticleCard({
  article,
  variant = "default",
  priority = false,
  className,
  showExcerpt = false,
  showAuthor = true,
}: ArticleCardProps) {
  const categoryColor = CATEGORY_COLORS[article.category.slug] || "var(--accent-red)";
  const articleUrl = `/noticia/${article.slug}`;
  const isPremium = article.tier === "premium";

  // ─── Hero variant ───────────────────────
  if (variant === "hero") {
    return (
      <article className={cn("relative group overflow-hidden", className)}>
        <Link href={articleUrl} className="block">
          {/* Image */}
          <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-secondary)]">
            {article.coverImage && (
              <Image
                src={article.coverImage}
                alt={article.coverImageAlt || article.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                priority={priority}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 65vw, 780px"
              />
            )}
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Content over image */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="label-uppercase text-white px-2 py-0.5 text-[0.6rem]"
                  style={{ backgroundColor: categoryColor }}
                >
                  {article.category.name}
                </span>
                {article.breaking && (
                  <span className="badge-live text-white text-[0.6rem]">
                    <span className="w-1.5 h-1.5 rounded-full bg-white inline-block mr-1 animate-pulse" />
                    Urgente
                  </span>
                )}
              </div>
              <h2 className="headline-lg text-white text-balance mb-3 group-hover:text-white/90 transition-colors">
                {article.title}
              </h2>
              {article.subtitle && (
                <p className="text-white/75 font-sans text-sm sm:text-base leading-relaxed line-clamp-2 mb-4">
                  {article.subtitle}
                </p>
              )}
              <div className="flex items-center gap-3 text-white/60 text-xs font-sans">
                <span className="font-medium text-white/80">{article.author.name}</span>
                <span>·</span>
                <span>{formatPublishedDate(article.publishedAt!)}</span>
                {article.readingTime && (
                  <>
                    <span>·</span>
                    <span>{article.readingTime} min</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // ─── Featured variant ────────────────────
  if (variant === "featured") {
    return (
      <article className={cn("group", className)}>
        <Link href={articleUrl} className="block">
          <div className="relative aspect-[3/2] overflow-hidden bg-[var(--bg-secondary)] rounded-sm mb-4">
            {article.coverImage && (
              <Image
                src={article.coverImage}
                alt={article.coverImageAlt || article.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                priority={priority}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
            {isPremium && (
              <div className="absolute top-3 right-3 bg-[var(--accent-gold)] text-white px-2 py-0.5 label-uppercase text-[0.55rem] rounded-sm flex items-center gap-1">
                <Lock size={8} />
                Atlantic+
              </div>
            )}
          </div>
          <span className="label-uppercase text-xs mb-2 block" style={{ color: categoryColor }}>
            {article.category.name}
          </span>
          <h3 className="headline-sm text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-red)] transition-colors line-clamp-3 text-balance">
            {article.title}
          </h3>
          {showExcerpt && article.excerpt && (
            <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed line-clamp-2 mb-3">
              {article.excerpt}
            </p>
          )}
        </Link>
        {showAuthor && (
          <div className="flex items-center gap-2 mt-3 text-xs text-[var(--text-muted)] font-sans">
            <span className="font-medium text-[var(--text-tertiary)]">{article.author.name}</span>
            <span>·</span>
            <span>{formatPublishedDate(article.publishedAt!)}</span>
          </div>
        )}
      </article>
    );
  }

  // ─── Horizontal variant ──────────────────
  if (variant === "horizontal") {
    return (
      <article className={cn("group flex gap-4", className)}>
        <Link href={articleUrl} className="relative w-28 sm:w-36 aspect-[4/3] shrink-0 overflow-hidden bg-[var(--bg-secondary)] rounded-sm">
          {article.coverImage && (
            <Image
              src={article.coverImage}
              alt={article.coverImageAlt || article.title}
              fill
              className="object-cover transition-transform duration-400 group-hover:scale-[1.04]"
              sizes="160px"
            />
          )}
        </Link>
        <div className="flex-1 min-w-0 py-0.5">
          <span className="label-uppercase text-[0.6rem] mb-1.5 block" style={{ color: categoryColor }}>
            {article.category.name}
          </span>
          <Link href={articleUrl}>
            <h3 className="font-display font-semibold text-[var(--text-primary)] leading-snug text-base group-hover:text-[var(--accent-red)] transition-colors line-clamp-3 mb-2">
              {article.title}
            </h3>
          </Link>
          <div className="flex items-center gap-2 text-[0.7rem] text-[var(--text-muted)] font-sans">
            <span>{article.author.name}</span>
            <span>·</span>
            <span>{formatPublishedDate(article.publishedAt!)}</span>
          </div>
        </div>
      </article>
    );
  }

  // ─── Compact variant ─────────────────────
  if (variant === "compact") {
    return (
      <article className={cn("group flex items-start gap-3 py-3", className)}>
        <Link href={articleUrl} className="flex-1 min-w-0">
          <span className="label-uppercase text-[0.6rem] mb-1 block" style={{ color: categoryColor }}>
            {article.category.name}
          </span>
          <h3 className="font-display font-semibold text-sm text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-red)] transition-colors line-clamp-2">
            {article.title}
          </h3>
          <span className="text-[0.7rem] text-[var(--text-muted)] font-sans mt-1 block">
            {formatPublishedDate(article.publishedAt!)}
          </span>
        </Link>
        {article.coverImage && (
          <Link href={articleUrl} className="relative w-16 h-14 shrink-0 overflow-hidden bg-[var(--bg-secondary)] rounded-sm">
            <Image
              src={article.coverImage}
              alt={article.coverImageAlt || article.title}
              fill
              className="object-cover"
              sizes="64px"
            />
          </Link>
        )}
      </article>
    );
  }

  // ─── Default variant ─────────────────────
  return (
    <article className={cn("group", className)}>
      {article.coverImage && (
        <Link href={articleUrl} className="block relative aspect-[3/2] overflow-hidden bg-[var(--bg-secondary)] rounded-sm mb-4">
          <Image
            src={article.coverImage}
            alt={article.coverImageAlt || article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {isPremium && (
            <div className="absolute top-2.5 right-2.5 bg-[var(--accent-gold)] text-white px-2 py-0.5 label-uppercase text-[0.55rem] rounded-sm flex items-center gap-1">
              <Lock size={8} />
              Atlantic+
            </div>
          )}
        </Link>
      )}
      <span className="label-uppercase text-[0.65rem] mb-2 block" style={{ color: categoryColor }}>
        {article.category.name}
      </span>
      <Link href={articleUrl}>
        <h3 className="headline-sm text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-red)] transition-colors line-clamp-3 leading-snug">
          {article.title}
        </h3>
      </Link>
      {showExcerpt && article.excerpt && (
        <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed line-clamp-2 mb-3">
          {article.excerpt}
        </p>
      )}
      {showAuthor && (
        <div className="flex items-center gap-2 mt-3 text-xs text-[var(--text-muted)] font-sans">
          <span className="font-medium text-[var(--text-tertiary)]">{article.author.name}</span>
          <span>·</span>
          <span>{formatPublishedDate(article.publishedAt!)}</span>
          {article.readingTime && (
            <>
              <span>·</span>
              <span>{article.readingTime} min</span>
            </>
          )}
        </div>
      )}
    </article>
  );
}

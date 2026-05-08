import Link from "next/link";
import { TrendingUp } from "lucide-react";
import type { Article } from "@/types";
import { formatPublishedDate } from "@/lib/utils";
import { CATEGORY_COLORS } from "@/lib/constants";

interface TrendingSectionProps {
  articles: Article[];
  className?: string;
}

export default function TrendingSection({ articles, className }: TrendingSectionProps) {
  return (
    <aside className={className}>
      <div className="section-header">
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className="text-[var(--accent-red)]" />
          <span className="label-uppercase text-[var(--text-primary)]">Mais lidas</span>
        </div>
      </div>
      <ol className="space-y-0">
        {articles.map((article, index) => {
          const color = CATEGORY_COLORS[article.category.slug] || "var(--accent-red)";
          return (
            <li
              key={article.id}
              className="flex items-start gap-4 py-4 border-b border-[var(--border-primary)] last:border-0 group"
            >
              <span
                className="font-display font-bold text-3xl leading-none shrink-0 w-7 text-right"
                style={{ color: index === 0 ? "var(--accent-red)" : "var(--border-primary)" }}
              >
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <span className="label-uppercase text-[0.6rem] block mb-1" style={{ color }}>
                  {article.category.name}
                </span>
                <Link href={`/noticia/${article.slug}`}>
                  <h4 className="font-display font-semibold text-[var(--text-primary)] text-sm leading-snug group-hover:text-[var(--accent-red)] transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                </Link>
                <span className="text-[0.7rem] text-[var(--text-muted)] font-sans mt-1 block">
                  {formatPublishedDate(article.publishedAt!)}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

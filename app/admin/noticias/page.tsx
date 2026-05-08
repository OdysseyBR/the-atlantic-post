import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Plus, Search, Filter, Eye, Edit, Trash2,
  Clock, CheckCircle, AlertCircle, Archive
} from "lucide-react";
import { MOCK_ARTICLES } from "@/lib/mock-data";
import { formatDateTime, formatNumber } from "@/lib/utils";
import { STATUS_LABELS, CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = { title: "Notícias | Admin" };

interface Props {
  searchParams: { status?: string; categoria?: string; q?: string; page?: string };
}

export default function NoticiasAdminPage({ searchParams }: Props) {
  const { status, categoria, q } = searchParams;

  let articles = [...MOCK_ARTICLES];
  if (status) articles = articles.filter((a) => a.status === status);
  if (categoria) articles = articles.filter((a) => a.category.slug === categoria);
  if (q) articles = articles.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()));

  const counts = {
    all: MOCK_ARTICLES.length,
    published: MOCK_ARTICLES.filter((a) => a.status === "published").length,
    draft: MOCK_ARTICLES.filter((a) => a.status === "draft").length,
    review: MOCK_ARTICLES.filter((a) => a.status === "review").length,
    scheduled: MOCK_ARTICLES.filter((a) => a.status === "scheduled").length,
  };

  const statusTabs = [
    { key: undefined, label: "Todas", count: counts.all, icon: null },
    { key: "published", label: "Publicadas", count: counts.published, icon: CheckCircle },
    { key: "draft", label: "Rascunhos", count: counts.draft, icon: AlertCircle },
    { key: "review", label: "Em Revisão", count: counts.review, icon: Clock },
    { key: "scheduled", label: "Agendadas", count: counts.scheduled, icon: Clock },
    { key: "archived", label: "Arquivadas", count: 0, icon: Archive },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">Notícias</h1>
          <p className="text-sm text-[var(--text-muted)] font-sans mt-1">
            {articles.length} {articles.length === 1 ? "reportagem" : "reportagens"}
          </p>
        </div>
        <Link href="/admin/noticias/nova" className="btn-primary gap-2">
          <Plus size={15} />
          Nova Notícia
        </Link>
      </div>

      {/* Filters bar */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
        {/* Status tabs */}
        <div className="flex items-center gap-0 border-b border-[var(--border-primary)] overflow-x-auto">
          {statusTabs.map((tab) => {
            const isActive = status === tab.key || (!status && !tab.key);
            const Icon = tab.icon;
            const href = tab.key
              ? `/admin/noticias?status=${tab.key}`
              : "/admin/noticias";
            return (
              <Link
                key={tab.label}
                href={href}
                className={`flex items-center gap-1.5 px-4 py-3 text-xs font-sans font-medium whitespace-nowrap border-b-2 transition-colors ${
                  isActive
                    ? "border-[var(--accent-red)] text-[var(--accent-red)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {Icon && <Icon size={11} />}
                {tab.label}
                <span className={`px-1.5 py-0.5 rounded-full text-[0.6rem] font-bold ${isActive ? "bg-[var(--accent-red)]/10 text-[var(--accent-red)]" : "bg-[var(--bg-secondary)] text-[var(--text-muted)]"}`}>
                  {tab.count}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Search + filter row */}
        <div className="flex items-center gap-3 px-4 py-3">
          <form className="flex items-center gap-2 flex-1 max-w-sm">
            <div className="relative flex-1">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                name="q"
                type="text"
                defaultValue={q}
                placeholder="Buscar notícias..."
                className="input-editorial pl-8 w-full py-2 text-xs"
              />
            </div>
            <button type="submit" className="btn-secondary px-3 py-2 text-xs gap-1.5">
              <Filter size={12} />
              Filtrar
            </button>
          </form>

          <select
            className="input-editorial py-2 text-xs max-w-[140px]"
            defaultValue={categoria || ""}
          >
            <option value="">Todas editorias</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.slug}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Articles table */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-sans">
            <thead>
              <tr className="border-b border-[var(--border-primary)] bg-[var(--bg-secondary)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide w-12">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">Título</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide hidden md:table-cell">Editoria</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide hidden lg:table-cell">Autor</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide hidden xl:table-cell">Visualizações</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide hidden lg:table-cell">Data</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">Status</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-primary)]">
              {articles.map((article) => {
                const statusInfo = STATUS_LABELS[article.status];
                return (
                  <tr key={article.id} className="hover:bg-[var(--bg-secondary)] transition-colors group">
                    <td className="px-5 py-3.5">
                      <input type="checkbox" className="rounded" />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {article.coverImage && (
                          <div className="relative w-12 h-9 shrink-0 overflow-hidden rounded-sm bg-[var(--bg-secondary)] hidden sm:block">
                            <Image src={article.coverImage} alt="" fill className="object-cover" sizes="48px" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <Link
                            href={`/admin/noticias/${article.id}/editar`}
                            className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-red)] transition-colors block truncate max-w-xs"
                          >
                            {article.title}
                          </Link>
                          {article.breaking && (
                            <span className="text-[0.6rem] font-bold uppercase tracking-wide text-[var(--accent-red)]">Urgente</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <span className="text-xs text-[var(--text-secondary)]">{article.category.name}</span>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-xs text-[var(--text-secondary)]">{article.author.name}</span>
                    </td>
                    <td className="px-4 py-3.5 hidden xl:table-cell">
                      <span className="text-xs text-[var(--text-muted)]">{formatNumber(article.viewCount || 0)}</span>
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      <span className="text-xs text-[var(--text-muted)]">
                        {formatDateTime(article.publishedAt || article.createdAt)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2 py-1 rounded-sm text-xs font-medium ${
                        article.status === "published" ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                        : article.status === "draft" ? "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                        : article.status === "review" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
                        : article.status === "scheduled" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
                        : "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400"
                      }`}>
                        {statusInfo?.label || article.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link
                          href={`/noticia/${article.slug}`}
                          target="_blank"
                          className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--border-primary)] rounded-sm transition-colors"
                          title="Visualizar"
                        >
                          <Eye size={13} />
                        </Link>
                        <Link
                          href={`/admin/noticias/${article.id}/editar`}
                          className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--border-primary)] rounded-sm transition-colors"
                          title="Editar"
                        >
                          <Edit size={13} />
                        </Link>
                        <button
                          className="p-1.5 text-[var(--text-muted)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-sm transition-colors"
                          title="Excluir"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {articles.length === 0 && (
            <div className="py-16 text-center">
              <FileTextIcon className="mx-auto mb-3 text-[var(--text-muted)]" />
              <p className="text-[var(--text-muted)] font-sans text-sm">Nenhuma notícia encontrada.</p>
              <Link href="/admin/noticias/nova" className="btn-primary mt-4 inline-flex gap-2">
                <Plus size={14} /> Nova notícia
              </Link>
            </div>
          )}
        </div>

        {/* Pagination */}
        {articles.length > 0 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--border-primary)]">
            <p className="text-xs text-[var(--text-muted)] font-sans">
              Exibindo {articles.length} de {MOCK_ARTICLES.length} notícias
            </p>
            <div className="flex items-center gap-1">
              <button className="px-3 py-1.5 text-xs font-sans border border-[var(--border-primary)] rounded-sm text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] transition-colors disabled:opacity-40" disabled>
                Anterior
              </button>
              <span className="px-3 py-1.5 text-xs font-sans bg-[var(--accent-red)] text-white rounded-sm">1</span>
              <button className="px-3 py-1.5 text-xs font-sans border border-[var(--border-primary)] rounded-sm text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] transition-colors">
                Próximo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function FileTextIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText, Eye, Users, TrendingUp, Plus, ArrowUpRight,
  Clock, CheckCircle, AlertCircle, BarChart3
} from "lucide-react";
import { MOCK_ARTICLES, MOCK_AUTHORS, TRENDING_ARTICLES } from "@/lib/mock-data";
import { formatPublishedDate, formatNumber } from "@/lib/utils";
import { STATUS_LABELS } from "@/lib/constants";

export const metadata: Metadata = { title: "Dashboard | Admin" };

export default function DashboardPage() {
  const published = MOCK_ARTICLES.filter((a) => a.status === "published");
  const totalViews = MOCK_ARTICLES.reduce((s, a) => s + (a.viewCount || 0), 0);

  const stats = [
    {
      label: "Publicadas hoje",
      value: "12",
      change: "+3 vs ontem",
      up: true,
      icon: FileText,
      color: "var(--accent-red)",
    },
    {
      label: "Visualizações hoje",
      value: formatNumber(totalViews),
      change: "+18% vs ontem",
      up: true,
      icon: Eye,
      color: "#7e3af2",
    },
    {
      label: "Novos assinantes",
      value: "47",
      change: "+12 vs semana passada",
      up: true,
      icon: Users,
      color: "#057a55",
    },
    {
      label: "Tempo médio leitura",
      value: "4m 32s",
      change: "-8s vs média",
      up: false,
      icon: TrendingUp,
      color: "#c27803",
    },
  ];

  const recentActivity = MOCK_ARTICLES.slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">
            Dashboard Editorial
          </h1>
          <p className="text-sm text-[var(--text-muted)] font-sans mt-1">
            {new Date().toLocaleDateString("pt-BR", {
              weekday: "long", day: "numeric", month: "long"
            })}
          </p>
        </div>
        <Link href="/admin/noticias/nova" className="btn-primary gap-2">
          <Plus size={15} />
          Nova Notícia
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm p-5">
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-9 h-9 rounded-sm flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <Icon size={16} style={{ color: stat.color }} />
                </div>
                <span className={`text-xs font-sans font-medium flex items-center gap-0.5 ${stat.up ? "text-green-600" : "text-[var(--accent-red)]"}`}>
                  <ArrowUpRight size={11} className={!stat.up ? "rotate-180" : ""} />
                  {stat.change.split(" ")[0]}
                </span>
              </div>
              <p className="font-display font-bold text-3xl text-[var(--text-primary)] mb-1">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--text-muted)] font-sans">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent articles */}
        <div className="lg:col-span-2 bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-primary)]">
            <h2 className="font-sans font-semibold text-sm text-[var(--text-primary)]">
              Últimas publicações
            </h2>
            <Link href="/admin/noticias" className="text-xs text-[var(--accent-red)] font-sans hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="divide-y divide-[var(--border-primary)]">
            {recentActivity.map((article) => {
              const statusInfo = STATUS_LABELS[article.status];
              return (
                <div key={article.id} className="flex items-start gap-4 px-5 py-3.5 hover:bg-[var(--bg-secondary)] transition-colors">
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/admin/noticias/${article.id}/editar`}
                      className="font-sans font-medium text-sm text-[var(--text-primary)] hover:text-[var(--accent-red)] transition-colors line-clamp-1 block"
                    >
                      {article.title}
                    </Link>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-[var(--text-muted)] font-sans">
                        {article.author.name}
                      </span>
                      <span className="text-xs text-[var(--text-muted)] font-sans flex items-center gap-1">
                        <Clock size={10} />
                        {formatPublishedDate(article.publishedAt || article.createdAt)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="flex items-center gap-1 text-xs font-sans text-[var(--text-muted)]">
                      <Eye size={11} />
                      {formatNumber(article.viewCount || 0)}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-sm text-xs font-sans font-medium ${
                        article.status === "published"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : article.status === "draft"
                          ? "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                      }`}
                    >
                      {statusInfo?.label || article.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar: top articles + queue */}
        <div className="space-y-5">
          {/* Top articles */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-primary)] flex items-center gap-2">
              <BarChart3 size={14} className="text-[var(--accent-red)]" />
              <h2 className="font-sans font-semibold text-sm text-[var(--text-primary)]">
                Mais lidas hoje
              </h2>
            </div>
            <div className="divide-y divide-[var(--border-primary)]">
              {TRENDING_ARTICLES.slice(0, 4).map((article, i) => (
                <div key={article.id} className="flex items-center gap-3 px-5 py-3">
                  <span className="font-display font-bold text-xl text-[var(--border-primary)] w-5 text-center shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-sans text-[var(--text-primary)] line-clamp-2 leading-snug">
                      {article.title}
                    </p>
                    <p className="text-[0.65rem] text-[var(--text-muted)] font-sans mt-0.5">
                      {formatNumber(article.viewCount || 0)} leituras
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Queue status */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-primary)]">
              <h2 className="font-sans font-semibold text-sm text-[var(--text-primary)]">
                Fila editorial
              </h2>
            </div>
            <div className="p-5 space-y-3">
              {[
                { icon: AlertCircle, label: "Rascunhos", count: 8, color: "text-gray-500" },
                { icon: Clock, label: "Em revisão", count: 3, color: "text-yellow-600" },
                { icon: CheckCircle, label: "Agendados", count: 5, color: "text-blue-600" },
              ].map(({ icon: Icon, label, count, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon size={14} className={color} />
                    <span className="text-sm font-sans text-[var(--text-secondary)]">{label}</span>
                  </div>
                  <span className="font-display font-bold text-lg text-[var(--text-primary)]">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Authors online */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm p-5">
            <h2 className="font-sans font-semibold text-sm text-[var(--text-primary)] mb-4">
              Redação ativa
            </h2>
            <div className="flex -space-x-2">
              {MOCK_AUTHORS.map((author) => (
                <div
                  key={author.id}
                  title={author.name}
                  className="w-8 h-8 rounded-full border-2 border-[var(--bg-card)] bg-[var(--bg-secondary)] overflow-hidden"
                >
                  {author.avatar && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
                  )}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-[var(--bg-card)] bg-[var(--bg-secondary)] flex items-center justify-center">
                <span className="text-[0.6rem] font-sans font-bold text-[var(--text-muted)]">+2</span>
              </div>
            </div>
            <p className="text-xs text-[var(--text-muted)] font-sans mt-3">
              {MOCK_AUTHORS.length + 2} jornalistas online agora
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

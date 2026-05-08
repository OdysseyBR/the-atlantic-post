"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Save, Eye, Send, ChevronDown,
  Image as ImageIcon, Settings, Hash, Globe
} from "lucide-react";
import { CATEGORIES, MOCK_AUTHORS, MOCK_REGIONS, STATUS_LABELS } from "@/lib/constants";
import { MOCK_TAGS } from "@/lib/mock-data";
import { slugify } from "@/lib/utils";
import toast from "react-hot-toast";

type TabKey = "content" | "seo" | "settings";

export default function NovaNoticiaPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("content");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("draft");
  const [tier, setTier] = useState("public");
  const [categoryId, setCategoryId] = useState("");
  const [regionId, setRegionId] = useState("");
  const [featured, setFeatured] = useState(false);
  const [breaking, setBreaking] = useState(false);
  const [coverImage, setCoverImage] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [saving, setSaving] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slug || slug === slugify(title)) {
      setSlug(slugify(val));
    }
  };

  const handleSave = async (publishStatus?: string) => {
    if (!title.trim()) { toast.error("Título obrigatório."); return; }
    if (!categoryId) { toast.error("Selecione uma editoria."); return; }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    toast.success(publishStatus === "published" ? "Notícia publicada!" : "Rascunho salvo!");
  };

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "content", label: "Conteúdo", icon: <ImageIcon size={13} /> },
    { key: "seo", label: "SEO", icon: <Globe size={13} /> },
    { key: "settings", label: "Configurações", icon: <Settings size={13} /> },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-primary)]">
        <div className="flex items-center gap-3">
          <Link href="/admin/noticias" className="btn-ghost p-2">
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="font-display font-bold text-xl text-[var(--text-primary)]">Nova Notícia</h1>
            <p className="text-xs text-[var(--text-muted)] font-sans mt-0.5">
              {status === "published" ? "✓ Publicada" : `Rascunho — não publicada`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSave()}
            disabled={saving}
            className="btn-secondary gap-2 text-sm"
          >
            <Save size={14} />
            {saving ? "Salvando..." : "Salvar rascunho"}
          </button>
          <button
            onClick={() => toast.success("Pré-visualização em nova aba")}
            className="btn-ghost gap-2 text-sm"
          >
            <Eye size={14} />
            Pré-visualizar
          </button>
          <button
            onClick={() => handleSave("published")}
            disabled={saving}
            className="btn-primary gap-2 text-sm"
          >
            <Send size={14} />
            Publicar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main editor */}
        <div className="lg:col-span-8 space-y-5">
          {/* Tabs */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
            <div className="flex border-b border-[var(--border-primary)]">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-5 py-3 text-xs font-sans font-medium border-b-2 transition-colors ${
                    activeTab === tab.key
                      ? "border-[var(--accent-red)] text-[var(--accent-red)]"
                      : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Content tab */}
            {activeTab === "content" && (
              <div className="p-6 space-y-5">
                {/* Cover image */}
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Imagem de capa
                  </label>
                  {coverImage ? (
                    <div className="relative aspect-[16/9] rounded-sm overflow-hidden bg-[var(--bg-secondary)] group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={coverImage} alt="Capa" className="w-full h-full object-cover" />
                      <button
                        onClick={() => setCoverImage("")}
                        className="absolute top-3 right-3 bg-black/60 text-white px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Remover
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={() => {
                        const url = prompt("URL da imagem:");
                        if (url) setCoverImage(url);
                      }}
                      className="aspect-[16/9] rounded-sm border-2 border-dashed border-[var(--border-primary)] hover:border-[var(--accent-red)] flex flex-col items-center justify-center cursor-pointer transition-colors bg-[var(--bg-secondary)] group"
                    >
                      <ImageIcon size={28} className="text-[var(--text-muted)] mb-2 group-hover:text-[var(--accent-red)] transition-colors" />
                      <p className="text-sm font-sans text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]">
                        Clique para adicionar imagem
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-1">
                        Ou arraste e solte aqui
                      </p>
                    </div>
                  )}
                </div>

                {/* Title */}
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Título <span className="text-[var(--accent-red)]">*</span>
                  </label>
                  <textarea
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Digite o título da notícia..."
                    rows={2}
                    className="w-full bg-transparent text-[var(--text-primary)] font-display font-bold text-2xl leading-tight placeholder:text-[var(--text-muted)] outline-none resize-none border-b border-[var(--border-primary)] pb-3 focus:border-[var(--accent-red)] transition-colors"
                  />
                  <p className="text-xs text-[var(--text-muted)] font-sans mt-1">
                    {title.length} caracteres
                  </p>
                </div>

                {/* Subtitle */}
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Subtítulo / Linha de apoio
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="Linha de apoio opcional..."
                    className="input-editorial w-full"
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Slug (URL)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[var(--text-muted)] font-sans shrink-0">/noticia/</span>
                    <input
                      type="text"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="slug-da-noticia"
                      className="input-editorial flex-1 font-mono text-sm"
                    />
                  </div>
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Resumo / Lead
                  </label>
                  <textarea
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Breve resumo da notícia (aparece nos listagens e redes sociais)..."
                    rows={3}
                    className="input-editorial w-full resize-none"
                  />
                  <p className="text-xs text-[var(--text-muted)] font-sans mt-1">
                    {excerpt.length}/160 — recomendado para SEO
                  </p>
                </div>

                {/* Content editor */}
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Conteúdo <span className="text-[var(--accent-red)]">*</span>
                  </label>
                  {/* Toolbar */}
                  <div className="border border-[var(--border-primary)] rounded-sm overflow-hidden">
                    <div className="flex items-center gap-0.5 px-3 py-2 border-b border-[var(--border-primary)] bg-[var(--bg-secondary)] flex-wrap">
                      {[
                        "H2", "H3", "N", "B", "I", "U", "Link", "Img", "Quote", "—"
                      ].map((tool) => (
                        <button
                          key={tool}
                          type="button"
                          className="px-2 py-1 text-xs font-sans font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)] rounded-sm transition-colors"
                        >
                          {tool}
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Escreva o conteúdo da notícia aqui. Suporta HTML básico..."
                      rows={20}
                      className="w-full bg-[var(--bg-card)] text-[var(--text-primary)] font-serif text-base leading-relaxed p-5 outline-none resize-none placeholder:text-[var(--text-muted)]"
                    />
                    <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--border-primary)] bg-[var(--bg-secondary)]">
                      <span className="text-xs text-[var(--text-muted)] font-sans">
                        {content.split(/\s+/).filter(Boolean).length} palavras
                      </span>
                      <span className="text-xs text-[var(--text-muted)] font-sans">
                        ~{Math.ceil(content.split(/\s+/).filter(Boolean).length / 200)} min de leitura
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SEO tab */}
            {activeTab === "seo" && (
              <div className="p-6 space-y-5">
                <div className="bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-sm p-4 mb-4">
                  <p className="text-xs font-sans text-[var(--text-secondary)] leading-relaxed">
                    Configure como esta notícia aparecerá nos mecanismos de busca e nas redes sociais.
                  </p>
                </div>

                {/* Google preview */}
                <div className="border border-[var(--border-primary)] rounded-sm p-4">
                  <p className="label-uppercase text-[var(--text-muted)] mb-3">Pré-visualização no Google</p>
                  <div className="font-sans">
                    <p className="text-blue-600 text-base hover:underline cursor-pointer truncate">
                      {metaTitle || title || "Título da notícia"}
                    </p>
                    <p className="text-xs text-green-700 mb-1">
                      theatllanticpost.com.br › noticia › {slug || "slug"}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                      {metaDesc || excerpt || "Descrição da notícia para os mecanismos de busca..."}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Meta Título
                  </label>
                  <input
                    type="text"
                    value={metaTitle}
                    onChange={(e) => setMetaTitle(e.target.value)}
                    placeholder={title || "Título para SEO..."}
                    className="input-editorial w-full"
                  />
                  <p className="text-xs mt-1 font-sans" style={{ color: metaTitle.length > 60 ? "var(--accent-red)" : "var(--text-muted)" }}>
                    {metaTitle.length}/60 caracteres {metaTitle.length > 60 && "— muito longo"}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Meta Descrição
                  </label>
                  <textarea
                    value={metaDesc}
                    onChange={(e) => setMetaDesc(e.target.value)}
                    placeholder={excerpt || "Descrição para SEO..."}
                    rows={3}
                    className="input-editorial w-full resize-none"
                  />
                  <p className="text-xs mt-1 font-sans" style={{ color: metaDesc.length > 160 ? "var(--accent-red)" : "var(--text-muted)" }}>
                    {metaDesc.length}/160 caracteres {metaDesc.length > 160 && "— muito longa"}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Imagem Open Graph (compartilhamento)
                  </label>
                  <input
                    type="text"
                    placeholder={coverImage || "URL da imagem OG (1200×630)..."}
                    className="input-editorial w-full"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="noindex" className="rounded" />
                  <label htmlFor="noindex" className="text-sm font-sans text-[var(--text-secondary)]">
                    Não indexar esta página (noindex)
                  </label>
                </div>
              </div>
            )}

            {/* Settings tab */}
            {activeTab === "settings" && (
              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                      Nível de acesso
                    </label>
                    <select
                      value={tier}
                      onChange={(e) => setTier(e.target.value)}
                      className="input-editorial w-full"
                    >
                      <option value="public">Público</option>
                      <option value="limited">Limitado (metered)</option>
                      <option value="premium">Exclusivo Atlantic+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                      Edição Regional
                    </label>
                    <select
                      value={regionId}
                      onChange={(e) => setRegionId(e.target.value)}
                      className="input-editorial w-full"
                    >
                      <option value="">Nacional</option>
                      {MOCK_REGIONS.map((r) => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="rounded"
                    />
                    <span className="text-sm font-sans text-[var(--text-secondary)]">
                      Destacada (featured)
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={breaking}
                      onChange={(e) => setBreaking(e.target.checked)}
                      className="rounded"
                    />
                    <span className="text-sm font-sans text-[var(--text-secondary)] flex items-center gap-1">
                      Urgente (breaking)
                    </span>
                  </label>
                </div>
                <div>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                    Agendar publicação
                  </label>
                  <input type="datetime-local" className="input-editorial w-full" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar settings */}
        <div className="lg:col-span-4 space-y-4">
          {/* Publish box */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-primary)]">
              <h3 className="font-sans font-semibold text-sm text-[var(--text-primary)]">Publicação</h3>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="input-editorial w-full"
                >
                  {Object.entries(STATUS_LABELS).map(([key, val]) => (
                    <option key={key} value={key}>{val.label}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => handleSave("published")}
                disabled={saving}
                className="btn-primary w-full justify-center py-2.5 gap-2"
              >
                <Send size={14} />
                {saving ? "Publicando..." : "Publicar agora"}
              </button>
              <button
                onClick={() => handleSave()}
                disabled={saving}
                className="btn-secondary w-full justify-center py-2 text-sm"
              >
                <Save size={13} />
                Salvar rascunho
              </button>
            </div>
          </div>

          {/* Category */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-primary)]">
              <h3 className="font-sans font-semibold text-sm text-[var(--text-primary)]">Editoria</h3>
            </div>
            <div className="p-5">
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="input-editorial w-full"
              >
                <option value="">Selecionar editoria...</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Author */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-primary)]">
              <h3 className="font-sans font-semibold text-sm text-[var(--text-primary)]">Autor</h3>
            </div>
            <div className="p-5">
              <select className="input-editorial w-full">
                <option value="">Selecionar autor...</option>
                {MOCK_AUTHORS.map((author) => (
                  <option key={author.id} value={author.id}>{author.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-primary)]">
              <h3 className="font-sans font-semibold text-sm text-[var(--text-primary)] flex items-center gap-2">
                <Hash size={13} />
                Tags
              </h3>
            </div>
            <div className="p-5 space-y-2">
              {MOCK_TAGS.map((tag) => (
                <label key={tag.id} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm font-sans text-[var(--text-secondary)]">{tag.name}</span>
                </label>
              ))}
              <input
                type="text"
                placeholder="+ Adicionar tag..."
                className="input-editorial w-full mt-2 text-xs py-2"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Save, Globe, Bell, Shield, Palette, Database } from "lucide-react";
import toast from "react-hot-toast";

type SettingsTab = "geral" | "seo" | "notificacoes" | "seguranca" | "aparencia";

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("geral");
  const [saving, setSaving] = useState(false);

  const tabs: { key: SettingsTab; label: string; icon: typeof Globe }[] = [
    { key: "geral", label: "Geral", icon: Globe },
    { key: "seo", label: "SEO Global", icon: Database },
    { key: "notificacoes", label: "Notificações", icon: Bell },
    { key: "seguranca", label: "Segurança", icon: Shield },
    { key: "aparencia", label: "Aparência", icon: Palette },
  ];

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    setSaving(false);
    toast.success("Configurações salvas!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">Configurações</h1>
        <button onClick={handleSave} disabled={saving} className="btn-primary gap-2">
          <Save size={14} />
          {saving ? "Salvando..." : "Salvar alterações"}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Tab nav */}
        <div className="w-44 shrink-0 space-y-0.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-sm text-sm font-sans font-medium text-left transition-colors ${
                  activeTab === tab.key
                    ? "bg-[var(--accent-red)]/10 text-[var(--accent-red)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon size={14} className={activeTab === tab.key ? "text-[var(--accent-red)]" : "text-[var(--text-muted)]"} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
          {activeTab === "geral" && (
            <div className="p-6 space-y-5">
              <h2 className="font-sans font-semibold text-[var(--text-primary)] text-sm border-b border-[var(--border-primary)] pb-3">
                Informações do Portal
              </h2>
              {[
                { label: "Nome do portal", placeholder: "The Atlantic Post", type: "text" },
                { label: "Slogan", placeholder: "Jornalismo Premium. Informação com Profundidade.", type: "text" },
                { label: "URL do portal", placeholder: "https://theatllanticpost.com.br", type: "url" },
                { label: "Email da redação", placeholder: "redacao@theatllanticpost.com.br", type: "email" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">{field.label}</label>
                  <input type={field.type} placeholder={field.placeholder} defaultValue={field.placeholder} className="input-editorial w-full" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">Descrição do portal</label>
                <textarea
                  rows={3}
                  defaultValue="The Atlantic Post é uma plataforma editorial premium de notícias, análises e reportagens especiais."
                  className="input-editorial w-full resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">Artigos gratuitos por mês (metered paywall)</label>
                <input type="number" defaultValue="5" min="0" max="100" className="input-editorial w-24" />
              </div>
            </div>
          )}

          {activeTab === "seo" && (
            <div className="p-6 space-y-5">
              <h2 className="font-sans font-semibold text-[var(--text-primary)] text-sm border-b border-[var(--border-primary)] pb-3">
                SEO Global
              </h2>
              {[
                { label: "Google Analytics ID", placeholder: "G-XXXXXXXXXX" },
                { label: "Google Tag Manager ID", placeholder: "GTM-XXXXXXX" },
                { label: "Verificação Google Search Console", placeholder: "meta tag de verificação..." },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">{f.label}</label>
                  <input type="text" placeholder={f.placeholder} className="input-editorial w-full font-mono text-sm" />
                </div>
              ))}
              <div className="flex items-center gap-3">
                <input type="checkbox" id="sitemap" defaultChecked className="rounded" />
                <label htmlFor="sitemap" className="text-sm font-sans text-[var(--text-secondary)]">Gerar sitemap.xml automaticamente</label>
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="schema" defaultChecked className="rounded" />
                <label htmlFor="schema" className="text-sm font-sans text-[var(--text-secondary)]">Gerar Schema.org (NewsArticle) automaticamente</label>
              </div>
            </div>
          )}

          {activeTab === "notificacoes" && (
            <div className="p-6 space-y-5">
              <h2 className="font-sans font-semibold text-[var(--text-primary)] text-sm border-b border-[var(--border-primary)] pb-3">
                Notificações
              </h2>
              {[
                { label: "Nova notícia publicada", desc: "Notificar todos os editores" },
                { label: "Artigo para revisão", desc: "Notificar editores responsáveis" },
                { label: "Novo assinante", desc: "Notificar o time de marketing" },
                { label: "Comentários moderação", desc: "Notificar moderadores" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-sans text-[var(--text-primary)]">{item.label}</p>
                    <p className="text-xs text-[var(--text-muted)] font-sans">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-9 h-5 bg-[var(--border-primary)] peer-checked:bg-[var(--accent-red)] rounded-full peer-focus:ring-2 peer-focus:ring-[var(--accent-red)]/20 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:after:translate-x-4" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeTab === "seguranca" && (
            <div className="p-6 space-y-5">
              <h2 className="font-sans font-semibold text-[var(--text-primary)] text-sm border-b border-[var(--border-primary)] pb-3">
                Segurança
              </h2>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-sm p-4">
                <p className="text-xs font-sans text-yellow-800 dark:text-yellow-400">
                  Alterações de segurança entram em vigor imediatamente. Tenha cuidado.
                </p>
              </div>
              {[
                { label: "Força mínima de senha", type: "select", options: ["Fraca", "Média", "Forte", "Muito forte"] },
                { label: "Sessão expira após (horas)", type: "number", placeholder: "24" },
                { label: "Máximo de tentativas de login", type: "number", placeholder: "5" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">{f.label}</label>
                  {f.type === "select" ? (
                    <select className="input-editorial w-full max-w-xs">
                      {f.options?.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={f.type} placeholder={f.placeholder} defaultValue={f.placeholder} className="input-editorial w-32" />
                  )}
                </div>
              ))}
              <div className="flex items-center gap-3">
                <input type="checkbox" id="2fa" className="rounded" />
                <label htmlFor="2fa" className="text-sm font-sans text-[var(--text-secondary)]">Exigir 2FA para administradores</label>
              </div>
            </div>
          )}

          {activeTab === "aparencia" && (
            <div className="p-6 space-y-5">
              <h2 className="font-sans font-semibold text-[var(--text-primary)] text-sm border-b border-[var(--border-primary)] pb-3">
                Aparência
              </h2>
              <div>
                <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-3">Cor de destaque (accent)</label>
                <div className="flex items-center gap-3">
                  {["#C41E3A", "#1a56db", "#057a55", "#7e3af2", "#c27803"].map((color) => (
                    <button
                      key={color}
                      className="w-8 h-8 rounded-full border-2 border-transparent hover:border-[var(--text-primary)] transition-colors"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                  <input type="color" defaultValue="#C41E3A" className="w-8 h-8 rounded cursor-pointer border-0" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">Tema padrão</label>
                <div className="flex gap-3">
                  {["Claro", "Escuro", "Sistema"].map((t) => (
                    <label key={t} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="theme" defaultChecked={t === "Claro"} />
                      <span className="text-sm font-sans text-[var(--text-secondary)]">{t}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-sans font-medium text-[var(--text-secondary)] mb-2">Artigos por página (homepage)</label>
                <input type="number" defaultValue="12" min="6" max="48" className="input-editorial w-24" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

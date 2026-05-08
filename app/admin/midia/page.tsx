"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, Search, Grid, List, Trash2, Download, Copy, Check } from "lucide-react";
import toast from "react-hot-toast";

const MOCK_MEDIA = [
  { id: "1", url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop", name: "banco-central.jpg", size: "142KB", width: 1200, height: 630, createdAt: "2024-07-10" },
  { id: "2", url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop", name: "congresso.jpg", size: "198KB", width: 1200, height: 800, createdAt: "2024-07-10" },
  { id: "3", url: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&h=300&fit=crop", name: "ia-tecnologia.jpg", size: "88KB", width: 1200, height: 630, createdAt: "2024-07-09" },
  { id: "4", url: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=300&fit=crop", name: "energia-solar.jpg", size: "215KB", width: 1920, height: 1080, createdAt: "2024-07-09" },
  { id: "5", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop", name: "inovacao.jpg", size: "176KB", width: 1200, height: 800, createdAt: "2024-07-08" },
  { id: "6", url: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=300&fit=crop", name: "cinema.jpg", size: "234KB", width: 1600, height: 900, createdAt: "2024-07-08" },
  { id: "7", url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop", name: "impostos.jpg", size: "92KB", width: 1200, height: 630, createdAt: "2024-07-07" },
  { id: "8", url: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&h=300&fit=crop", name: "eleicoes.jpg", size: "158KB", width: 1200, height: 800, createdAt: "2024-07-07" },
];

export default function MidiaPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const toggleSelect = (id: string) => {
    setSelected((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  const copyUrl = async (url: string, id: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("URL copiada!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">Biblioteca de Mídia</h1>
          <p className="text-sm text-[var(--text-muted)] font-sans mt-1">{MOCK_MEDIA.length} arquivos</p>
        </div>
        <button className="btn-primary gap-2">
          <Upload size={14} />
          Fazer upload
        </button>
      </div>

      {/* Upload zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); toast.success("Arquivo recebido!"); }}
        className={`border-2 border-dashed rounded-sm p-8 text-center transition-colors cursor-pointer ${
          dragging
            ? "border-[var(--accent-red)] bg-[var(--accent-red)]/5"
            : "border-[var(--border-primary)] hover:border-[var(--text-muted)] bg-[var(--bg-card)]"
        }`}
      >
        <Upload size={24} className="mx-auto mb-2 text-[var(--text-muted)]" />
        <p className="font-sans text-sm text-[var(--text-secondary)] mb-1">
          Arraste arquivos aqui ou <span className="text-[var(--accent-red)] font-medium">clique para selecionar</span>
        </p>
        <p className="text-xs text-[var(--text-muted)] font-sans">JPG, PNG, WEBP, GIF — máximo 10MB</p>
      </div>

      {/* Toolbar */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm px-4 py-3 flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input type="text" placeholder="Buscar arquivos..." className="input-editorial pl-8 w-full text-xs py-2" />
        </div>
        <select className="input-editorial text-xs py-2 max-w-[130px]">
          <option>Todos os tipos</option>
          <option>Imagens</option>
          <option>Vídeos</option>
          <option>Documentos</option>
        </select>
        <div className="ml-auto flex items-center gap-1">
          {selected.length > 0 && (
            <button
              onClick={() => { setSelected([]); toast.success(`${selected.length} arquivo(s) excluído(s)`); }}
              className="btn-ghost gap-1.5 text-xs text-red-500 hover:bg-red-50"
            >
              <Trash2 size={12} />
              Excluir ({selected.length})
            </button>
          )}
          <button onClick={() => setViewMode("grid")} className={`p-2 rounded-sm transition-colors ${viewMode === "grid" ? "bg-[var(--bg-secondary)] text-[var(--text-primary)]" : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"}`}>
            <Grid size={15} />
          </button>
          <button onClick={() => setViewMode("list")} className={`p-2 rounded-sm transition-colors ${viewMode === "list" ? "bg-[var(--bg-secondary)] text-[var(--text-primary)]" : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"}`}>
            <List size={15} />
          </button>
        </div>
      </div>

      {/* Grid view */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {MOCK_MEDIA.map((file) => (
            <div
              key={file.id}
              onClick={() => toggleSelect(file.id)}
              className={`relative group rounded-sm overflow-hidden border-2 cursor-pointer transition-all ${
                selected.includes(file.id)
                  ? "border-[var(--accent-red)]"
                  : "border-[var(--border-primary)] hover:border-[var(--text-muted)]"
              }`}
            >
              <div className="aspect-square bg-[var(--bg-secondary)] relative">
                <Image src={file.url} alt={file.name} fill className="object-cover" sizes="200px" />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end justify-end p-2">
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => { e.stopPropagation(); copyUrl(file.url, file.id); }}
                    className="w-7 h-7 bg-white rounded-sm flex items-center justify-center text-gray-700 hover:bg-gray-100"
                    title="Copiar URL"
                  >
                    {copiedId === file.id ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                  </button>
                </div>
              </div>
              {selected.includes(file.id) && (
                <div className="absolute top-2 left-2 w-5 h-5 bg-[var(--accent-red)] rounded-sm flex items-center justify-center">
                  <Check size={11} className="text-white" />
                </div>
              )}
              <div className="bg-[var(--bg-card)] px-2 py-1.5">
                <p className="text-xs font-sans text-[var(--text-primary)] truncate">{file.name}</p>
                <p className="text-[0.65rem] text-[var(--text-muted)] font-sans">{file.size} · {file.width}×{file.height}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List view */}
      {viewMode === "list" && (
        <div className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm overflow-hidden">
          <table className="w-full text-sm font-sans">
            <thead>
              <tr className="border-b border-[var(--border-primary)] bg-[var(--bg-secondary)]">
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] w-8"><input type="checkbox" /></th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)]">Arquivo</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] hidden md:table-cell">Dimensões</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] hidden lg:table-cell">Tamanho</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[var(--text-muted)] hidden lg:table-cell">Data</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-[var(--text-muted)]">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-primary)]">
              {MOCK_MEDIA.map((file) => (
                <tr key={file.id} className="hover:bg-[var(--bg-secondary)] transition-colors group">
                  <td className="px-4 py-3"><input type="checkbox" checked={selected.includes(file.id)} onChange={() => toggleSelect(file.id)} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-sm overflow-hidden bg-[var(--bg-secondary)] shrink-0">
                        <Image src={file.url} alt={file.name} fill className="object-cover" sizes="40px" />
                      </div>
                      <span className="text-xs text-[var(--text-primary)] font-medium">{file.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-xs text-[var(--text-muted)]">{file.width}×{file.height}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-xs text-[var(--text-muted)]">{file.size}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-xs text-[var(--text-muted)]">{file.createdAt}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => copyUrl(file.url, file.id)} className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-sm hover:bg-[var(--border-primary)] transition-colors">
                        {copiedId === file.id ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
                      </button>
                      <button className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-sm hover:bg-[var(--border-primary)] transition-colors">
                        <Download size={13} />
                      </button>
                      <button className="p-1.5 text-[var(--text-muted)] hover:text-red-500 rounded-sm hover:bg-red-50 transition-colors">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

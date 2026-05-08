import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus, Edit, Twitter, Mail } from "lucide-react";
import { MOCK_AUTHORS } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Autores | Admin" };

const ROLE_LABELS: Record<string, string> = {
  admin: "Administrador",
  editor: "Editor",
  reporter: "Repórter",
  reader: "Leitor",
};

export default function AutoresPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">Autores</h1>
          <p className="text-sm text-[var(--text-muted)] font-sans mt-1">{MOCK_AUTHORS.length} jornalistas</p>
        </div>
        <button className="btn-primary gap-2">
          <Plus size={14} />
          Novo Autor
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {MOCK_AUTHORS.map((author) => (
          <div key={author.id} className="bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm p-5 hover:shadow-[var(--shadow-sm)] transition-shadow group">
            <div className="flex items-start gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[var(--bg-secondary)] shrink-0">
                {author.avatar && (
                  <Image src={author.avatar} alt={author.name} fill className="object-cover" sizes="56px" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-sans font-semibold text-[var(--text-primary)] text-sm">{author.name}</h3>
                    <span className="text-xs font-sans text-[var(--text-muted)] mt-0.5 block">{ROLE_LABELS[author.role]}</span>
                  </div>
                  <button className="btn-ghost p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit size={13} />
                  </button>
                </div>
                {author.bio && (
                  <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed mt-2 line-clamp-2">
                    {author.bio}
                  </p>
                )}
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-xs text-[var(--text-muted)] font-sans">
                    {author._count?.articles} artigos
                  </span>
                  {author.twitter && (
                    <a href={`https://twitter.com/${author.twitter.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[#1DA1F2] transition-colors">
                      <Twitter size={12} />
                    </a>
                  )}
                  <a href={`mailto:${author.email}`} className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
                    <Mail size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

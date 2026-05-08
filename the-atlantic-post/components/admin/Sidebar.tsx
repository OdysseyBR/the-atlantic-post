"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FileText, Image, Users, Tag, Settings,
  ChevronRight, ExternalLink, LogOut, Folder
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Notícias",
    href: "/admin/noticias",
    icon: FileText,
    children: [
      { label: "Todas as notícias", href: "/admin/noticias" },
      { label: "Nova notícia", href: "/admin/noticias/nova" },
      { label: "Rascunhos", href: "/admin/noticias?status=draft" },
      { label: "Em revisão", href: "/admin/noticias?status=review" },
    ],
  },
  {
    label: "Mídia",
    href: "/admin/midia",
    icon: Image,
  },
  {
    label: "Autores",
    href: "/admin/autores",
    icon: Users,
  },
  {
    label: "Categorias",
    href: "/admin/categorias",
    icon: Folder,
  },
  {
    label: "Tags",
    href: "/admin/tags",
    icon: Tag,
  },
  {
    label: "Configurações",
    href: "/admin/configuracoes",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== "/admin/dashboard" && pathname.startsWith(href));

  return (
    <aside className="w-60 shrink-0 bg-[var(--bg-card)] border-r border-[var(--border-primary)] min-h-screen flex flex-col">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-[var(--border-primary)]">
        <Link href="/admin/dashboard">
          <span className="font-display font-bold text-lg text-[var(--text-primary)] leading-tight block">
            The Atlantic Post
          </span>
          <span className="label-uppercase text-[0.55rem] text-[var(--text-muted)] mt-0.5 block">
            Painel Editorial
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <div className="space-y-0.5 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-sans font-medium transition-colors group",
                    active
                      ? "bg-[var(--accent-red)]/10 text-[var(--accent-red)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <Icon size={16} className={cn(active ? "text-[var(--accent-red)]" : "text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]")} />
                  <span className="flex-1">{item.label}</span>
                  {item.children && (
                    <ChevronRight size={12} className="opacity-40" />
                  )}
                </Link>

                {/* Sub-items */}
                {item.children && active && (
                  <div className="ml-6 mt-0.5 space-y-0.5 pl-3 border-l border-[var(--border-primary)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "block px-3 py-2 text-xs font-sans transition-colors rounded-sm",
                          pathname === child.href
                            ? "text-[var(--accent-red)] font-medium"
                            : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="mx-3 my-4 border-t border-[var(--border-primary)]" />

        {/* Quick links */}
        <div className="px-3 space-y-0.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2 rounded-sm text-xs font-sans text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] transition-colors"
          >
            <ExternalLink size={14} />
            Ver o portal
          </Link>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[var(--border-primary)]">
        <button
          onClick={() => signOut({ callbackUrl: "/auth/login" })}
          className="flex items-center gap-2.5 w-full px-3 py-2 text-xs font-sans text-[var(--text-muted)] hover:text-[var(--accent-red)] hover:bg-[var(--bg-secondary)] rounded-sm transition-colors"
        >
          <LogOut size={14} />
          Sair
        </button>
      </div>
    </aside>
  );
}

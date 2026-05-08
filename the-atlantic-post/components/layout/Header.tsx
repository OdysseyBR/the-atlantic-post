"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Search, Sun, Moon, User, Menu, X, ChevronDown } from "lucide-react";
import { MAIN_NAV } from "@/lib/constants";
import { cn } from "@/lib/utils";
import SearchOverlay from "./SearchOverlay";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setActiveMenu(null);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      {/* Breaking News Bar */}
      <div className="bg-[var(--accent-red)] text-white text-xs font-sans font-medium py-2 overflow-hidden">
        <div className="flex items-center gap-3 container-editorial">
          <span className="label-uppercase shrink-0 opacity-90 tracking-widest">
            Urgente
          </span>
          <div className="overflow-hidden flex-1 relative">
            <div className="ticker-content inline-block">
              Congresso aprova reforma fiscal com placar apertado &nbsp;·&nbsp;
              Banco Central mantém Selic em 10,5% &nbsp;·&nbsp;
              OpenAI lança GPT-5 com novos recursos &nbsp;·&nbsp;
              União Europeia anuncia pacote climático de €100 bilhões
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[var(--bg-card)] border-b border-[var(--border-primary)] shadow-[var(--shadow-sm)] py-3"
            : "bg-[var(--bg-primary)] border-b border-[var(--border-primary)] py-4"
        )}
      >
        <div className="container-editorial">
          <div className="flex items-center justify-between gap-4">
            {/* Left — Hamburger + Nav */}
            <div className="flex items-center gap-2 flex-1 lg:flex-none">
              <button
                onClick={() => setMobileOpen(true)}
                className="btn-ghost lg:hidden p-2"
                aria-label="Abrir menu"
              >
                <Menu size={20} />
              </button>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-0.5" ref={menuRef}>
                {MAIN_NAV.slice(0, 6).map((item) => (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => item.children && setActiveMenu(item.href)}
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-1 px-3 py-2 rounded-sm text-xs font-sans font-semibold tracking-wide uppercase transition-colors duration-150",
                        "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {item.label}
                      {item.children && <ChevronDown size={11} className="opacity-60" />}
                    </Link>

                    {/* Mega dropdown */}
                    {item.children && activeMenu === item.href && (
                      <div className="absolute top-full left-0 mt-1 w-56 bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-sm shadow-[var(--shadow-lg)] py-2 animate-[slideDown_0.15s_ease-out]">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            {/* Center — Logo */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex-shrink-0">
              <div className="flex flex-col items-center">
                <span
                  className="font-display font-bold tracking-tight text-[var(--text-primary)] leading-none select-none"
                  style={{ fontSize: scrolled ? "1.375rem" : "1.625rem", transition: "font-size 0.3s ease" }}
                >
                  The Atlantic Post
                </span>
                <span className="label-uppercase text-[var(--text-tertiary)] mt-0.5 tracking-[0.2em] text-[0.55rem] hidden sm:block">
                  Jornalismo Premium
                </span>
              </div>
            </Link>

            {/* Right — Actions */}
            <div className="flex items-center gap-1 flex-1 justify-end">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="btn-ghost p-2 group"
                aria-label="Pesquisar"
                title="Pesquisar (⌘K)"
              >
                <Search size={18} className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors" />
              </button>

              {/* Theme toggle */}
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="btn-ghost p-2 group"
                  aria-label="Alternar tema"
                >
                  {resolvedTheme === "dark" ? (
                    <Sun size={18} className="text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)] transition-colors" />
                  ) : (
                    <Moon size={18} className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors" />
                  )}
                </button>
              )}

              {/* Login */}
              <Link href="/auth/login" className="btn-ghost p-2 group hidden sm:flex">
                <User size={18} className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors" />
              </Link>

              {/* Subscribe CTA */}
              <Link
                href="/assinar"
                className="btn-primary ml-1 hidden sm:inline-flex text-xs px-4 py-2"
              >
                Assinar
              </Link>
            </div>
          </div>
        </div>

        {/* Category nav strip */}
        <div className={cn(
          "border-t border-[var(--border-primary)] mt-3 pt-2 hidden lg:block transition-all duration-300",
          scrolled && "hidden"
        )}>
          <div className="container-editorial">
            <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide pb-1">
              {MAIN_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="label-uppercase text-[var(--text-tertiary)] hover:text-[var(--accent-red)] transition-colors whitespace-nowrap shrink-0"
                  style={{ fontSize: "0.625rem", letterSpacing: "0.1em" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-80 max-w-[90vw] bg-[var(--bg-card)] shadow-[var(--shadow-lg)] flex flex-col animate-[slideDown_0.2s_ease-out]">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border-primary)]">
              <span className="font-display font-bold text-xl text-[var(--text-primary)]">Menu</span>
              <button onClick={() => setMobileOpen(false)} className="btn-ghost p-1.5">
                <X size={20} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4">
              {MAIN_NAV.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-6 py-3 font-sans font-semibold text-sm text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-red)] transition-colors"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="bg-[var(--bg-secondary)] border-y border-[var(--border-primary)]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-8 py-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="px-6 py-5 border-t border-[var(--border-primary)] space-y-3">
              <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="btn-secondary w-full justify-center text-sm">
                Entrar
              </Link>
              <Link href="/assinar" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center text-sm">
                Assinar Atlantic+
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
}

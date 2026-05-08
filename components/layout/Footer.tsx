import Link from "next/link";
import { Twitter, Instagram, Facebook, Linkedin, Youtube, Mail } from "lucide-react";
import { MAIN_NAV, SOCIAL_LINKS, SITE_NAME } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-primary)] mt-16">
      {/* Newsletter band */}
      <div className="bg-[var(--accent-red)] py-10">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-white text-2xl mb-1">
                Newsletter The Atlantic Post
              </h3>
              <p className="text-white/80 font-sans text-sm">
                As principais histórias do dia, direto no seu e-mail.
              </p>
            </div>
            <form className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="seu@email.com"
                className="flex-1 sm:w-72 px-4 py-2.5 bg-white/10 border border-white/20 rounded-sm text-white placeholder:text-white/50 font-sans text-sm outline-none focus:bg-white/20 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-white text-[var(--accent-red)] font-sans font-semibold text-sm rounded-sm hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                Inscrever-se
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container-editorial py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-display font-bold text-2xl text-[var(--text-primary)]">
                The Atlantic Post
              </span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed max-w-xs">
              Jornalismo premium, investigativo e de profundidade. Comprometidos com a verdade,
              a independência editorial e a qualidade da informação.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-5">
              {[
                { href: SOCIAL_LINKS.twitter, icon: Twitter, label: "Twitter" },
                { href: SOCIAL_LINKS.instagram, icon: Instagram, label: "Instagram" },
                { href: SOCIAL_LINKS.facebook, icon: Facebook, label: "Facebook" },
                { href: SOCIAL_LINKS.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: SOCIAL_LINKS.youtube, icon: Youtube, label: "YouTube" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-sm bg-[var(--bg-card)] border border-[var(--border-primary)] text-[var(--text-tertiary)] hover:text-[var(--accent-red)] hover:border-[var(--accent-red)] transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {MAIN_NAV.slice(0, 4).map((section) => (
            <div key={section.href}>
              <h4 className="label-uppercase text-[var(--text-primary)] mb-4">
                {section.label}
              </h4>
              <ul className="space-y-2">
                {(section.children || []).slice(0, 5).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-red)] transition-colors font-sans"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Regions */}
      <div className="border-t border-[var(--border-primary)]">
        <div className="container-editorial py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <span className="label-uppercase text-[var(--text-muted)] shrink-0">Edições Regionais</span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {[
                { label: "The Atlantic Post | SC", href: "/regiao/sc" },
                { label: "The Atlantic Post | PR", href: "/regiao/pr" },
                { label: "The Atlantic Post | RS", href: "/regiao/rs" },
                { label: "The Atlantic Post | SP", href: "/regiao/sp" },
                { label: "The Atlantic Post | RJ", href: "/regiao/rj" },
              ].map((region) => (
                <Link
                  key={region.href}
                  href={region.href}
                  className="text-xs font-sans text-[var(--text-tertiary)] hover:text-[var(--accent-red)] transition-colors"
                >
                  {region.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--border-primary)] bg-[var(--bg-card)]">
        <div className="container-editorial py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-[var(--text-muted)] font-sans">
              © {currentYear} {SITE_NAME}. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-5">
              {[
                { label: "Política de Privacidade", href: "/privacidade" },
                { label: "Termos de Uso", href: "/termos" },
                { label: "Publicidade", href: "/publicidade" },
                { label: "Redação", href: "/redacao" },
                { label: "Contato", href: "/contato" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors font-sans"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

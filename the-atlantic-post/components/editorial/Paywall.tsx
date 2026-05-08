import Link from "next/link";
import { Lock, Star, Check } from "lucide-react";

interface PaywallProps {
  articleTitle?: string;
}

const BENEFITS = [
  "Acesso ilimitado a todas as reportagens",
  "Newsletters exclusivas da redação",
  "Arquivo completo sem restrições",
  "Experiência sem anúncios",
  "App para leitura offline",
];

export default function Paywall({ articleTitle }: PaywallProps) {
  return (
    <div className="relative mt-8">
      {/* Blurred content indicator */}
      <div className="absolute -top-24 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[var(--bg-primary)] pointer-events-none z-10" />

      {/* Paywall box */}
      <div className="relative z-20 border border-[var(--border-primary)] rounded-sm overflow-hidden">
        {/* Header */}
        <div className="bg-[var(--accent-red)] px-6 sm:px-8 py-5 text-white text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Lock size={16} />
            <span className="label-uppercase tracking-widest text-[0.65rem]">Conteúdo exclusivo Atlantic+</span>
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl">
            Continue lendo esta reportagem
          </h3>
        </div>

        {/* Body */}
        <div className="bg-[var(--bg-card)] px-6 sm:px-8 py-7">
          <div className="max-w-md mx-auto">
            {/* Price */}
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
                ))}
              </div>
              <p className="text-[var(--text-secondary)] font-sans text-sm mb-3">
                Assine o Atlantic+ por apenas
              </p>
              <div className="flex items-baseline justify-center gap-1">
                <span className="font-sans text-lg text-[var(--text-tertiary)]">R$</span>
                <span className="font-display font-bold text-5xl text-[var(--text-primary)]">19</span>
                <span className="font-sans text-lg text-[var(--text-tertiary)]">,90/mês</span>
              </div>
            </div>

            {/* Benefits */}
            <ul className="space-y-2 mb-6">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm font-sans text-[var(--text-secondary)]">
                  <Check size={14} className="text-[var(--accent-red)] shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="space-y-3">
              <Link href="/assinar" className="btn-primary w-full justify-center py-3 text-sm">
                Assinar Atlantic+ agora
              </Link>
              <Link
                href="/auth/login"
                className="btn-secondary w-full justify-center py-3 text-sm"
              >
                Já sou assinante — Entrar
              </Link>
            </div>

            <p className="text-center text-xs text-[var(--text-muted)] font-sans mt-4">
              Cancele quando quiser. Sem taxas ocultas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Check, Star, Zap, Globe } from "lucide-react";
import { SUBSCRIPTION_PLANS, SITE_NAME } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Assinar Atlantic+ | ${SITE_NAME}`,
  description: "Assine o The Atlantic Post e tenha acesso ilimitado ao melhor jornalismo premium.",
};

export default function AssinarPage() {
  const plans = Object.values(SUBSCRIPTION_PLANS).filter((p) => p.id !== "free");

  return (
    <div className="bg-[var(--bg-primary)]">
      {/* Hero */}
      <div className="bg-[var(--accent-red)] text-white py-16 text-center">
        <p className="label-uppercase tracking-widest mb-4 opacity-80">Atlantic+</p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">
          Jornalismo sem fronteiras
        </h1>
        <p className="font-sans text-white/80 text-lg max-w-lg mx-auto">
          Acesso ilimitado ao melhor jornalismo investigativo e de profundidade do Brasil.
        </p>
      </div>

      {/* Plans */}
      <div className="container-editorial py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`border rounded-sm p-7 ${
                plan.id === "atlantic_plus"
                  ? "border-[var(--accent-red)] shadow-[var(--shadow-md)]"
                  : "border-[var(--border-primary)]"
              }`}
            >
              {plan.id === "atlantic_plus" && (
                <div className="bg-[var(--accent-red)] text-white text-center py-1.5 label-uppercase text-[0.6rem] -mx-7 -mt-7 mb-6 rounded-t-sm">
                  Mais popular
                </div>
              )}
              <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-1">
                {plan.name}
              </h2>
              <div className="flex items-baseline gap-1 mb-5">
                <span className="font-display font-bold text-4xl text-[var(--text-primary)]">
                  {formatCurrency(plan.price)}
                </span>
                <span className="text-[var(--text-muted)] font-sans text-sm">/mês</span>
              </div>
              <ul className="space-y-2.5 mb-7">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm font-sans text-[var(--text-secondary)]">
                    <Check size={14} className="text-[var(--accent-red)] shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={`/assinar/checkout?plan=${plan.id}`}
                className={plan.id === "atlantic_plus" ? "btn-primary w-full justify-center py-3" : "btn-secondary w-full justify-center py-3"}
              >
                Assinar {plan.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Trust signals */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[var(--text-muted)] font-sans mb-6">
            Cancele a qualquer momento · Sem taxas ocultas · Pagamento seguro
          </p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {[
              { icon: Star, label: "4.9/5 de satisfação" },
              { icon: Zap, label: "+50.000 assinantes" },
              { icon: Globe, label: "Cobertura nacional" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-[var(--text-tertiary)] font-sans">
                <Icon size={15} className="text-[var(--accent-red)]" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { isValidEmail } from "@/lib/utils";
import toast from "react-hot-toast";

interface NewsletterWidgetProps {
  variant?: "inline" | "sidebar" | "banner";
  className?: string;
}

export default function NewsletterWidget({ variant = "inline", className }: NewsletterWidgetProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      toast.error("Digite um email válido.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setDone(true);
    setLoading(false);
    toast.success("Inscrição confirmada!");
  };

  if (variant === "sidebar") {
    return (
      <div className={`bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-sm p-5 ${className}`}>
        <div className="flex items-center gap-2 mb-3">
          <Mail size={16} className="text-[var(--accent-red)]" />
          <span className="label-uppercase text-[var(--text-primary)]">Newsletter</span>
        </div>
        <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed mb-4">
          As principais notícias do dia no seu email, todas as manhãs.
        </p>
        {done ? (
          <p className="text-sm text-[var(--accent-red)] font-sans font-medium">
            ✓ Você está inscrito!
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="input-editorial w-full text-sm"
              required
            />
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-sm py-2">
              {loading ? "..." : "Inscrever-se"}
            </button>
          </form>
        )}
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <div className={`bg-[var(--accent-red)] rounded-sm p-8 text-center ${className}`}>
        <h3 className="font-display font-bold text-white text-2xl mb-2">
          Informação todos os dias
        </h3>
        <p className="text-white/80 font-sans text-sm mb-5">
          Assine a newsletter gratuita do The Atlantic Post.
        </p>
        {done ? (
          <p className="text-white font-sans font-medium">✓ Obrigado pela inscrição!</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="flex-1 px-4 py-2.5 bg-white/15 border border-white/25 rounded-sm text-white placeholder:text-white/50 font-sans text-sm outline-none focus:bg-white/20"
              required
            />
            <button type="submit" disabled={loading} className="px-5 py-2.5 bg-white text-[var(--accent-red)] font-sans font-semibold text-sm rounded-sm hover:bg-white/90 transition-colors whitespace-nowrap">
              {loading ? "..." : "Inscrever"}
            </button>
          </form>
        )}
      </div>
    );
  }

  // inline
  return (
    <div className={`border border-[var(--border-primary)] rounded-sm p-6 bg-[var(--bg-card)] ${className}`}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-[var(--accent-red)]/10 flex items-center justify-center shrink-0">
          <Mail size={18} className="text-[var(--accent-red)]" />
        </div>
        <div className="flex-1">
          <h4 className="font-sans font-semibold text-[var(--text-primary)] mb-1">
            Newsletter The Atlantic Post
          </h4>
          <p className="text-sm text-[var(--text-secondary)] font-sans mb-4">
            Receba as principais histórias do dia diretamente no seu email.
          </p>
          {done ? (
            <p className="text-sm text-[var(--accent-red)] font-sans font-medium flex items-center gap-2">
              ✓ Inscrição confirmada!
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="input-editorial flex-1 text-sm"
                required
              />
              <button type="submit" disabled={loading} className="btn-primary text-sm px-4 py-2">
                {loading ? "..." : <ArrowRight size={16} />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Twitter, Facebook, Link2, MessageCircle, Check } from "lucide-react";
import { getShareUrls, cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface ShareButtonsProps {
  url: string;
  title: string;
  className?: string;
  variant?: "horizontal" | "vertical";
}

export default function ShareButtons({ url, title, className, variant = "horizontal" }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const shareUrls = getShareUrls(url, title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copiado!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Não foi possível copiar o link.");
    }
  };

  const buttons = [
    {
      label: "Twitter",
      href: shareUrls.twitter,
      icon: Twitter,
      bg: "#1DA1F2",
    },
    {
      label: "WhatsApp",
      href: shareUrls.whatsapp,
      icon: MessageCircle,
      bg: "#25D366",
    },
    {
      label: "Facebook",
      href: shareUrls.facebook,
      icon: Facebook,
      bg: "#1877F2",
    },
  ];

  return (
    <div className={cn("flex items-center gap-2", variant === "vertical" && "flex-col", className)}>
      <span className="label-uppercase text-[var(--text-muted)] mr-1">Compartilhar</span>
      {buttons.map(({ label, href, icon: Icon, bg }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Compartilhar no ${label}`}
          className="w-8 h-8 flex items-center justify-center rounded-sm text-white transition-opacity hover:opacity-85"
          style={{ backgroundColor: bg }}
        >
          <Icon size={14} />
        </a>
      ))}
      <button
        onClick={handleCopy}
        aria-label="Copiar link"
        className={cn(
          "w-8 h-8 flex items-center justify-center rounded-sm border transition-colors",
          copied
            ? "bg-green-500 border-green-500 text-white"
            : "border-[var(--border-primary)] text-[var(--text-tertiary)] hover:border-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
        )}
      >
        {copied ? <Check size={14} /> : <Link2 size={14} />}
      </button>
    </div>
  );
}

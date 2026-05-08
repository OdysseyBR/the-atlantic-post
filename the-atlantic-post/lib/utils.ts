import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { READING_SPEED_WPM } from "./constants";

// ─── Styling ──────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Date formatting ──────────────────────
export function formatDate(date: string | Date, pattern = "dd 'de' MMMM 'de' yyyy"): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, pattern, { locale: ptBR });
}

export function formatDateShort(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "dd/MM/yyyy", { locale: ptBR });
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
}

export function formatRelativeDate(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return formatDistanceToNow(d, { addSuffix: true, locale: ptBR });
}

export function formatPublishedDate(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  if (diffHours < 1) {
    const mins = Math.floor(diffMs / (1000 * 60));
    return `${mins} min atrás`;
  } else if (diffHours < 24) {
    const hours = Math.floor(diffHours);
    return `${hours}h atrás`;
  } else if (diffHours < 48) {
    return "Ontem";
  } else {
    return formatDate(d);
  }
}

// ─── Reading time ─────────────────────────
export function calculateReadingTime(content: string): number {
  const plainText = content.replace(/<[^>]*>/g, "");
  const wordCount = plainText.trim().split(/\s+/).length;
  return Math.ceil(wordCount / READING_SPEED_WPM);
}

export function formatReadingTime(minutes: number): string {
  if (minutes <= 1) return "1 min de leitura";
  return `${minutes} min de leitura`;
}

// ─── String utilities ─────────────────────
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length).trim() + "...";
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

// ─── Number formatting ────────────────────
export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

// ─── URL utilities ────────────────────────
export function getArticleUrl(slug: string): string {
  return `/noticia/${slug}`;
}

export function getCategoryUrl(slug: string): string {
  return `/${slug}`;
}

export function getAuthorUrl(slug: string): string {
  return `/autor/${slug}`;
}

export function getRegionUrl(slug: string): string {
  return `/regiao/${slug}`;
}

export function getSearchUrl(query: string): string {
  return `/busca?q=${encodeURIComponent(query)}`;
}

// ─── Image utilities ──────────────────────
export function getImageUrl(path: string): string {
  if (!path) return "/images/placeholder.jpg";
  if (path.startsWith("http")) return path;
  return path;
}

export function getOgImageUrl(slug: string): string {
  return `${process.env.NEXT_PUBLIC_SITE_URL}/api/og?slug=${slug}`;
}

// ─── Validation ───────────────────────────
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// ─── Share utilities ──────────────────────
export function getShareUrls(url: string, title: string) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
  };
}

// ─── Paywall utilities ────────────────────
export function canAccessArticle(
  tier: string,
  userPlan: string,
  articlesReadThisMonth: number,
  freeLimit: number
): boolean {
  if (tier === "public") return true;
  if (userPlan === "atlantic_plus" || userPlan === "atlantic_pro") return true;
  if (tier === "limited" && articlesReadThisMonth < freeLimit) return true;
  return false;
}

// ─── Array utilities ──────────────────────
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce(
    (result, item) => {
      const groupKey = String(item[key]);
      if (!result[groupKey]) result[groupKey] = [];
      result[groupKey].push(item);
      return result;
    },
    {} as Record<string, T[]>
  );
}

// ─── localStorage wrapper ─────────────────
export function localGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

export function localSet<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

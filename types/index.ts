// ============================================
// THE ATLANTIC POST — Core Types
// ============================================

export type ArticleStatus = "draft" | "review" | "scheduled" | "published" | "archived";
export type ContentTier = "public" | "limited" | "premium";
export type UserRole = "reader" | "reporter" | "editor" | "admin";
export type SubscriptionPlan = "free" | "atlantic_plus" | "atlantic_pro";

// ─── Region ───────────────────────────────
export interface Region {
  id: string;
  name: string;
  slug: string;
  state: string; // SC, PR, RS, etc.
  description?: string;
  active: boolean;
}

// ─── Category ─────────────────────────────
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  color?: string;
  icon?: string;
  parentId?: string;
  parent?: Category;
  children?: Category[];
  _count?: { articles: number };
}

// ─── Tag ──────────────────────────────────
export interface Tag {
  id: string;
  name: string;
  slug: string;
  _count?: { articles: number };
}

// ─── Author ───────────────────────────────
export interface Author {
  id: string;
  name: string;
  slug: string;
  email: string;
  bio?: string;
  avatar?: string;
  role: UserRole;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
  region?: Region;
  _count?: { articles: number };
  createdAt: string;
}

// ─── Article ──────────────────────────────
export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  slug: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  coverImageAlt?: string;
  coverImageCaption?: string;
  status: ArticleStatus;
  tier: ContentTier;
  featured: boolean;
  breaking: boolean;
  // Relations
  author: Author;
  authorId: string;
  category: Category;
  categoryId: string;
  region?: Region;
  regionId?: string;
  tags: Tag[];
  // Timestamps
  publishedAt?: string;
  scheduledFor?: string;
  createdAt: string;
  updatedAt: string;
  // SEO
  seo?: ArticleSEO;
  // Computed
  readingTime?: number;
  viewCount?: number;
}

// ─── Article SEO ──────────────────────────
export interface ArticleSEO {
  id: string;
  metaTitle?: string;
  metaDescription?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
  noIndex: boolean;
  articleId: string;
}

// ─── User / Subscription ──────────────────
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  subscription: SubscriptionPlan;
  subscriptionExpiresAt?: string;
  preferredRegion?: Region;
  savedArticles?: string[];
  createdAt: string;
}

// ─── Newsletter ───────────────────────────
export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  active: boolean;
  regionId?: string;
  createdAt: string;
}

// ─── Media ────────────────────────────────
export interface MediaFile {
  id: string;
  url: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
  folder?: string;
  uploadedById: string;
  createdAt: string;
}

// ─── Analytics ────────────────────────────
export interface ArticleAnalytics {
  articleId: string;
  views: number;
  uniqueViews: number;
  avgReadTime: number;
  completionRate: number;
  shares: number;
  period: "day" | "week" | "month" | "all";
}

export interface DashboardStats {
  totalArticles: number;
  publishedToday: number;
  totalViews: number;
  totalSubscribers: number;
  topArticles: Array<{
    id: string;
    title: string;
    views: number;
    slug: string;
  }>;
}

// ─── API Responses ────────────────────────
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ArticleListResponse {
  articles: Article[];
  pagination: Pagination;
}

// ─── Search ───────────────────────────────
export interface SearchResult {
  id: string;
  title: string;
  excerpt?: string;
  slug: string;
  coverImage?: string;
  category: { name: string; slug: string };
  author: { name: string };
  publishedAt?: string;
  type: "article" | "author" | "category";
}

export interface SearchFilters {
  q?: string;
  category?: string;
  region?: string;
  author?: string;
  tag?: string;
  from?: string;
  to?: string;
  tier?: ContentTier;
  page?: number;
  limit?: number;
}

// ─── Navigation ───────────────────────────
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  badge?: string;
}

export interface BreakingNewsItem {
  id: string;
  text: string;
  href: string;
  timestamp: string;
}

// ─── Admin Editor ─────────────────────────
export interface EditorBlock {
  type: "paragraph" | "heading" | "image" | "quote" | "video" | "embed" | "divider";
  content?: string;
  attrs?: Record<string, unknown>;
}

export interface ArticleFormData {
  title: string;
  subtitle?: string;
  slug: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  coverImageAlt?: string;
  coverImageCaption?: string;
  status: ArticleStatus;
  tier: ContentTier;
  featured: boolean;
  breaking: boolean;
  categoryId: string;
  regionId?: string;
  tagIds: string[];
  publishedAt?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    noIndex: boolean;
  };
}

// ============================================
// THE ATLANTIC POST — Constants
// ============================================

export const SITE_NAME = "The Atlantic Post";
export const SITE_TAGLINE = "Jornalismo Premium. Informação com Profundidade.";
export const SITE_DESCRIPTION =
  "The Atlantic Post é uma plataforma editorial premium de notícias, análises e reportagens especiais sobre política, economia, tecnologia, cultura e mais.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://theatlantcpost.com.br";
export const SITE_EMAIL = "redacao@theatlantcpost.com.br";
export const SITE_TWITTER = "@AtlanticPostBR";
export const SITE_LOGO = "/images/logo.svg";

// ─── Navigation ───────────────────────────
export const MAIN_NAV = [
  {
    label: "Política",
    href: "/politica",
    children: [
      { label: "Congresso Nacional", href: "/politica/congresso" },
      { label: "Governo Federal", href: "/politica/governo-federal" },
      { label: "Política Internacional", href: "/politica/internacional" },
      { label: "Eleições", href: "/politica/eleicoes" },
    ],
  },
  {
    label: "Economia",
    href: "/economia",
    children: [
      { label: "Mercados", href: "/economia/mercados" },
      { label: "Negócios", href: "/economia/negocios" },
      { label: "Finanças Pessoais", href: "/economia/financas-pessoais" },
      { label: "Agronegócio", href: "/economia/agronegocio" },
    ],
  },
  {
    label: "Mundo",
    href: "/mundo",
    children: [
      { label: "América do Sul", href: "/mundo/america-do-sul" },
      { label: "Estados Unidos", href: "/mundo/estados-unidos" },
      { label: "Europa", href: "/mundo/europa" },
      { label: "Oriente Médio", href: "/mundo/oriente-medio" },
    ],
  },
  {
    label: "Tecnologia",
    href: "/tecnologia",
    children: [
      { label: "Inteligência Artificial", href: "/tecnologia/ia" },
      { label: "Startups", href: "/tecnologia/startups" },
      { label: "Inovação", href: "/tecnologia/inovacao" },
      { label: "Cibersegurança", href: "/tecnologia/ciberseguranca" },
    ],
  },
  {
    label: "Cultura",
    href: "/cultura",
    children: [
      { label: "Arte & Design", href: "/cultura/arte-design" },
      { label: "Literatura", href: "/cultura/literatura" },
      { label: "Cinema & Série", href: "/cultura/cinema-series" },
      { label: "Música", href: "/cultura/musica" },
    ],
  },
  {
    label: "Opinião",
    href: "/opiniao",
  },
  {
    label: "Regiões",
    href: "/regioes",
    children: [
      { label: "The Atlantic Post | SC", href: "/regiao/sc" },
      { label: "The Atlantic Post | PR", href: "/regiao/pr" },
      { label: "The Atlantic Post | RS", href: "/regiao/rs" },
      { label: "The Atlantic Post | SP", href: "/regiao/sp" },
      { label: "The Atlantic Post | RJ", href: "/regiao/rj" },
    ],
  },
];

// ─── Regions ──────────────────────────────
export const REGIONS = [
  { slug: "sc", name: "Santa Catarina", state: "SC", capital: "Florianópolis" },
  { slug: "pr", name: "Paraná", state: "PR", capital: "Curitiba" },
  { slug: "rs", name: "Rio Grande do Sul", state: "RS", capital: "Porto Alegre" },
  { slug: "sp", name: "São Paulo", state: "SP", capital: "São Paulo" },
  { slug: "rj", name: "Rio de Janeiro", state: "RJ", capital: "Rio de Janeiro" },
  { slug: "mg", name: "Minas Gerais", state: "MG", capital: "Belo Horizonte" },
];

// ─── Categories ───────────────────────────
export const CATEGORIES = [
  { slug: "politica", name: "Política", color: "#1a56db" },
  { slug: "economia", name: "Economia", color: "#057a55" },
  { slug: "mundo", name: "Mundo", color: "#c81e1e" },
  { slug: "tecnologia", name: "Tecnologia", color: "#7e3af2" },
  { slug: "cultura", name: "Cultura", color: "#c27803" },
  { slug: "opiniao", name: "Opinião", color: "#C41E3A" },
  { slug: "ciencia", name: "Ciência", color: "#0694a2" },
  { slug: "esportes", name: "Esportes", color: "#e02424" },
  { slug: "saude", name: "Saúde", color: "#057a55" },
  { slug: "meio-ambiente", name: "Meio Ambiente", color: "#03543f" },
];

// ─── Category Colors ──────────────────────
export const CATEGORY_COLORS: Record<string, string> = {
  politica: "#1a56db",
  economia: "#057a55",
  mundo: "#c81e1e",
  tecnologia: "#7e3af2",
  cultura: "#c27803",
  opiniao: "#C41E3A",
  ciencia: "#0694a2",
  esportes: "#e02424",
  saude: "#057a55",
  "meio-ambiente": "#03543f",
};

// ─── Subscription Plans ───────────────────
export const SUBSCRIPTION_PLANS = {
  free: {
    id: "free",
    name: "Leitor",
    price: 0,
    articlesPerMonth: 5,
    features: ["5 artigos por mês", "Newsletter semanal", "Acesso ao app"],
  },
  atlantic_plus: {
    id: "atlantic_plus",
    name: "Atlantic+",
    price: 19.9,
    articlesPerMonth: -1, // unlimited
    features: [
      "Acesso ilimitado",
      "Newsletters exclusivas",
      "Arquivo completo",
      "Sem anúncios",
      "App com modo offline",
      "Podcasts exclusivos",
    ],
  },
  atlantic_pro: {
    id: "atlantic_pro",
    name: "Atlantic Pro",
    price: 39.9,
    articlesPerMonth: -1,
    features: [
      "Tudo do Atlantic+",
      "Análises de mercado em tempo real",
      "Relatórios exclusivos",
      "Acesso antecipado a reportagens",
      "Suporte prioritário",
    ],
  },
};

// ─── Paywall Config ───────────────────────
export const PAYWALL_FREE_ARTICLES = 5; // articles per month for free users

// ─── Reading ──────────────────────────────
export const READING_SPEED_WPM = 200; // words per minute

// ─── Pagination ───────────────────────────
export const DEFAULT_PAGE_SIZE = 12;
export const ADMIN_PAGE_SIZE = 20;

// ─── Social ───────────────────────────────
export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/AtlanticPostBR",
  instagram: "https://instagram.com/AtlanticPostBR",
  facebook: "https://facebook.com/AtlanticPostBR",
  linkedin: "https://linkedin.com/company/atlantic-post-br",
  youtube: "https://youtube.com/@AtlanticPostBR",
};

// ─── Admin Roles ──────────────────────────
export const ADMIN_ROLES = {
  admin: { label: "Administrador", permissions: ["all"] },
  editor: { label: "Editor", permissions: ["articles", "media", "authors", "categories"] },
  reporter: { label: "Repórter", permissions: ["own_articles", "media"] },
  reader: { label: "Leitor", permissions: [] },
};

// ─── Article Status Labels ────────────────
export const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  draft: { label: "Rascunho", color: "gray" },
  review: { label: "Em Revisão", color: "yellow" },
  scheduled: { label: "Agendado", color: "blue" },
  published: { label: "Publicado", color: "green" },
  archived: { label: "Arquivado", color: "red" },
};

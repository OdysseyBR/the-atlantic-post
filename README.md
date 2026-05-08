# The Atlantic Post

Plataforma editorial premium — jornalismo digital de alta performance.

## Stack Tecnológico

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 14 (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS + Design Tokens |
| Banco de Dados | PostgreSQL via Prisma ORM |
| Autenticação | NextAuth.js v4 |
| Fontes | Cormorant Garamond + DM Sans (Google Fonts) |
| Deploy | Vercel |

---

## Setup rápido

### 1. Clone e instale dependências

```bash
git clone https://github.com/seu-usuario/the-atlantic-post.git
cd the-atlantic-post
npm install
```

### 2. Configure o ambiente

```bash
cp .env.example .env.local
# Edite .env.local com suas credenciais
```

### 3. Configure o banco de dados

```bash
# Com PostgreSQL rodando localmente:
npx prisma db push
npx prisma generate
# Opcional: popular com dados de exemplo
npm run db:seed
```

### 4. Rode em desenvolvimento

```bash
npm run dev
# Acesse: http://localhost:3000
# Admin: http://localhost:3000/admin/dashboard
```

---

## Estrutura do Projeto

```
the-atlantic-post/
├── app/
│   ├── (public)/           # Portal público
│   │   ├── page.tsx        # Homepage
│   │   ├── noticia/[slug]/ # Artigo
│   │   ├── [categoria]/    # Editoria
│   │   ├── busca/          # Busca
│   │   ├── assinar/        # Assinatura
│   │   ├── auth/           # Login/Cadastro
│   │   └── regiao/[estado] # Edições regionais
│   ├── admin/              # Plataforma editorial
│   │   ├── dashboard/      # Dashboard
│   │   ├── noticias/       # Gestão de notícias
│   │   ├── midia/          # Biblioteca de mídia
│   │   ├── autores/        # Autores
│   │   └── configuracoes/  # Configurações
│   └── api/
│       ├── articles/       # API de artigos
│       ├── auth/           # NextAuth
│       ├── search/         # Busca
│       └── og/             # Open Graph images
├── components/
│   ├── layout/             # Header, Footer, Search
│   ├── editorial/          # Cards, Progress, Share...
│   └── admin/              # Sidebar, Editor...
├── lib/                    # Utils, constants, fonts, DB
├── hooks/                  # useReadingProgress, useSearch
├── types/                  # TypeScript types
└── prisma/                 # Schema do banco
```

---

## URLs principais

| URL | Descrição |
|---|---|
| `/` | Homepage |
| `/noticia/[slug]` | Artigo completo |
| `/[categoria]` | Listagem por editoria |
| `/busca` | Busca |
| `/assinar` | Assinatura Atlantic+ |
| `/auth/login` | Login |
| `/regiao/[estado]` | Edição regional |
| `/admin/dashboard` | Dashboard editorial |
| `/admin/noticias` | Gestão de notícias |
| `/admin/noticias/nova` | Criar notícia |
| `/admin/midia` | Biblioteca de mídia |
| `/admin/autores` | Autores |
| `/admin/configuracoes` | Configurações |

---

## Deploy na Vercel

```bash
# Instale a CLI da Vercel
npm i -g vercel

# Deploy
vercel

# Configure as variáveis de ambiente no dashboard da Vercel:
# DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL, etc.
```

---

## Variáveis de Ambiente Obrigatórias

```env
DATABASE_URL=           # PostgreSQL connection string
NEXTAUTH_URL=           # URL do site (ex: https://seusite.com)
NEXTAUTH_SECRET=        # Chave secreta (gerada com: openssl rand -base64 32)
```

---

## Design System

- **Tipografia display**: Cormorant Garamond (serif editorial)
- **Tipografia corpo/UI**: DM Sans (sans moderno)
- **Cor de destaque**: `#C41E3A` (vermelho editorial)
- **Modo escuro**: cinematográfico e profundo (`#0D0E14`)
- Todos os tokens em `app/globals.css` e `tailwind.config.ts`

---

## Fases do Projeto

- [x] **Fase 1** — Design System, tokens visuais, tipografia
- [x] **Fase 2** — Header, Footer, Navegação, Busca
- [x] **Fase 3** — Homepage editorial premium
- [x] **Fase 4** — Sistema de notícias (artigo completo + paywall)
- [x] **Fase 5** — Schema Prisma + API Routes
- [x] **Fase 6** — Admin: Dashboard, Editor, Mídia, Autores
- [ ] **Fase 7** — Autenticação completa + Assinaturas (Stripe)
- [ ] **Fase 8** — Busca avançada (MeiliSearch/Algolia)
- [ ] **Fase 9** — SEO avançado, sitemap, RSS
- [ ] **Fase 10** — Analytics + publicidade
- [ ] **Fase 11** — Testes E2E + CI/CD

---

## Licença

Propriedade de The Atlantic Post. Todos os direitos reservados.

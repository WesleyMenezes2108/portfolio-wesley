# Architecture — Portfolio Wesley Santuches

## Visão Geral

Aplicação Next.js 15 com App Router, página única (SPA-like via SSG), foco em portfolio profissional com dados estáticos gerenciados via arquivos TypeScript.

## Decisão de Renderização: SSG

O projeto usa **Static Site Generation (SSG)** — todo o conteúdo é gerado em build time. Não há dados dinâmicos, autenticação ou conteúdo server-side em runtime.

**Motivo:** Portfolio é conteúdo estático que não muda frequentemente. SSG oferece:
- Carregamento instantâneo (CDN-ready)
- Zero custo de servidor
- SEO máximo (HTML completo no primeiro byte)
- Deploy simples na Vercel

## Diagrama de Componentes

```
app/layout.tsx
├── fontes (Inter + JetBrains Mono)
├── metadata (SEO, OG, Twitter)
└── globals.css (design tokens)
    └── app/page.tsx
        ├── Navbar
        ├── HeroSection
        │   ├── TerminalCard
        │   ├── ProfileAvatar
        │   └── CTAButtons
        ├── AboutSection
        ├── CompanySection (WGM Tech)
        │   └── SolutionsGrid
        ├── ProjectsSection
        │   ├── ProjectCard (3x)
        │   │   ├── Image (next/image)
        │   │   ├── Badge (status)
        │   │   ├── TechStack
        │   │   └── ActionButtons
        │   └── EmptyState (fallback)
        ├── SkillsSection
        │   └── SkillCategory (4x)
        │       └── SkillBadge
        ├── ProcessSection
        │   └── ProcessStep (8x)
        ├── DifferentiatorsSection
        │   └── DifferentiatorCard (6x)
        ├── CtaSection
        └── Footer
```

## Fluxo de Dados

```
data/links.ts ──────→ Navbar, HeroSection, CtaSection, Footer
data/projects.ts ───→ ProjectsSection → ProjectCard[]
data/skills.ts ──────→ SkillsSection → SkillCategory[]
lib/constants.ts ───→ Nome, empresa, frases (cross-section)
lib/utils.ts ────────→ cn() para classes condicionais (shadcn)
```

## Estrutura de Diretórios

```
portfolio-wesley/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (fontes, metadata, body)
│   ├── page.tsx            # Página principal (agrega seções)
│   └── globals.css         # Tailwind directives + design tokens
├── components/
│   ├── sections/           # Seções da página
│   │   ├── navbar.tsx
│   │   ├── hero-section.tsx
│   │   ├── about-section.tsx
│   │   ├── company-section.tsx
│   │   ├── projects-section.tsx
│   │   ├── skills-section.tsx
│   │   ├── process-section.tsx
│   │   ├── differentiators-section.tsx
│   │   ├── cta-section.tsx
│   │   └── footer.tsx
│   └── ui/                 # shadcn/ui customizados
│       ├── button.tsx
│       ├── card.tsx
│       ├── badge.tsx
│       ├── sheet.tsx
│       ├── separator.tsx
│       ├── tooltip.tsx
│       └── tabs.tsx
├── data/                   # Dados editáveis
│   ├── links.ts
│   ├── projects.ts
│   └── skills.ts
├── lib/                    # Utilitários
│   ├── utils.ts
│   └── constants.ts
├── hooks/                  # Custom hooks
│   └── use-scroll-animation.ts
├── public/                 # Assets estáticos
│   ├── profile/
│   └── projects/
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── components.json         # Config shadcn/ui
```

## Responsividade

Mobile-first com breakpoints Tailwind:
- `sm`: 640px (mobile landscape)
- `md`: 768px (tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (wide)

## Performance

- SSG com HTML estático
- next/image para imagens otimizadas
- Componentes lazy loading via dynamic import (se necessário)
- Bundle otimizado com tree-shaking
- Framer Motion com `useInView` para animações sob demanda

## Acessibilidade

- Landmarks semânticos (`header`, `main`, `section`, `footer`)
- Contraste WCAG AA (texto #fafafa sobre fundo #0a0a0f)
- Navegação por teclado
- Alt text em todas as imagens
- Focus visible em elementos interativos
- Headings hierárquicos (h1 → h2 → h3)

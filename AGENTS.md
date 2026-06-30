# Portfolio Wesley Santuches — Contexto Permanente

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 15 (App Router) |
| Linguagem | TypeScript (strict) |
| Estilização | TailwindCSS |
| Componentes | shadcn/ui (Radix UI + Tailwind) |
| Animações | Framer Motion |
| Ícones | lucide-react |
| Fontes | Inter (corpo) + JetBrains Mono (código) |
| Renderização | SSG (Static Site Generation) |

## Estrutura do Projeto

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
├── data/
│   ├── links.ts            # Links pessoais + empresa
│   ├── projects.ts         # Projetos (tipo Project)
│   └── skills.ts           # Skills por categoria
├── lib/
│   ├── utils.ts            # cn() do shadcn
│   └── constants.ts        # Nome, empresa, frases
├── hooks/
│   └── use-scroll-animation.ts
└── public/
    ├── profile/
    └── projects/
```

## Regras do Projeto

- Mobile-first (Tailwind breakpoints: sm/md/lg/xl)
- Componentes com estados: loading (skeleton), empty (fallback), error (fallback), success
- Dados sempre em `data/*.ts` (fácil editar)
- shadcn/ui customizado — não usar componentes genéricos sem identidade
- Acessibilidade WCAG AA: contraste, landmarks, keyboard nav, alt text, focus visible
- Framer Motion moderado: apenas hero, scroll reveal, cards stagger

## Comandos

```bash
npm run dev      # Desenvolvimento (localhost:3000)
npm run build    # Build de produção
npm run lint     # Linting
```

## Referências

- Docs: `docs/README.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN-SYSTEM.md`, `docs/DECISIONS.md`
- Tasks: `TASKS.md`
- Paleta: fundo #0a0a0f, primary #7c3aed (roxo), secondary #06b6d4 (ciano), accent #22c55e (verde)

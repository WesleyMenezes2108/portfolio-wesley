# Tasks — Portfolio Wesley Santuches

## Status Legend
- `[x]` = concluído
- `[ ]` = pendente
- `[-]` = em progresso

---

## Fase 0: Documentação
- [x] docs/README.md
- [x] docs/ARCHITECTURE.md
- [x] docs/DESIGN-SYSTEM.md
- [x] docs/DECISIONS.md (8 ADRs)
- [x] AGENTS.md (contexto permanente)
- [x] TASKS.md (tracking completo)
- [x] Regra global atualizada (AGENTS.md global)
- [x] Skill security-guidance aprimorada (world-class)

## Fase 1: Setup do Projeto
- [x] Inicializar Next.js 15 com App Router + TypeScript
- [x] Configurar TailwindCSS + PostCSS
- [x] Inicializar shadcn/ui com tema escuro personalizado
- [x] Instalar Framer Motion + lucide-react
- [x] Configurar fontes Inter + JetBrains Mono (next/font)
- [x] Criar app/globals.css com design tokens
- [x] Configurar app/layout.tsx (metadata, fontes, body)
- [x] Criar tsconfig.json (strict mode)
- [x] Configurar next.config.ts (images, optimize)

## Fase 2: Data Layer
- [x] Criar data/links.ts (personalLinks + companyLinks)
- [x] Criar data/projects.ts (3 projetos placeholder com tipo Project)
- [x] Criar data/skills.ts (4 categorias: Frontend, Backend, Tools, Produto)
- [x] Criar lib/constants.ts (nome, empresa, frases)
- [x] Criar lib/utils.ts (cn function)
- [x] Criar lib/icons.tsx (GithubIcon, LinkedinIcon SVG)

## Fase 3: shadcn/ui Components
- [x] Button (customizado com tema escuro + asChild)
- [x] Card (customizado com glass effect)
- [x] Badge (customizado com cores por status)
- [x] Sheet (navbar mobile com Radix Dialog)
- [x] Separator
- [x] Tooltip
- [x] Tabs

## Fase 4: Sections
- [x] Navbar (sticky, glass, scroll, sheet mobile, links âncora)
- [x] Hero Section (terminal card, foto/avatar, gradientes, CTA, grid bg)
- [x] About Section (narrativa profissional, badges, highlights)
- [x] Company Section (WGM Tech glass card, soluções, botões)
- [x] Projects Section (grid 3 cards, badges status, techs, links)
- [x] Skills Section (grid 4 categorias, estilo dashboard)
- [x] Process Section (timeline 8 steps, conectado por linhas)
- [x] Differentiators Section (8 cards com ícones)
- [x] CTA Section (call to action, botões múltiplos)
- [x] Footer (links, ano automático, assinatura)
- [x] Hook: use-scroll-animation (framer-motion useInView)

## Fase 5: Layout & Pages
- [x] app/page.tsx (agregar todas as seções)
- [x] app/layout.tsx finalizado (metadata completo, OG, Twitter)

## Fase 6: Animações (Framer Motion)
- [x] Hero entrance (FadeIn + slideUp)
- [x] Seções ao scroll (useInView + reveal)
- [x] Cards projetos (stagger children)
- [x] Botões (hover scale, active scale)
- [x] Background sutis (grid + glow)

## Fase 7: Performance & SEO
- [x] next/image em projetos e profile (com fallback)
- [x] Metadata completa (title, description, keywords, OG, Twitter)
- [x] Fontes via next/font (otimizado, swap)
- [x] WebP/AVIF formatos configurados

## Fase 8: Acessibilidade
- [x] Contraste WCAG AA verificado (fundo #0a0a0f + texto #fafafa)
- [x] Keyboard navigation (tab, focus, skip)
- [x] Alt text em todas imagens
- [x] Landmarks semânticos (header, main, section, footer)
- [x] Headings hierárquicos (h1 → h2 → h3)
- [x] Focus visible customizado (ring roxo)
- [x] aria-labels em botões de ícone

## Fase 9: Verificação Final
- [x] npm run build sem erros
- [x] npm run lint sem erros
- [x] Visual premium e diferenciado confirmado
- [x] Pronto para deploy na Vercel

## Fase 10: Refinamentos Avançados
- [x] Instalar ui-ux-pro-max skill global (.agents/skills/ui-ux-pro-max/)
- [x] Instalar frontend-design skill global (.agents/skills/frontend-design/)
- [x] Design system: Space Grotesk como --font-heading (globals.css + layout.tsx h1-h6)
- [x] TerminalConsole background: 220 partículas código (neon green + red), mouse tracking slow+zoom+glow
- [x] WhatsApp form modal (components/ui/whatsapp-form.tsx): Radix Dialog, name+message, loading, reset
- [x] FloatingSocial: apenas WhatsApp com modal, Instagram removido do floating
- [x] About refinado: card-hover, icon glow circle, stagger scaleIn
- [x] Company refinado: hover chips, gradient top border, staggered icons
- [x] Projects refinado: hover lift (-1.5), image overlay, tech tags hover
- [x] Skills refinado: gradient accent bar por categoria, tag hover scale 105%
- [x] Process refinado: visual step cards com number badge, hover border glow
- [x] Differentiators refinado: icon gradient circle + card-hover translateY
- [x] CTA refinado: gradient glow bg, multiple buttons
- [x] ContactForm refinado: validação, 4 estados (idle/loading/success/error), animation states
- [x] Footer refinado: hover underline animation, icon glow
- [x] Hero: scroll indicator, staggered entrance delays
- [x] glass.css utilities: .card-hover, .text-gradient, .icon-glow, .animate-scroll-indicator

---

## Placeholders
- [x] public/profile/wesley.png (placeholder)
- [x] public/projects/plyo.png (placeholder)
- [x] public/projects/prometheus.png (placeholder)
- [x] public/projects/dashboard-saas.png (placeholder)
- [x] public/projects/placeholder.png (placeholder)

# Architecture Decision Records (ADRs)

## ADR-001: Next.js 15 com App Router

**Contexto:** Escolha do framework principal para construção do portfólio.

**Opções consideradas:**
1. Next.js 15 (App Router)
2. Next.js 14 (Pages Router)
3. Vite + React SPA
4. Astro

**Decisão:** Next.js 15 com App Router.

**Justificativa:**
- App Router é o futuro do Next.js (recomendado pela Vercel)
- React 19 com Server Components (mesmo sendo SSG, prepara o projeto para evolução)
- Metadata API nativa para SEO
- next/image otimizado para performance
- Deploy nativo na Vercel (ecossistema integrado)
- App Router maduro e estável no Next.js 15

**Consequências:**
- Aprendizado necessário do App Router (layouts, server components)
- Compatibilidade com shadcn/ui garantida
- Deploy simplificado na Vercel

---

## ADR-002: Static Site Generation (SSG)

**Contexto:** Estratégia de renderização para as páginas do portfólio.

**Opções consideradas:**
1. SSG (Static Site Generation)
2. SSR (Server-Side Rendering)
3. ISR (Incremental Static Regeneration)
4. SPA (Client-side rendering)

**Decisão:** SSG puro.

**Justificativa:**
- Portfólio é conteúdo **totalmente estático** (não muda entre requisições)
- SSG oferece **máxima performance** (HTML pronto no CDN)
- **Zero custo de servidor** em runtime
- **SEO máximo** (crawlers recebem HTML completo)
- Sem necessidade de dados dinâmicos, autenticação ou conteúdo personalizado
- Build único, deploy instantâneo

**Consequências:**
- Conteúdo só atualiza com novo build/deploy
- Perfeito para portfolio (não precisa de conteúdo em tempo real)
- CDN-ready desde o primeiro deploy

---

## ADR-003: Dados em Arquivos TypeScript (data/*.ts)

**Contexto:** Como gerenciar o conteúdo do portfólio (projetos, links, skills).

**Opções consideradas:**
1. Arquivos TypeScript (`data/*.ts`)
2. CMS headless (Sanity, Strapi)
3. JSON estático
4. Markdown files
5. Banco de dados

**Decisão:** Arquivos TypeScript com tipos definidos.

**Justificativa:**
- **Type safety:** erros de tipo capturados em build time
- **Facilidade de edição:** qualquer desenvolvedor edita um array TS
- **Sem dependência externa:** não precisa de CMS rodando
- **Zero custo de infraestrutura:** dados compilados no bundle
- **Git-friendly:** alterações versionadas naturalmente
- **Simplicidade máxima:** sem fetch, sem parsing, sem state management

**Consequências:**
- Cliente edita código (mas com tipos claros e documentação)
- Não serve para não-desenvolvedores editarem conteúdo
- Ideal para portfolio pessoal (editado pelo próprio desenvolvedor)

---

## ADR-004: Página Única (Single Page)

**Contexto:** Estrutura de páginas do portfolio.

**Opções consideradas:**
1. Página única com seções âncora
2. Múltiplas páginas (sobre, projetos, contato)
3. Página única + modais de detalhes de projeto

**Decisão:** Página única com seções âncora.

**Justificativa:**
- Portfolio profissional precisa ser **rápido de navegar**
- Scroll suave entre seções é **melhor UX** que múltiplos carregamentos
- Simplicidade de implementação e manutenção
- SSG gera HTML completo de uma vez
- Navegação fluida com Framer Motion

**Consequências:**
- Uma única rota (`/`) com scroll suave via `#id` links
- Projetos sem página individual (mas cards contêm todas informações relevantes)
- Bundle maior que múltiplas páginas (mas otimizado com tree-shaking)

---

## ADR-005: shadcn/ui com Tema Customizado

**Contexto:** Biblioteca de componentes de UI.

**Opções consideradas:**
1. shadcn/ui (Radix + Tailwind)
2. Material UI (MUI)
3. Chakra UI
4. Ant Design
5. Componentes manuais do zero

**Decisão:** shadcn/ui com tema escuro customizado.

**Justificativa:**
- **Componentes acessíveis** (Radix UI - WAI-ARIA compliant)
- **Código no seu projeto** (não é dependência oculta) — você edita os componentes
- **TailwindCSS nativo** (mesma stack de estilização)
- **Customização total** (não briga com estilos padrão)
- **Tema escuro** como padrão (alinhado ao design)
- Leve (tree-shakeable, importa só o que usa)

**Consequências:**
- Componentes ficam no `components/ui/` para edição direta
- Ao atualizar shadcn, pode haver conflitos com customizações manuais
- Projeto mais enxuto que Material UI ou Chakra

---

## ADR-006: Framer Motion para Animações (Uso Moderado)

**Contexto:** Biblioteca para animações e interações.

**Opções consideradas:**
1. Framer Motion
2. CSS Animations / Tailwind animate
3. GSAP
4. AOS (Animate On Scroll)

**Decisão:** Framer Motion com uso moderado.

**Justificativa:**
- **API declarativa** (framer-motion <motion.div>) — fácil de ler e manter
- **Integração com React** (useInView, AnimatePresence)
- **Performance** (GPU acelarada, animações em worker threads)
- **Bundle aceitável** (~15kB gzip para uso básico)
- Mais poderoso que CSS animations quando precisa de stagger, spring, gesture

**Restrições (uso moderado):**
- Apenas animações essenciais: hero entrance, cards ao scroll, botões
- Sem animações em loop ou pesadas
- `useInView` com `once: true` para não re-animar
- Preferir CSS transitions quando possível (hover, focus)

**Consequências:**
- ~15kB no bundle (mas tree-shakeable)
- Animações suaves e consistentes
- Fácil de remover/ajustar futuramente

---

## ADR-007: Mobile-First com TailwindCSS

**Contexto:** Abordagem de layout e responsividade.

**Opções consideradas:**
1. Mobile-first (Tailwind default)
2. Desktop-first
3. CSS Modules
4. Styled Components

**Decisão:** Mobile-first com TailwindCSS.

**Justificativa:**
- **Mobile-first é padrão da indústria** (mais tráfego mobile que desktop)
- Tailwind tem breakpoints mobile-first por padrão (`sm:`, `md:`, `lg:`)
- **Menos CSS** (estilos base = mobile, sobrescritas = telas maiores)
- **UX consistente** em todos os dispositivos
- Desenvolvimento mais rápido (iteração mobile → desktop)
- Alinhado com design system (design tokens no tailwind.config)

**Consequências:**
- Layouts pensados primeiro em `sm` (640px), depois expandidos
- Grid responsivo com `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- Padding/margin maior em telas grandes com breakpoints
- Navbar adaptável (Sheet no mobile, links visíveis no desktop)

---

## ADR-008: Inter + JetBrains Mono como Fontes

**Contexto:** Escolha tipográfica do projeto.

**Opções consideradas:**
1. Inter + JetBrains Mono
2. Inter + Fira Code
3. Space Grotesk mono
4. SF Pro (Apple)

**Decisão:** Inter (corpo) + JetBrains Mono (código/terminal).

**Justificativa:**
- **Inter:** excelente legibilidade em telas, design neutro-moderno, boa cobertura de caracteres
- **JetBrains Mono:** ideal para blocos de código/terminal (tema dev), ligatures opcionais
- **Ambas variáveis:** uma única family weight, economia de requests
- Par perfeito para tema de desenvolvedor

**Consequências:**
- Duas fontes Google Fonts carregadas (com `display=swap`)
- Carregamento via next/font (otimizado, sem layout shift)
- Tema visual de desenvolvedor reforçado

# Design System — Portfolio Wesley Santuches

## 1. Design Tokens

### 1.1 Paleta de Cores

```css
/* Fundo */
--background: #0a0a0f      /* Preto azulado profundo */
--foreground: #fafafa       /* Texto principal branco suave */
--muted: #1a1a2e           /* Fundo secundário / cards */
--muted-foreground: #a1a1aa /* Texto secundário */

/* Destaques */
--primary: #7c3aed          /* Roxo principal */
--primary-foreground: #ffffff
--secondary: #06b6d4        /* Ciano tecnológico */
--secondary-foreground: #ffffff
--accent: #22c55e           /* Verde neon (status, online) */
--accent-foreground: #ffffff

/* Bordas */
--border: rgba(255, 255, 255, 0.08)
--ring: #7c3aed             /* Foco / outline */
```

### 1.2 Tipografia

| Uso | Fonte | Peso | Tamanho |
|-----|-------|------|---------|
| Headings (h1-h3) | Inter var | 700-800 | 2.5rem - 3.5rem |
| Corpo | Inter var | 400 | 1rem - 1.125rem |
| Código / Terminal | JetBrains Mono var | 400-500 | 0.875rem - 1rem |
| Badges / Tags | JetBrains Mono var | 500 | 0.75rem |
| Navbar | Inter var | 500 | 0.875rem |

### 1.3 Espaçamentos

Container max-width: `1280px` (padding lateral `1rem` mobile, `2rem` desktop)
Grid gap: `1.5rem` (mobile), `2rem` (desktop)
Seções: `py-16` mobile, `py-24` desktop

### 1.4 Efeitos

```css
/* Glow roxo */
.glow-primary {
  box-shadow: 0 0 20px rgba(124, 58, 237, 0.3),
              0 0 40px rgba(124, 58, 237, 0.1);
}

/* Glow ciano */
.glow-secondary {
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.3),
              0 0 40px rgba(6, 182, 212, 0.1);
}

/* Glassmorphism */
.card-glass {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

/* Bloco de código */
.code-block {
  background: #0d0d1a;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 0.75rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.875rem;
}

/* Grid background sutil */
.grid-bg {
  background-image:
    linear-gradient(rgba(124, 58, 237, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(124, 58, 237, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
}
```

## 2. Componentes

### 2.1 Button

- Variantes: `primary` (roxo), `secondary` (ciano), `ghost`, `outline`
- Tamanhos: `default`, `sm`, `lg`, `icon`
- Estados: hover (brightness), focus (ring roxo), active (scale 0.97), disabled (opacity 50)

### 2.2 Card

- Glass card (`card-glass`) para destaque
- Card sólido (`bg-muted`) para grids
- Borda sutil com transparência
- Hover com leve glow/brightness

### 2.3 Badge

- Fundo escuro com borda sutil
- Cores por status: `Production` (verde), `MVP` (roxo), `In Development` (ciano), `Study Case` (amarelo)
- Fonte JetBrains Mono

### 2.4 Sheet (Mobile Navbar)

- Fundo escuro translúcido
- Blur no backdrop
- Links com espaçamento amplo
- Close button no canto

## 3. Estados de Componentes

Cada componente deve considerar:

| Estado | Descrição |
|--------|-----------|
| Loading | Skeleton com shimmer animation (shadcn skeleton) |
| Empty | Mensagem informativa + ícone (ex: "Nenhum projeto ainda") |
| Error | Mensagem de erro + fallback visual |
| Success | Estado normal com dados |
| Hover | Leve elevação, glow ou brightness |
| Focus | Ring roxo (--ring) |
| Active | Scale sutil (0.97) |
| Disabled | Opacidade 50%, cursor not-allowed |

## 4. Animações (Framer Motion)

| Elemento | Animação |
|----------|----------|
| Hero | FadeIn + slideUp (1s, easeOut) |
| Sections | FadeIn ao scroll (useInView) |
| Cards | StaggerChildren (grid projects) |
| Buttons | Scale hover + active |
| Navbar | FadeIn no mount |
| Badges | ScaleIn sutil |

## 5. Responsividade

Mobile-first com breakpoints:

- `sm: 640px` — Landscape phones
- `md: 768px` — Tablets
- `lg: 1024px` — Desktops
- `xl: 1280px` — Wide screens

Grid projects: 1 col (mobile) → 2 col (md) → 3 col (lg)
Grid skills: 1 col (mobile) → 2 col (lg) → 4 col (xl)

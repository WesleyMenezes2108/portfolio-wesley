export type ProjectStatus =
  | "Production"
  | "MVP"
  | "In Development"
  | "Study Case"

export interface Project {
  title: string
  category: string
  description: string
  images: string[]
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  status: ProjectStatus
}

export const projects: Project[] = [
  {
    title: "Plyo",
    category: "SaaS / Plataforma",
    description:
      "Plataforma para conectar criadores de conteúdo e empresas em oportunidades de parceria digital.",
    images: ["/projects/plyo.png"],
    technologies: ["Next.js", "TypeScript", "TailwindCSS", "Node.js"],
    liveUrl: "https://projeto.vercel.app",
    githubUrl: "https://github.com/seu-usuario/projeto",
    status: "MVP",
  },
  {
    title: "Prometheus AI Factory",
    category: "IA / Software Factory",
    description:
      "Sistema experimental para criação de softwares com auxílio de agentes de inteligência artificial.",
    images: ["/projects/prometheus.png"],
    technologies: ["Node.js", "TypeScript", "AI Agents", "React"],
    liveUrl: "https://projeto.vercel.app",
    githubUrl: "https://github.com/seu-usuario/projeto",
    status: "In Development",
  },
  {
    title: "Dashboard SaaS",
    category: "Dashboard / Admin",
    description:
      "Painel administrativo moderno para gestão de dados, métricas e operações de um produto digital.",
    images: ["/projects/dashboard-saas.png"],
    technologies: ["Next.js", "shadcn/ui", "TailwindCSS", "TypeScript"],
    liveUrl: "https://projeto.vercel.app",
    githubUrl: "https://github.com/seu-usuario/projeto",
    status: "Study Case",
  },
]

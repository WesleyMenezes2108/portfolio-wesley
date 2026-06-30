export interface SkillCategory {
  category: string
  icon: string
  items: string[]
}

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    icon: "Code2",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "TailwindCSS",
      "shadcn/ui",
      "Framer Motion",
    ],
  },
  {
    category: "Backend",
    icon: "Server",
    items: [
      "Node.js", "NestJS", "Prisma", "PostgreSQL", "APIs REST",
      "Java", "Spring Boot", "Spring Framework", "Maven", "JPA/Hibernate",
    ],
  },
  {
    category: "Ferramentas",
    icon: "Wrench",
    items: ["Git", "GitHub", "Docker", "Vercel", "VS Code", "IA aplicada ao desenvolvimento"],
  },
  {
    category: "Produto & Design",
    icon: "Palette",
    items: ["UX/UI", "Design System", "Landing Pages", "SaaS", "Dashboards", "MVPs"],
  },
]

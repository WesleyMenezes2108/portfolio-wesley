import type { FC, SVGProps } from "react"
import StackIcon from "tech-stack-icons"
import type { IconName } from "tech-stack-icons"

type IconComponent = FC<SVGProps<SVGSVGElement>>

interface TechIconEntry {
  type: "stack" | "svg"
  stackName?: IconName
  icon?: IconComponent
  color: string
}

const SvgFallback: Record<string, IconComponent> = {
  "shadcn/ui": (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22.219 11.784 11.784 22.219c-.407.407-.407 1.068 0 1.476.407.407 1.068.407 1.476 0L23.695 13.26c.407-.408.407-1.069 0-1.476-.408-.407-1.069-.407-1.476 0ZM20.132.305.305 20.132c-.407.407-.407 1.068 0 1.476.408.407 1.069.407 1.476 0L21.608 1.781c.407-.407.407-1.068 0-1.476-.408-.407-1.069-.407-1.476 0Z" />
    </svg>
  ),
  Maven: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.494 2.195a.155.155 0 00-.152-.152H5.474a.155.155 0 00-.148.107.154.154 0 00.033.161l4.727 5.065c.16.172.17.44.022.625l-4.508 5.657a.155.155 0 00.118.253h12.771a.155.155 0 00.126-.067l5.048-6.78c.064-.086.057-.2-.016-.278l-4.542-4.42a.155.155 0 01-.046-.111v-.055l4.411-4.005zm-17.56 16.306a.276.276 0 01.276-.276h2.595a.276.276 0 01.276.276v1.964a.276.276 0 01-.276.276H6.21a.276.276 0 01-.276-.276zM4.777 3.41a.277.277 0 01.276-.276h2.596a.277.277 0 01.277.276v1.965a.277.277 0 01-.277.276H5.053a.277.277 0 01-.276-.276zm-2.163 3.66a.277.277 0 01.276-.276h2.595a.277.277 0 01.277.276v1.964a.277.277 0 01-.277.278H2.89a.277.277 0 01-.276-.278zm-.106 3.467a.277.277 0 01.276-.277h2.596a.277.277 0 01.276.277v1.964a.277.277 0 01-.276.277H2.784a.277.277 0 01-.276-.277z" />
    </svg>
  ),
}

export const techIcons: Record<string, TechIconEntry> = {
  "Next.js": { type: "stack", stackName: "nextjs2", color: "#ffffff" },
  React: { type: "stack", stackName: "react", color: "#61DAFB" },
  TypeScript: { type: "stack", stackName: "typescript", color: "#3178C6" },
  TailwindCSS: { type: "stack", stackName: "tailwindcss", color: "#06B6D4" },
  "shadcn/ui": { type: "svg", icon: SvgFallback["shadcn/ui"], color: "#ffffff" },
  "Framer Motion": { type: "stack", stackName: "framer", color: "#FF69B4" },
  "Node.js": { type: "stack", stackName: "nodejs", color: "#339933" },
  NestJS: { type: "stack", stackName: "nestjs", color: "#E0234E" },
  Prisma: { type: "stack", stackName: "prisma", color: "#2D3748" },
  PostgreSQL: { type: "stack", stackName: "postgresql", color: "#4169E1" },
  Docker: { type: "stack", stackName: "docker", color: "#2496ED" },
  Git: { type: "stack", stackName: "git", color: "#F05032" },
  GitHub: { type: "stack", stackName: "github", color: "#ffffff" },
  Vercel: { type: "stack", stackName: "vercel", color: "#ffffff" },
  "VS Code": { type: "stack", stackName: "vscode", color: "#007ACC" },
  Java: { type: "stack", stackName: "java", color: "#ED8B00" },
  "Spring Boot": { type: "stack", stackName: "spring", color: "#6DB33F" },
  "Spring Framework": { type: "stack", stackName: "spring", color: "#6DB33F" },
  Maven: { type: "svg", icon: SvgFallback["Maven"], color: "#C71A36" },
}

export function getTechIcon(name: string) {
  return techIcons[name]
}

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const entry = techIcons[name]
  if (!entry) return null
  if (entry.type === "stack" && entry.stackName) {
    return <StackIcon name={entry.stackName} className={className} variant="light" />
  }
  if (entry.type === "svg" && entry.icon) {
    const Icon = entry.icon
    return <Icon className={className} />
  }
  return null
}

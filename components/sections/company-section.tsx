"use client"

import { motion } from "framer-motion"
import { ExternalLink, Mail, Code2, LayoutDashboard, Globe, Bot, Workflow, Box, RocketIcon } from "lucide-react"
import { GithubIcon } from "@/lib/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SITE, COMPANY } from "@/lib/constants"
import { companyLinks } from "@/data/links"
import { useScrollAnimation, scaleIn, staggerContainer, staggerItem } from "@/hooks/use-scroll-animation"

const solutions = [
  { icon: Globe, label: "Sistemas Web" },
  { icon: LayoutDashboard, label: "Dashboards" },
  { icon: RocketIcon, label: "SaaS" },
  { icon: Box, label: "Landing Pages" },
  { icon: Code2, label: "APIs" },
  { icon: Bot, label: "Automações" },
  { icon: Workflow, label: "MVPs" },
  { icon: ExternalLink, label: "Soluções Sob Medida" },
]

export function CompanySection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="company" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={scaleIn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="card-glass mx-auto max-w-4xl rounded-2xl p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <div className="mb-8 text-center relative">
            <Badge variant="mvp" className="mb-4">
              {COMPANY.shortName}
            </Badge>
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {COMPANY.name}
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {SITE.companyDescription}
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {solutions.map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  variants={staggerItem}
                  className="flex items-center gap-2 rounded-lg border border-border bg-background/50 px-3 py-2.5 text-sm transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-foreground group"
                >
                  <Icon className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <span>{item.label}</span>
                </motion.div>
              )
            })}
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 relative">
            <Button variant="outline" asChild>
              <a href={companyLinks.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon className="h-4 w-4" />
                GitHub da Empresa
              </a>
            </Button>
            <Button asChild>
              <a href={companyLinks.website} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                Site da Empresa
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <a href={companyLinks.email}>
                <Mail className="h-4 w-4" />
                Contato
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

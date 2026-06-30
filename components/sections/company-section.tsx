"use client"

import { motion } from "framer-motion"
import { ExternalLink, Mail, Code2, LayoutDashboard, Globe, Bot, Workflow, Box, RocketIcon } from "lucide-react"
import { GithubIcon } from "@/lib/icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TerminalWindow } from "@/components/ui/terminal-window"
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
          className="mx-auto max-w-4xl"
        >
          <TerminalWindow title="~/company/README.md">
            <div className="p-6 sm:p-8 relative overflow-hidden">
              <div className="text-center">
                <Badge variant="mvp" className="mb-4 font-mono text-xs">
                  {COMPANY.shortName}
                </Badge>
                <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                  <span className="syntax-keyword">{COMPANY.name}</span>
                </h2>
                <p className="mx-auto max-w-2xl text-muted-foreground font-mono text-xs sm:text-sm">
                  {SITE.companyDescription}
                </p>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="my-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
              >
                {solutions.map((item) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.label}
                      variants={staggerItem}
                      className="flex items-center gap-2 rounded-lg border border-border/50 bg-muted/10 px-3 py-2 text-xs font-mono transition-all duration-200 hover:border-primary/30 hover:bg-primary/5"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="syntax-string">&quot;{item.label}&quot;</span>
                    </motion.div>
                  )
                })}
              </motion.div>

              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="outline" asChild className="font-mono text-xs">
                  <a href={companyLinks.github} target="_blank" rel="noopener noreferrer">
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </Button>
                <Button asChild className="font-mono text-xs">
                  <a href={companyLinks.website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Site
                  </a>
                </Button>
                <Button variant="ghost" asChild className="font-mono text-xs">
                  <a href={companyLinks.email}>
                    <Mail className="h-3.5 w-3.5" />
                    Contato
                  </a>
                </Button>
              </div>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>
    </section>
  )
}

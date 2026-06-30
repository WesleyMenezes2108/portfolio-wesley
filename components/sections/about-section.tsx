"use client"

import { motion } from "framer-motion"
import { Code2, Sparkles, Rocket, Layers } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { TerminalWindow } from "@/components/ui/terminal-window"
import { SITE } from "@/lib/constants"
import { useScrollAnimation, scaleIn, staggerContainer, staggerItem } from "@/hooks/use-scroll-animation"

const highlights = [
  { icon: Code2, label: "Frontend & Backend", desc: "Full stack end-to-end" },
  { icon: Sparkles, label: "UI/UX Moderno", desc: "Interfaces premium e responsivas" },
  { icon: Rocket, label: "Produto & Deploy", desc: "Da ideia à produção" },
  { icon: Layers, label: "Arquitetura Limpa", desc: "Código escalável e organizado" },
]

export function AboutSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={scaleIn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mx-auto max-w-3xl"
        >
          <TerminalWindow title="~/about-me.md — Preview">
            <div className="p-6 sm:p-8 text-center">
              <Badge variant="default" className="mb-4 font-mono text-xs">
                ~/about-me.md
              </Badge>
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="syntax-keyword">Desenvolvedor</span>{" "}
                <span className="syntax-string">Full Stack</span>
              </h2>
              <div className="space-y-4 text-left text-muted-foreground font-mono text-xs sm:text-sm leading-relaxed">
                {SITE.aboutText.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </TerminalWindow>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                variants={staggerItem}
              >
                <TerminalWindow title={`~/highlights/${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                  <div className="p-5 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 transition-all duration-300">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="mb-1 font-semibold text-sm font-mono">{item.label}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{item.desc}</p>
                  </div>
                </TerminalWindow>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

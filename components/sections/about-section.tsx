"use client"

import { motion } from "framer-motion"
import { Code2, Sparkles, Rocket, Layers, Timer, FolderGit2, Terminal, Cpu } from "lucide-react"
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

const metrics = [
  { icon: Timer, label: "wc -l experience.txt", value: "4+ anos", color: "syntax-number" },
  { icon: FolderGit2, label: "ls projects/", value: "15+ projetos", color: "syntax-string" },
  { icon: Terminal, label: "grep stack tech.md", value: "Next.js · React · Node · TS", color: "syntax-function", small: true },
  { icon: Cpu, label: "uname -a", value: "Full Stack Developer", color: "syntax-keyword" },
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
          <TerminalWindow title="~/about.md — Preview">
            <div className="p-6 sm:p-8">
              <Badge variant="default" className="mb-4 font-mono text-xs">
                ~/about.md
              </Badge>
              <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl text-center">
                <span className="syntax-keyword">Sobre</span>{" "}
                <span className="syntax-string">mim</span>
              </h2>

              <div className="space-y-3 mb-6">
                {[
                  { cmd: "cat about.md", output: SITE.aboutText.split("\n\n") },
                ].map((block) => (
                  <div key={block.cmd} className="font-mono text-xs sm:text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <span className="text-secondary">$</span>
                      <span>{block.cmd}</span>
                    </div>
                    <div className="ml-4 space-y-3 text-muted-foreground leading-relaxed">
                      {Array.isArray(block.output) ? (
                        block.output.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))
                      ) : (
                        <p>{block.output}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Terminal Metrics */}
              <div className="border-t border-border/50 pt-4 mt-4">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-3">
                  <span className="text-secondary">$</span>
                  <span>./metrics.sh</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-center gap-2 rounded-lg border border-border/50 bg-muted/10 px-3 py-2 transition-all duration-200 hover:border-primary/30 hover:bg-primary/5"
                    >
                      <metric.icon className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono text-muted-foreground truncate">{metric.label}</p>
                        <p className={`text-xs font-mono ${metric.color} truncate`}>{metric.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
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

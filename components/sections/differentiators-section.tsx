"use client"

import { motion } from "framer-motion"
import { Lightbulb, Rocket, Palette, Code2, Gauge, Zap, LayoutDashboard, Bot } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { TerminalWindow } from "@/components/ui/terminal-window"
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from "@/hooks/use-scroll-animation"

const differentiators = [
  { icon: Lightbulb, label: "Visão de Produto", desc: "Penso além do código — foco no valor entregue" },
  { icon: Code2, label: "Full Stack", desc: "Entrego ponta a ponta, do banco à interface" },
  { icon: Palette, label: "UX/UI Premium", desc: "Interfaces bonitas, funcionais e acessíveis" },
  { icon: Gauge, label: "Performance", desc: "Código otimizado, carregamento rápido" },
  { icon: Zap, label: "MVP Ágil", desc: "Produtos funcionais em ciclos curtos" },
  { icon: LayoutDashboard, label: "SaaS & Dashboards", desc: "Experiência em produtos digitais complexos" },
  { icon: Bot, label: "IA no Desenvolvimento", desc: "Uso estratégico de IA para acelerar entregas" },
  { icon: Rocket, label: "Deploy em Produção", desc: "Do ambiente local ao ar em produção" },
]

export function DifferentiatorsSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="differentiators" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-secondary/5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-12 text-center"
        >
          <Badge variant="mvp" className="mb-4 font-mono text-xs">
            ~/features/differentiators
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="syntax-comment">Por que trabalhar</span>{" "}
            <span className="syntax-keyword">comigo</span>
          </h2>
          <p className="mt-3 text-muted-foreground font-mono text-xs">
            {"// Mais que código — soluções digitais completas"}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {differentiators.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                variants={staggerItem}
              >
                <TerminalWindow title={`~/features/${item.label.toLowerCase().replace(/\s+/g, "-")}.ts`}>
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <h3 className="text-sm font-semibold font-mono">{item.label}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono">
                      <span className="syntax-comment">{"// "}</span>
                      {item.desc}
                    </p>
                    <p className="mt-2 text-[10px] font-mono syntax-number">index: {i + 1}</p>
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

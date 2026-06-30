"use client"

import { motion } from "framer-motion"
import { Lightbulb, Rocket, Palette, Code2, Gauge, Zap, LayoutDashboard, Bot } from "lucide-react"
import { Badge } from "@/components/ui/badge"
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

const accentColors = [
  "from-primary/25 to-secondary/20 group-hover:from-primary/40 group-hover:to-secondary/30",
  "from-secondary/25 to-accent/20 group-hover:from-secondary/40 group-hover:to-accent/30",
  "from-accent/25 to-primary/20 group-hover:from-accent/40 group-hover:to-primary/30",
  "from-pink-500/25 to-primary/20 group-hover:from-pink-500/40 group-hover:to-primary/30",
  "from-primary/25 to-pink-500/20 group-hover:from-primary/40 group-hover:to-pink-500/30",
  "from-secondary/25 to-primary/20 group-hover:from-secondary/40 group-hover:to-primary/30",
  "from-accent/25 to-secondary/20 group-hover:from-accent/40 group-hover:to-secondary/30",
  "from-primary/25 to-accent/20 group-hover:from-primary/40 group-hover:to-accent/30",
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
          <Badge variant="mvp" className="mb-4">
            Diferenciais
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Por que trabalhar{" "}
            <span className="text-gradient">
              comigo
            </span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Mais que código — soluções digitais completas
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {differentiators.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="relative rounded-xl border border-border bg-muted/20 p-6 transition-all duration-200 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/10 group overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <span className="absolute top-3 right-3 text-[10px] font-mono font-bold text-muted-foreground/20 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br transition-all duration-300 ${accentColors[i]}`}>
                  <Icon className="h-5 w-5 text-primary icon-glow" />
                </div>

                <h3 className="mb-1.5 font-semibold font-heading">{item.label}</h3>
                <p className="text-xs text-muted-foreground/80 font-mono leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

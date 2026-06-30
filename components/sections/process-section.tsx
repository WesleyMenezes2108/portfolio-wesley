"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Lightbulb, FileText, Workflow, Palette, Code2, Database, Bug, Rocket } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { TerminalWindow } from "@/components/ui/terminal-window"
import { SITE } from "@/lib/constants"
import { useScrollAnimation, fadeInUp } from "@/hooks/use-scroll-animation"

const steps = [
  { number: "01", label: "Ideia & Briefing", icon: Lightbulb, desc: "Entender o problema, objetivo e escopo" },
  { number: "02", label: "Planejamento", icon: FileText, desc: "Roadmap, entregas e prazos definidos" },
  { number: "03", label: "Arquitetura", icon: Workflow, desc: "Stack, banco, API e infraestrutura" },
  { number: "04", label: "Design", icon: Palette, desc: "Interface, experiência e prototipação" },
  { number: "05", label: "Frontend", icon: Code2, desc: "Componentes, estado e integração visual" },
  { number: "06", label: "Backend", icon: Database, desc: "API, banco de dados e regras de negócio" },
  { number: "07", label: "Testes", icon: Bug, desc: "Qualidade, edge cases e ajustes finos" },
  { number: "08", label: "Deploy", icon: Rocket, desc: "Produção, monitoramento e evolução" },
]

function ConnectingLine({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div ref={ref} className="hidden lg:flex items-center justify-center w-8 shrink-0">
      <div className="relative h-0.5 w-full bg-border/30 overflow-hidden rounded-full">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8, delay: 0.3 + index * 0.12, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
        />
      </div>
    </div>
  )
}

function ConnectingLineVertical({ index, inView }: { index: number; inView: boolean }) {
  return (
    <div className="flex lg:hidden items-center justify-center h-8">
      <div className="relative w-0.5 h-full bg-border/30 overflow-hidden rounded-full">
        <motion.div
          className="absolute inset-x-0 top-0 bottom-0 bg-gradient-to-b from-primary to-secondary rounded-full"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: "easeOut" }}
          style={{ transformOrigin: "top" }}
        />
      </div>
    </div>
  )
}

function ProcessCard({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const Icon = step.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
      className="group relative flex-1 min-w-0"
    >
      <div className="relative rounded-xl border border-border bg-muted/20 p-5 transition-all duration-300 hover:border-primary/25 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="flex items-start gap-3">
          <div className="relative shrink-0">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-secondary/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/15 to-secondary/10 group-hover:from-primary/25 group-hover:to-secondary/20 transition-all duration-300">
              <Icon className="h-4 w-4 text-primary" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[10px] font-mono font-bold text-primary/60">{step.number}</span>
              <h3 className="text-sm font-semibold font-heading truncate">{step.label}</h3>
            </div>
            <p className="text-xs text-muted-foreground/80 leading-relaxed">{step.desc}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProcessSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/3 via-transparent to-secondary/3" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mx-auto max-w-2xl mb-14"
        >
          <TerminalWindow title="~/process/pipeline.md">
            <div className="p-6 text-center">
              <Badge variant="default" className="mb-4 font-mono text-xs">
                ~/process/pipeline
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="syntax-comment">Como eu</span>{" "}
                <span className="syntax-keyword">trabalho</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground font-mono text-xs sm:text-sm">
                {SITE.processDescription}
              </p>
            </div>
          </TerminalWindow>
        </motion.div>

        <div className="flex flex-col lg:hidden">
          {steps.map((step, i) => (
            <div key={step.number} className="flex flex-col items-center">
              <ProcessCard step={step} index={i} />
              {i < steps.length - 1 && <ConnectingLineVertical index={i} inView={isInView} />}
            </div>
          ))}
        </div>

        <div className="hidden lg:flex flex-col gap-0">
          <div className="flex items-center">
            {steps.slice(0, 4).map((step, i) => (
              <div key={step.number} className="flex items-center flex-1 min-w-0">
                <ProcessCard step={step} index={i} />
                {i < 3 && <ConnectingLine index={i} />}
              </div>
            ))}
          </div>
          <div className="flex justify-center my-3">
            <div className="relative h-8 w-0.5">
              <div className="h-full w-full bg-border/30 overflow-hidden rounded-full">
                <motion.div
                  className="w-full bg-gradient-to-b from-secondary to-primary rounded-full"
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                  style={{ transformOrigin: "top" }}
                />
              </div>
            </div>
          </div>
          <div className="flex items-center">
            {steps.slice(4, 8).map((step, i) => (
              <div key={step.number} className="flex items-center flex-1 min-w-0">
                <ProcessCard step={step} index={4 + i} />
                {i < 3 && <ConnectingLine index={4 + i} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

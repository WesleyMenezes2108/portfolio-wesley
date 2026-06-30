"use client"

import { motion } from "framer-motion"
import { Code2, Server, Wrench, Palette } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { skills } from "@/data/skills"
import { SkillMarquee } from "@/components/ui/skill-marquee"
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from "@/hooks/use-scroll-animation"

const categoryAccents: Record<string, string> = {
  Frontend: "from-primary to-transparent",
  Backend: "from-secondary to-transparent",
  Ferramentas: "from-accent to-transparent",
  "Produto & Design": "from-pink-500 to-transparent",
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Frontend: Code2,
  Backend: Server,
  Ferramentas: Wrench,
  "Produto & Design": Palette,
}

export function SkillsSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-12 text-center"
        >
          <Badge variant="secondary" className="mb-4">
            Stack & Skills
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tecnologias &{" "}
            <span className="text-gradient">
              Ferramentas
            </span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Stack moderna para produtos digitais completos
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skills.map((category) => {
            const Icon = categoryIcons[category.category]
            return (
              <motion.div
                key={category.category}
                variants={staggerItem}
                className="rounded-xl border border-border bg-muted/30 transition-all duration-300 hover:border-primary/20 hover:-translate-y-1 overflow-hidden"
              >
                <div className={`h-1 w-full bg-gradient-to-r ${categoryAccents[category.category] || "from-primary to-transparent"}`} />
                <div className="p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
                      {Icon && <Icon className="h-4 w-4 text-primary" />}
                    </div>
                    <h3 className="font-semibold text-primary font-heading">
                      {category.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border bg-background/50 px-2.5 py-1 text-xs font-mono text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/15 hover:text-foreground hover:scale-105"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <SkillMarquee />
      </div>
    </section>
  )
}

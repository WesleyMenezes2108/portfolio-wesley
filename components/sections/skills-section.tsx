"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { TerminalWindow } from "@/components/ui/terminal-window"
import { SkillMarquee } from "@/components/ui/skill-marquee"
import { skills } from "@/data/skills"
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from "@/hooks/use-scroll-animation"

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
          <Badge variant="secondary" className="mb-4 font-mono text-xs">
            ~/tech-stack.json
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="syntax-keyword">Tecnologias</span>
            <span className="text-muted-foreground/40 mx-2">&</span>
            <span className="syntax-string">Ferramentas</span>
          </h2>
          <p className="mt-3 text-muted-foreground font-mono text-xs">
            {"// Stack moderna para produtos digitais completos"}
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skills.map((category) => (
            <motion.div key={category.category} variants={staggerItem}>
              <TerminalWindow title={`~/stack/${category.category.toLowerCase().replace(/\s+/g, "-")}.json`}>
                <div className="p-4 font-mono text-xs">
                  <p className="syntax-comment mb-2">
                    {"// "}{category.category}
                  </p>
                  <p className="text-muted-foreground mb-1">
                    <span className="syntax-keyword">&quot;skills&quot;</span>
                    <span className="text-foreground">: [</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5 pl-4 mb-1">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-border/50 bg-muted/20 px-2 py-0.5 text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:bg-primary/10 hover:text-foreground"
                      >
                        <span className="syntax-string">&quot;{item}&quot;</span>
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground">
                    <span className="text-foreground">]</span>
                    <span className="syntax-comment">{" // "}{category.items.length} items</span>
                  </p>
                </div>
              </TerminalWindow>
            </motion.div>
          ))}
        </motion.div>

        <SkillMarquee />
      </div>
    </section>
  )
}

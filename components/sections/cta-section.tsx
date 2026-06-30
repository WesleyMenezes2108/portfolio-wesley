"use client"

import { motion } from "framer-motion"
import { ArrowRight, ExternalLink, Mail } from "lucide-react"
import { GithubIcon } from "@/lib/icons"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TerminalWindow } from "@/components/ui/terminal-window"
import { SITE } from "@/lib/constants"
import { personalLinks } from "@/data/links"
import { useScrollAnimation, scaleIn } from "@/hooks/use-scroll-animation"

export function CtaSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="cta" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[150px]" />
        <div className="absolute right-1/4 bottom-1/3 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={scaleIn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mx-auto max-w-3xl"
        >
          <TerminalWindow title="~/contact.sh">
            <div className="p-6 sm:p-8 text-center">
              <Badge variant="development" className="mb-4 mx-auto w-fit font-mono text-xs">
                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                $ ./contact.sh --available
              </Badge>

              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="syntax-comment">Vamos construir</span>{" "}
                <span className="syntax-keyword">algo juntos?</span>
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-muted-foreground font-mono text-xs sm:text-sm">
                {SITE.ctaSubtext}
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild className="font-mono text-xs">
                  <a href="#contact">
                    <Mail className="h-3.5 w-3.5" />
                    ./contact.sh
                  </a>
                </Button>
                <Button variant="outline" asChild className="font-mono text-xs">
                  <a href={personalLinks.github} target="_blank" rel="noopener noreferrer">
                    <GithubIcon className="h-3.5 w-3.5" />
                    gh profile
                  </a>
                </Button>
                <Button variant="outline" asChild className="font-mono text-xs">
                  <a href="#projects">
                    <ArrowRight className="h-3.5 w-3.5" />
                    view --projects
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

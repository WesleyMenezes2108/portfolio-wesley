"use client"

import { motion } from "framer-motion"
import { ArrowRight, ExternalLink, Mail } from "lucide-react"
import { GithubIcon } from "@/lib/icons"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
          className="card-glass mx-auto max-w-3xl rounded-2xl p-8 text-center sm:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <Badge variant="development" className="mb-4 mx-auto w-fit">
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
            Disponível para projetos
          </Badge>

          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {SITE.ctaTitle}
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
            {SITE.ctaSubtext}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild className="relative overflow-hidden group/btn">
              <a href="#contact">
                <Mail className="h-4 w-4" />
                Entrar em contato
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={personalLinks.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon className="h-4 w-4" />
                Ver GitHub
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#projects">
                <ArrowRight className="h-4 w-4" />
                Ver projetos
              </a>
            </Button>
            <Button variant="ghost" asChild>
              <a href="#company">
                <ExternalLink className="h-4 w-4" />
                Conhecer {SITE.companyDescription.split(" ")[0]}
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

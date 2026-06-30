"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TypewriterText } from "@/components/ui/typewriter-text"
import { TerminalConsole } from "@/components/ui/terminal-console"
import { SITE } from "@/lib/constants"
import { personalLinks } from "@/data/links"
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/lib/icons"

const heroTexts = [
  "Eu transformo ideias em software.",
  "Full Stack & Product Builder.",
  "Founder at WGM Tech.",
]

import { useState } from "react"

export function HeroSection() {
  const [imgError, setImgError] = useState(false)
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      <TerminalConsole mode="background" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/8 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Badge variant="development" className="w-fit gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                Building products...
              </Badge>
            </motion.div>

            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl bg-gradient-to-br from-white via-white to-white/50 bg-clip-text text-transparent min-h-[4.75rem] sm:min-h-[6.5rem] lg:min-h-[8rem]">
              <TypewriterText
                texts={heroTexts}
                typeSpeed={65}
                deleteSpeed={35}
                pauseDuration={4000}
                startDelay={600}
              />
            </h1>

            <p className="max-w-xl text-base text-muted-foreground/90 sm:text-lg leading-relaxed">
              {SITE.heroSubtext}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground"
            >
              <span className="text-primary font-medium">Full Stack Developer</span>
              <span className="text-muted-foreground/60">/</span>
              <span className="text-secondary font-medium">Product Builder</span>
              <span className="text-muted-foreground/60">/</span>
              <span className="text-accent font-medium">Founder at WGM Tech</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="gap-2">
                <a href="#projects">
                  Ver projetos
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a
                  href={personalLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button variant="ghost" size="lg" asChild>
                <a href="#contact" className="gap-2">
                  <Mail className="h-4 w-4" />
                  Falar comigo
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-4 text-sm text-muted-foreground"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-primary/80">
                Redes
              </span>
              <div className="h-px w-6 bg-border" />
              {[
                { href: personalLinks.github, icon: GithubIcon, label: "GitHub" },
                { href: personalLinks.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
                { href: personalLinks.instagram, icon: InstagramIcon, label: "Instagram" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs transition-colors hover:text-foreground group"
                  aria-label={label}
                >
                  <Icon className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
                  <span className="hidden sm:inline">{label}</span>
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col gap-4"
          >
            <TerminalConsole mode="card" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="card-glass rounded-xl p-4 sm:p-5 flex items-center gap-4 group cursor-default"
            >
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
                {imgError ? (
                  <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-lg font-bold font-mono text-white">
                    W
                  </div>
                ) : (
                  <Image
                    src="/profile/wesley.png"
                    alt={SITE.name}
                    width={64}
                    height={64}
                    className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover ring-2 ring-primary/30"
                    onError={() => setImgError(true)}
                  />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-semibold font-heading truncate">{SITE.name}</p>
                <p className="text-sm text-muted-foreground truncate">{SITE.role}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <span className="text-xs text-accent font-mono">Available for projects</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground/40">
          Scroll
        </span>
        <div className="h-8 w-[1px] bg-gradient-to-b from-primary/60 to-transparent animate-scroll-indicator" />
      </motion.div>

    </section>
  )
}

"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Mail, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TerminalWindow } from "@/components/ui/terminal-window"
import { TypewriterText } from "@/components/ui/typewriter-text"
import { TerminalConsole } from "@/components/ui/terminal-console"
import { SITE } from "@/lib/constants"
import { personalLinks } from "@/data/links"
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/lib/icons"
import { useState } from "react"

const heroTexts = [
  "Eu transformo ideias em software.",
  "Full Stack & Product Builder.",
  "Disponível para projetos.",
]

export function HeroSection() {
  const [imgError, setImgError] = useState(false)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-18"
    >
      <TerminalConsole mode="background" />

      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/80" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-5"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Badge variant="development" className="w-fit gap-2 font-mono text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                system.status === &quot;available_for_hire&quot;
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

            <p className="max-w-xl text-sm sm:text-base text-muted-foreground/90 leading-relaxed font-mono">
              {SITE.heroSubtext}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono text-muted-foreground"
            >
              <span className="syntax-keyword">Full Stack Developer</span>
              <span className="text-muted-foreground/40">|</span>
              <span className="syntax-string">Product Builder</span>
              <span className="text-muted-foreground/40">|</span>
              <span className="syntax-comment">Disponível para projetos</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <Button asChild size="lg" className="gap-2 font-mono text-xs">
                <a href="#projects">
                  <ChevronRight className="h-3.5 w-3.5" />
                  view --projects
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="font-mono text-xs">
                <a href={personalLinks.github} target="_blank" rel="noopener noreferrer" className="gap-2">
                  <GithubIcon className="h-3.5 w-3.5" />
                  gh profile
                </a>
              </Button>
              <Button variant="ghost" size="lg" asChild className="font-mono text-xs">
                <a href="#contact" className="gap-2">
                  <Mail className="h-3.5 w-3.5" />
                  ./contact.sh
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-3 text-xs font-mono text-muted-foreground"
            >
              <span className="syntax-comment">{"// links"}</span>
              <div className="h-px w-4 bg-border" />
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
                  className="flex items-center gap-1 transition-colors hover:text-foreground group"
                  aria-label={label}
                >
                  <Icon className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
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
            <TerminalWindow title="~/terminal/init.sh — zsh">
              <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed">
                <div className="flex flex-col gap-1">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <span className="text-secondary">$</span>{" "}
                    <span className="text-foreground/90">whoami</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="text-primary mb-2"
                  >
                    {SITE.name}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                  >
                    <span className="text-secondary">$</span>{" "}
                    <span className="text-foreground/90">cat role.txt</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.7 }}
                    className="syntax-string mb-2"
                  >
                    {SITE.role}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.1 }}
                  >
                    <span className="text-secondary">$</span>{" "}
                    <span className="text-foreground/90">./status.sh</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="mb-2"
                  >
                    <span className="syntax-keyword">Status:</span>{" "}
                    <span className="syntax-comment">Available for projects</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.9 }}
                  >
                    <span className="text-secondary">$</span>{" "}
                    <span className="text-foreground/90">./build.sh --stack</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3.3 }}
                    className="flex flex-wrap gap-x-2 text-xs"
                  >
                    <span className="syntax-string">Next.js</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="syntax-number">TypeScript</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="syntax-string">Node.js</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="syntax-function">React</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3.7 }}
                    className="flex items-center gap-1 mt-1"
                  >
                    <span className="text-secondary">$</span>
                    <span className="text-foreground/90">_</span>
                    <span className="cursor-blink" />
                  </motion.div>
                </div>
              </div>
            </TerminalWindow>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="terminal-window group cursor-default"
            >
              <div className="terminal-header">
                <div className="window-dot red" />
                <div className="window-dot yellow" />
                <div className="window-dot green" />
                <span className="ml-2 text-xs text-muted-foreground font-mono truncate">
                  ~/profile/avatar.tsx
                </span>
              </div>
              <div className="p-3 sm:p-4 flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
                  {imgError ? (
                    <div className="relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold font-mono text-white">
                      W
                    </div>
                  ) : (
                    <Image
                      src="/profile/wesley.png"
                      alt={SITE.name}
                      width={48}
                      height={48}
                      className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-primary/30"
                      onError={() => setImgError(true)}
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono font-semibold truncate">{SITE.name}</p>
                  <p className="text-[11px] font-mono text-muted-foreground truncate">{SITE.role}</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span className="text-[10px] text-accent font-mono">online</span>
                  </div>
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
        <span className="text-[10px] font-mono uppercase tracking-widest syntax-comment">
          Scroll
        </span>
        <div className="h-8 w-[1px] bg-gradient-to-b from-primary/60 to-transparent animate-scroll-indicator" />
      </motion.div>
    </section>
  )
}

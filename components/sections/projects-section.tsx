"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ExternalLink, ChevronLeft, ChevronRight, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TerminalWindow } from "@/components/ui/terminal-window"
import { projects, type ProjectStatus } from "@/data/projects"
import { useScrollAnimation, fadeInUp, staggerContainer, staggerItem } from "@/hooks/use-scroll-animation"

const statusVariant: Record<ProjectStatus, "production" | "mvp" | "development" | "study"> = {
  Production: "production",
  MVP: "mvp",
  "In Development": "development",
  "Study Case": "study",
}

function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0)
  const [imgError, setImgError] = useState(false)

  const hasMultiple = images.length > 1

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length)
  const next = () => setCurrent((c) => (c + 1) % images.length)

  return (
    <div className="relative aspect-video overflow-hidden bg-[#1a1a2e]">
      {imgError ? (
        <div className="flex h-full flex-col items-center justify-center gap-2 px-4">
          <AlertTriangle className="h-8 w-8 text-yellow-500/60" />
          <div className="text-center">
            <p className="text-xs font-mono text-yellow-500/80">⚠ ERROR 404</p>
            <p className="text-[10px] font-mono text-muted-foreground">Screenshot not found</p>
            <p className="text-[10px] font-mono text-muted-foreground/60">
              {"//"} add image to <span className="text-primary">public/projects/</span>
            </p>
          </div>
        </div>
      ) : (
        <>
          <Image
            src={images[current] || images[0]}
            alt={`${title}${hasMultiple ? ` - Imagem ${current + 1}` : ""}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImgError(true)}
          />
          {hasMultiple && (
            <>
              <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
                aria-label="Imagem anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
                aria-label="Próxima imagem"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === current ? "w-4 bg-primary" : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={`Imagem ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

export function ProjectsSection() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-12"
        >
          <TerminalWindow title="~/projects/ — File Explorer">
            <div className="p-6 text-center">
              <Badge variant="production" className="mb-4 font-mono text-xs">
                ~/projects/
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                <span className="syntax-keyword">Projetos</span>{" "}
                <span className="syntax-comment">em</span>{" "}
                <span className="syntax-string">Destaque</span>
              </h2>
              <p className="mt-3 text-muted-foreground font-mono text-xs">
                {"// Produtos digitais que construí do zero ao deploy"}
              </p>
            </div>
          </TerminalWindow>
        </motion.div>

        {projects.length === 0 ? (
          <TerminalWindow title="~/projects/ — empty">
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <div className="rounded-full border border-border bg-muted/50 p-4">
                <ExternalLink className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-sm font-mono text-muted-foreground">Nenhum projeto encontrado</p>
              <p className="text-xs font-mono text-muted-foreground/60">
                {"// Adicione projetos em data/projects.ts"}
              </p>
            </div>
          </TerminalWindow>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={staggerItem}
              >
                <TerminalWindow title={`~/projects/${project.title.toLowerCase().replace(/\s+/g, "-")}/`}>
                  <ProjectGallery images={project.images} title={project.title} />

                <div className="p-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-mono">
                      {project.category}
                    </span>
                    <Badge variant={statusVariant[project.status]}>
                      {project.status}
                    </Badge>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold font-heading">{project.title}</h3>
                  <p className="mb-4 text-sm text-muted-foreground line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-xs font-mono text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:bg-primary/10 hover:text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <Button size="sm" asChild>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Ver projeto
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          Código
                        </a>
                      </Button>
                    )}
                    </div>
                  </div>
                </TerminalWindow>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}

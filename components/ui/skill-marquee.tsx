"use client"

import { useState } from "react"
import { skills } from "@/data/skills"
import { getTechIcon, techIcons } from "@/lib/tech-icons"
import StackIcon from "tech-stack-icons"
import type { IconName } from "tech-stack-icons"

const allSkills = skills
  .flatMap((c) => c.items)
  .filter((s) => s !== "Spring Framework" && techIcons[s])

export function SkillMarquee() {
  const [isPaused, setIsPaused] = useState(false)

  if (allSkills.length === 0) {
    return (
      <div className="mt-10 rounded-xl border border-dashed border-border p-8 text-center">
        <p className="text-sm text-muted-foreground">Nenhuma skill disponível</p>
      </div>
    )
  }

  return (
    <div className="relative mt-10 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

      <div
        className={`flex gap-4 w-max animate-marquee ${isPaused ? "animate-marquee-paused" : ""}`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {[0, 1].map((setIdx) => (
          <div key={setIdx} className="flex shrink-0 gap-4">
            {allSkills.map((skill) => {
              const tech = getTechIcon(skill)
              return (
                <div key={`${setIdx}-${skill}`} className="group relative" tabIndex={0}>
                  <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl border border-border/50 bg-muted/20 transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 group-hover:border-primary/30 group-hover:shadow-lg">
                    {tech?.type === "stack" && tech?.stackName ? (
                      <StackIcon
                        name={tech.stackName as IconName}
                        className="h-7 w-7 sm:h-8 sm:w-8"
                        variant="light"
                      />
                    ) : tech?.type === "svg" && tech?.icon ? (
                      <tech.icon className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                    ) : (
                      <span className="text-xs font-mono text-muted-foreground">
                        {skill.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 whitespace-nowrap text-[10px] sm:text-xs font-mono text-muted-foreground">
                    {skill}
                  </span>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

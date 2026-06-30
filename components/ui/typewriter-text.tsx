"use client"

import { useTypewriter } from "@/hooks/use-typewriter"
import { cn } from "@/lib/utils"

interface TypewriterTextProps {
  texts: string[]
  typeSpeed?: number
  deleteSpeed?: number
  pauseDuration?: number
  startDelay?: number
  className?: string
}

export function TypewriterText({
  texts,
  typeSpeed = 70,
  deleteSpeed = 40,
  pauseDuration = 4000,
  startDelay = 600,
  className,
}: TypewriterTextProps) {
  const { displayText } = useTypewriter({
    texts,
    typeSpeed,
    deleteSpeed,
    pauseDuration,
    startDelay,
  })

  return (
    <span className={className}>
      {displayText}
      <span
        className={cn(
          "inline-block w-[2px] h-[1em] bg-white ml-0.5 align-middle animate-blink",
        )}
      />
    </span>
  )
}

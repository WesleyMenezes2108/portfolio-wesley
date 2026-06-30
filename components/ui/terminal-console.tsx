"use client"

import { useEffect, useRef } from "react"

interface Line {
  text: string
  delay: number
  isPrompt?: boolean
  isOutput?: boolean
}

interface TerminalConsoleProps {
  mode?: "card" | "background"
}

const codeSymbols = [
  "</>", "{}", "()", "=>", "/*", "*/", "//",
  "const", "let", "var", "function", "return",
  "import", "export", "class", "new", "async",
  "await", "try", "catch", "throw", "type",
  "interface", "extends", "implements",
  "[ ]", "{ }", "( )", "< >", "=>",
  "...", "?.", "??", "||", "&&",
]

const lines: Line[] = [
  { text: "npm run dev", delay: 800, isPrompt: true },
  { text: "", delay: 400 },
  { text: "> ready - started server on localhost:3000", delay: 600, isOutput: true },
  { text: "> Building portfolio...", delay: 500, isOutput: true },
  { text: "", delay: 300 },
  { text: "const developer = {", delay: 600, isPrompt: true },
  { text: "  name: \"Wesley Santuches\",", delay: 200, isPrompt: true },
  { text: "  role: \"Full Stack Developer\",", delay: 200, isPrompt: true },
  { text: "  focus: [\"SaaS\", \"Dashboards\", \"APIs\"],", delay: 250, isPrompt: true },
  { text: "}", delay: 300, isPrompt: true },
  { text: "", delay: 400 },
  { text: "// Building the next digital product...", delay: 700, isPrompt: true },
]

export function TerminalConsole({ mode = "card" }: TerminalConsoleProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let lastTime = performance.now()

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }

    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 }
    }

    if (mode === "background") {
      window.addEventListener("mousemove", onMouseMove)
      window.addEventListener("mouseleave", onMouseLeave)
    }

    interface Particle {
      x: number
      y: number
      speed: number
      baseSpeed: number
      baseAlpha: number
      alpha: number
      size: number
      baseSize: number
      symbol: string
      isRed: boolean
      trail: { x: number; y: number; alpha: number }[]
    }

    const particles: Particle[] = []
    const GREEN = "#00ff41"
    const RED = "#ff0040"

    const init = () => {
      const w = mode === "background" ? window.innerWidth : canvas.getBoundingClientRect().width
      const h = mode === "background" ? window.innerHeight : canvas.getBoundingClientRect().height
      canvas.width = w * 2
      canvas.height = h * 2
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.scale(2, 2)

      const isMobile = w < 768
      const count = mode === "background"
        ? (isMobile ? 60 : 220)
        : 30
      const symbolSet = mode === "background" ? codeSymbols : ["░", "▒", "▓"]

      particles.length = 0
      for (let i = 0; i < count; i++) {
        const baseAlpha = mode === "background"
          ? (isMobile ? 0.1 + Math.random() * 0.12 : 0.2 + Math.random() * 0.15)
          : 0.08 + Math.random() * 0.2
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          speed: mode === "background"
            ? 1.5 + Math.random() * 1.5
            : 0.3 + Math.random() * 0.5,
          baseSpeed: mode === "background"
            ? 1.5 + Math.random() * 1.5
            : 0.3 + Math.random() * 0.5,
          baseAlpha,
          alpha: baseAlpha,
          size: mode === "background"
            ? (isMobile ? 10 + Math.random() * 4 : 14 + Math.random() * 6)
            : 10 + Math.random() * 4,
          baseSize: mode === "background"
            ? (isMobile ? 10 + Math.random() * 4 : 14 + Math.random() * 6)
            : 10 + Math.random() * 4,
          symbol: symbolSet[Math.floor(Math.random() * symbolSet.length)],
          isRed: mode === "background" && Math.random() < 0.12,
          trail: [],
        })
      }
    }

    init()

    const animate = () => {
      if (!ctx || !canvas) return
      const rect = canvas.getBoundingClientRect()

      const now = performance.now()
      const dt = Math.min((now - lastTime) / 16.67, 3)
      lastTime = now

      ctx.clearRect(0, 0, rect.width, rect.height)

      const { x: mx, y: my } = mouseRef.current
      const hoverRadius = 100

      ctx.textAlign = "center"

      particles.forEach((p) => {
        if (mode === "background") {
          ctx.font = `${p.size}px JetBrains Mono, monospace`
        } else {
          ctx.font = "11px JetBrains Mono, monospace"
        }
        const dx = p.x - mx
        const dy = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        const isHovered = dist < hoverRadius

        if (mode === "background") {
          const hoverFactor = isHovered ? 1 - dist / hoverRadius : 0
          p.alpha = Math.min(p.baseAlpha + hoverFactor * 0.8, 1)
          p.speed = p.baseSpeed * (1 - hoverFactor * 0.25)
          const sizeBoost = hoverFactor * 10
          p.size = p.baseSize + sizeBoost

          p.trail.push({ x: p.x, y: p.y, alpha: p.alpha * 0.15 })
          if (p.trail.length > 6) p.trail.shift()

          p.trail.forEach((t, ti) => {
            const fade = ti / p.trail.length
            ctx.fillStyle = p.isRed
              ? `rgba(255, 0, 64, ${t.alpha * fade * 0.3})`
              : `rgba(0, 255, 65, ${t.alpha * fade * 0.3})`
            ctx.globalAlpha = t.alpha * fade * 0.4
            ctx.fillText(p.symbol, t.x, t.y)
          })

          ctx.globalAlpha = 1
          ctx.fillStyle = p.isRed ? RED : GREEN

          if (isHovered && hoverFactor > 0.3) {
            ctx.shadowColor = p.isRed ? RED : GREEN
            ctx.shadowBlur = 15 * hoverFactor
          } else {
            ctx.shadowBlur = 0
          }
        } else {
          const c = "124, 58, 237"
          ctx.fillStyle = `rgba(${c}, ${p.alpha})`
        }

        ctx.globalAlpha = p.alpha
        ctx.fillText(p.symbol, p.x, p.y)

        if (mode === "background") {
          const tailCount = isHovered ? 3 : 1
          for (let i = 1; i <= tailCount; i++) {
            const ty = p.y - i * (12 + p.speed * 2)
            if (ty > -20) {
              const tailAlpha = p.alpha * 0.08 / i
              ctx.globalAlpha = tailAlpha
              ctx.shadowBlur = 0
              ctx.fillStyle = p.isRed ? RED : GREEN
              ctx.fillText(p.symbol, p.x, ty)
            }
          }
        }

        ctx.shadowBlur = 0
        ctx.globalAlpha = 1
        p.y += p.speed * dt
        if (p.y > rect.height + 30) {
          p.y = -20
          p.x = Math.random() * rect.width
          p.symbol = mode === "background"
            ? codeSymbols[Math.floor(Math.random() * codeSymbols.length)]
            : ["░", "▒", "▓"][Math.floor(Math.random() * 3)]
          p.trail = []
        }
      })
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0

      animationId = requestAnimationFrame(animate)
    }

    animate()

    const observer = new ResizeObserver(init)
    if (containerRef.current) observer.observe(containerRef.current)

    return () => {
      cancelAnimationFrame(animationId)
      observer.disconnect()
      if (mode === "background") {
        window.removeEventListener("mousemove", onMouseMove)
        window.removeEventListener("mouseleave", onMouseLeave)
      }
    }
  }, [mode])

  if (mode === "background") {
    return (
      <>
        <div
          ref={containerRef}
          className="absolute inset-0 overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      </>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-xl border border-border bg-black/40 backdrop-blur-sm"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <div className="h-3 w-3 rounded-full bg-red-500/70" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
          <div className="h-3 w-3 rounded-full bg-green-500/70" />
          <span className="ml-2 text-xs text-muted-foreground font-mono">
            terminal — zsh
          </span>
        </div>

        <pre className="overflow-x-auto p-4 text-xs sm:text-sm leading-relaxed">
          <code>
            {lines.map((line, i) => (
              <div
                key={i}
                className={`${
                  line.isOutput
                    ? "text-green-400/80"
                    : line.isPrompt
                      ? "text-muted-foreground"
                      : ""
                }`}
                style={{
                  animation: `fadeIn 0.3s ease-out ${(line.delay / 1000 + lines
                    .slice(0, i)
                    .reduce((a, l) => a + l.delay / 1000 + 0.1, 0)).toFixed(1)}s both`,
                }}
              >
                {line.isPrompt && !line.isOutput && line.text ? (
                  <>
                    <span className="text-secondary">$ </span>
                    <span className="text-foreground/90">{line.text}</span>
                  </>
                ) : (
                  <span>{line.text}</span>
                )}
                {i === lines.length - 1 && (
                  <span className="ml-1 animate-pulse text-primary">▌</span>
                )}
              </div>
            ))}
          </code>
        </pre>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
  )
}

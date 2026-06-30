"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

const bootLines: { text: string; delay: number; type?: "system" | "ok" | "warn" | "info" }[] = [
  { text: "Wesley.dev Terminal v1.0.0", delay: 300, type: "info" },
  { text: "Initializing system...", delay: 800, type: "system" },
  { text: "Loading kernel modules...", delay: 1300, type: "system" },
  { text: "  [OK] cpu_init", delay: 1600, type: "ok" },
  { text: "  [OK] memory_manager", delay: 1900, type: "ok" },
  { text: "  [OK] filesystem_mount", delay: 2200, type: "ok" },
  { text: "Starting services...", delay: 2600, type: "system" },
  { text: "  [OK] ssh_daemon", delay: 2900, type: "ok" },
  { text: "  [OK] networking", delay: 3200, type: "ok" },
  { text: "  [WARN] firewall — port 22 already in use", delay: 3600, type: "warn" },
  { text: "  [OK] display_manager", delay: 4000, type: "ok" },
  { text: "Authenticating session...", delay: 4400, type: "system" },
  { text: "  [OK] session_token_validated", delay: 4800, type: "ok" },
  { text: "", delay: 5100 },
  { text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", delay: 5200 },
  { text: "  ACCESS GRANTED", delay: 5600, type: "info" },
  { text: "", delay: 5700 },
  { text: "  Bem-vindo, Wesley.", delay: 6100, type: "info" },
  { text: "  ~/portfolio $ _", delay: 6800, type: "system" },
]

export function TerminalLoader({ onFinish }: { onFinish: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0)
  const [showCursor, setShowCursor] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)
  const advanceRef = useRef<() => void>(() => {})

  useEffect(() => {
    advanceRef.current = () => {
      setVisibleLines((prev) => {
        if (prev >= bootLines.length) {
          setTimeout(() => {
            setShowCursor(true)
            setTimeout(() => setFadeOut(true), 800)
            setTimeout(onFinish, 2000)
          }, 400)
          return prev
        }
        const nextDelay = bootLines[prev]?.delay ?? 300
        setTimeout(() => advanceRef.current?.(), nextDelay)
        return prev + 1
      })
    }

    const timer = setTimeout(() => advanceRef.current?.(), 200)
    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    <AnimatePresence>
      {!fadeOut && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0f]"
        >
          <div className="w-full max-w-2xl px-6 sm:px-10">
            <div className="font-mono text-xs sm:text-sm leading-relaxed">
              {bootLines.slice(0, visibleLines).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                  className={
                    line.type === "ok"
                      ? "text-accent"
                      : line.type === "warn"
                        ? "text-yellow-400"
                        : line.type === "info"
                          ? "text-primary"
                          : "text-muted-foreground"
                  }
                >
                  {line.text || "\u00A0"}
                </motion.div>
              ))}
              {showCursor && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-primary"
                >
                  <span className="cursor-blink" />
                </motion.span>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

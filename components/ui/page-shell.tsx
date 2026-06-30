"use client"

import { useState, useEffect } from "react"
import { TerminalLoader } from "@/components/ui/terminal-loader"

export function PageShell({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        if (sessionStorage.getItem("portfolio-loaded")) {
          setLoading(false)
        }
      } catch {
        setLoading(false)
      }
    }, 0)
    return () => clearTimeout(id)
  }, [])

  return (
    <>
      {loading && (
        <TerminalLoader
          onFinish={() => {
            try {
              sessionStorage.setItem("portfolio-loaded", "true")
            } catch {
              // sessionStorage unavailable
            }
            setLoading(false)
          }}
        />
      )}
      <div style={{ display: loading ? "none" : undefined }}>
        {children}
      </div>
    </>
  )
}

"use client"

import type { ReactNode } from "react"

interface TerminalWindowProps {
  title: string
  children: ReactNode
  className?: string
}

export function TerminalWindow({ title, children, className = "" }: TerminalWindowProps) {
  return (
    <div className={`terminal-window ${className}`}>
      <div className="terminal-header">
        <div className="window-dot red" />
        <div className="window-dot yellow" />
        <div className="window-dot green" />
        <span className="ml-2 text-xs text-muted-foreground font-mono truncate">
          {title}
        </span>
      </div>
      <div>
        {children}
      </div>
    </div>
  )
}

"use client"

import { Component, type ReactNode, type ErrorInfo } from "react"

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("[ErrorBoundary]", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback
      return (
        <div className="terminal-window mx-auto max-w-lg my-8">
          <div className="terminal-header">
            <div className="window-dot red" />
            <div className="window-dot yellow" />
            <div className="window-dot green" />
            <span className="ml-2 text-xs text-muted-foreground font-mono truncate">
              ~/errors/crash.log
            </span>
          </div>
          <div className="p-6 text-center font-mono text-xs">
            <p className="syntax-keyword mb-2">Error caught</p>
            <p className="text-muted-foreground mb-4">
              {this.state.error?.message || "Algo deu errado"}
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="rounded-lg border border-border bg-muted/20 px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
            >
              ./retry.sh
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

"use client"

import { useEffect } from "react"

export function WebVitals() {
  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          console.log(`[WebVital] ${entry.name}: ${entry.startTime}ms`)
        })
      })
      observer.observe({ type: "LCP", buffered: true })
      observer.observe({ type: "FID", buffered: true })
      observer.observe({ type: "CLS", buffered: true })
    } catch {
      // PerformanceObserver not supported
    }
  }, [])

  return null
}

"use client"

import { useState, useEffect, useRef } from "react"

interface UseTypewriterOptions {
  texts: string[]
  typeSpeed?: number
  deleteSpeed?: number
  pauseDuration?: number
  startDelay?: number
}

export function useTypewriter({
  texts,
  typeSpeed = 70,
  deleteSpeed = 40,
  pauseDuration = 4000,
  startDelay = 600,
}: UseTypewriterOptions) {
  const [displayText, setDisplayText] = useState("")
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    let currentTextIndex = 0
    let currentCharIndex = 0
    let isDeleting = false

    const step = () => {
      const currentText = texts[currentTextIndex]

      if (!isDeleting) {
        if (currentCharIndex < currentText.length) {
          currentCharIndex++
          setDisplayText(currentText.slice(0, currentCharIndex))
          timeoutRef.current = setTimeout(step, typeSpeed)
        } else {
          isDeleting = true
          timeoutRef.current = setTimeout(step, pauseDuration)
        }
      } else {
        if (currentCharIndex > 0) {
          currentCharIndex--
          setDisplayText(currentText.slice(0, currentCharIndex))
          timeoutRef.current = setTimeout(step, deleteSpeed)
        } else {
          isDeleting = false
          currentTextIndex = (currentTextIndex + 1) % texts.length
          timeoutRef.current = setTimeout(step, 500)
        }
      }
    }

    const startTimeout = setTimeout(() => {
      timeoutRef.current = setTimeout(step, 0)
    }, startDelay)

    return () => {
      clearTimeout(startTimeout)
      clearTimeout(timeoutRef.current)
    }
  }, [texts, typeSpeed, deleteSpeed, pauseDuration, startDelay])

  return { displayText }
}

'use client'

import { useState, useEffect } from 'react'

interface TypingTextProps {
  text: string
  speed?: number // milliseconds per character
  delay?: number // initial delay before typing starts
}

export function TypingText({ text, speed = 50, delay = 0 }: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [index, setIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500) // Blinking cursor

    const typingTimeout = setTimeout(() => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index))
        setIndex((prev) => prev + 1)
      }
    }, delay + speed) // Add initial delay

    return () => {
      clearTimeout(typingTimeout)
      clearInterval(cursorInterval)
    }
  }, [index, text, speed, delay])

  return (
    <span className="whitespace-pre-wrap">
      {displayedText}
      {showCursor && <span className="animate-pulse">_</span>}
    </span>
  )
}

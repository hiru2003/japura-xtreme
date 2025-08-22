"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface BatElement {
  id: number
  x: number
  y: number
  delay: number
  duration: number
}

export function BatmanElements() {
  const [elements, setElements] = useState<BatElement[]>([])
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setIsReducedMotion(mediaQuery.matches)

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleReducedMotionChange)

    // Create Batman-themed elements - ONLY BATS
    const newElements: BatElement[] = []
    const elementCount = isReducedMotion ? 8 : 15 // Much more bats

    for (let i = 0; i < elementCount; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 5,
        duration: isReducedMotion ? 25 + Math.random() * 10 : 20 + Math.random() * 10,
      })
    }
    setElements(newElements)

    return () => {
      mediaQuery.removeEventListener("change", handleReducedMotionChange)
    }
  }, [isReducedMotion])

  // Don't render if reduced motion is preferred
  if (isReducedMotion) {
    return null
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute text-accent/70 text-6xl drop-shadow-[0_0_20px_rgba(255,127,0,0.8)]" // Much higher opacity and bigger size
          initial={{ x: `${element.x}vw`, y: `${element.y}vh`, opacity: 0 }}
          animate={{
            x: [`${element.x}vw`, `${(element.x + 30) % 100}vw`, `${element.x}vw`], // Increased movement range
            y: [`${element.y}vh`, `${(element.y + 25) % 100}vh`, `${element.y}vh`], // Increased movement range
            opacity: [0, 0.7, 0], // Much higher max opacity
            rotate: [0, 20, -20, 0], // Increased rotation
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          🦇
        </motion.div>
      ))}
    </div>
  )
}

// Batman-themed geometric shapes - REMOVED, keeping only bats
export function BatmanShapes() {
  return null // Removed all shapes
}

// Gotham city skyline silhouette - REMOVED
export function GothamSkyline() {
  return null // Removed skyline
}

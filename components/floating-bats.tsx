"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Bat {
  id: number
  x: number
  y: number
  delay: number
  duration: number
}

export function FloatingBats() {
  const [bats, setBats] = useState<Bat[]>([])
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setIsReducedMotion(mediaQuery.matches)

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleReducedMotionChange)

    // Reduced number of bats for better performance
    const batCount = isReducedMotion ? 2 : 4 // Reduced from 8
    const newBats: Bat[] = []
    
    for (let i = 0; i < batCount; i++) {
      newBats.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 5,
        duration: isReducedMotion ? 20 + Math.random() * 10 : 15 + Math.random() * 10, // Slower for reduced motion
      })
    }
    setBats(newBats)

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
      {bats.map((bat) => (
        <motion.div
          key={bat.id}
          className="absolute text-accent/20 text-2xl"
          initial={{ x: `${bat.x}vw`, y: `${bat.y}vh`, opacity: 0 }}
          animate={{
            x: [`${bat.x}vw`, `${(bat.x + 30) % 100}vw`, `${bat.x}vw`], // Reduced movement range
            y: [`${bat.y}vh`, `${(bat.y + 20) % 100}vh`, `${bat.y}vh`], // Reduced movement range
            opacity: [0, 0.2, 0], // Reduced opacity
          }}
          transition={{
            duration: bat.duration,
            delay: bat.delay,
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

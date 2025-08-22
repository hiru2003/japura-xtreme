"use client"

import { useEffect, useRef, useState } from "react"

interface BatmanParticle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  life: number
  maxLife: number
}

export function BatmanParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<BatmanParticle[]>([])
  const animationRef = useRef<number>()
  const [isVisible, setIsVisible] = useState(true)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setIsReducedMotion(mediaQuery.matches)

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleReducedMotionChange)

    // Intersection Observer to pause animation when not visible
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    const canvas = canvasRef.current
    if (canvas) {
      observer.observe(canvas)
    }

    return () => {
      mediaQuery.removeEventListener("change", handleReducedMotionChange)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createParticles = () => {
      const particles: BatmanParticle[] = []
      // Much more particles for better bat coverage
      const particleCount = isReducedMotion 
        ? Math.floor((canvas.width * canvas.height) / 40000) // More particles
        : Math.floor((canvas.width * canvas.height) / 20000) // Much more particles

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5, // Slightly faster movement
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 4 + 2, // Much larger particles
          opacity: Math.random() * 0.8 + 0.3, // Much higher opacity
          life: Math.random() * 100,
          maxLife: 100 + Math.random() * 100,
        })
      }

      particlesRef.current = particles
    }

    const drawBatSymbol = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, opacity: number) => {
      ctx.save()
      ctx.globalAlpha = opacity
      ctx.strokeStyle = "#ff7f00"
      ctx.lineWidth = 3 // Much thicker lines
      
      // Enhanced bat symbol with better visibility
      ctx.beginPath()
      ctx.moveTo(x, y - size)
      ctx.lineTo(x - size/2, y)
      ctx.lineTo(x, y + size)
      ctx.lineTo(x + size/2, y)
      ctx.closePath()
      ctx.stroke()
      
      // Add strong glow effect
      ctx.shadowColor = "#ff7f00"
      ctx.shadowBlur = 12
      ctx.stroke()
      
      // Add fill for better visibility
      ctx.fillStyle = `rgba(255, 127, 0, ${opacity * 0.3})`
      ctx.fill()
      
      ctx.restore()
    }

    const animate = () => {
      if (!isVisible || isReducedMotion) {
        animationRef.current = requestAnimationFrame(animate)
        return
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles - ONLY BATS
      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy
        particle.life++

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // Fade out over time
        const lifeRatio = particle.life / particle.maxLife
        particle.opacity = Math.max(0, 0.9 * (1 - lifeRatio)) // Much higher max opacity

        // Reset particle if it's dead
        if (particle.life >= particle.maxLife) {
          particle.x = Math.random() * canvas.width
          particle.y = Math.random() * canvas.height
          particle.life = 0
          particle.opacity = Math.random() * 0.8 + 0.3 // Much higher reset opacity
        }

        // Draw bat symbol
        drawBatSymbol(ctx, particle.x, particle.y, particle.size, particle.opacity)

        // Enhanced connections with better visibility
        if (index % 2 === 0) { // More frequent connections
          particlesRef.current.slice(index + 1, index + 5).forEach((otherParticle) => {
            const dx = particle.x - otherParticle.x
            const dy = particle.y - otherParticle.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 100) { // Larger connection distance
              ctx.save()
              ctx.strokeStyle = `rgba(255, 127, 0, ${0.15 * (1 - distance / 100)})` // Higher opacity
              ctx.lineWidth = 1.2 // Thicker lines
              ctx.shadowColor = "#ff7f00"
              ctx.shadowBlur = 5
              ctx.beginPath()
              ctx.moveTo(particle.x, particle.y)
              ctx.lineTo(otherParticle.x, otherParticle.y)
              ctx.stroke()
              ctx.restore()
            }
          })
        }
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    resizeCanvas()
    createParticles()
    animate()

    const handleResize = () => {
      resizeCanvas()
      createParticles()
    }

    window.addEventListener("resize", handleResize)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener("resize", handleResize)
    }
  }, [isVisible, isReducedMotion])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />
}

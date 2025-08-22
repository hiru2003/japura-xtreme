"use client"

import { useEffect, useRef, useState } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  life: number
  maxLife: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>()
  const mouseRef = useRef({ x: 0, y: 0 })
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
      const particles: Particle[] = []
      // Reduced particle count for better performance
      const particleCount = isReducedMotion 
        ? Math.floor((canvas.width * canvas.height) / 50000) // Very few particles
        : Math.floor((canvas.width * canvas.height) / 25000) // Reduced from 12000

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5, // Reduced velocity
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 0.5, // Smaller particles
          opacity: Math.random() * 0.4 + 0.1, // Lower opacity
          life: Math.random() * 100,
          maxLife: 100 + Math.random() * 100,
        })
      }

      particlesRef.current = particles
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (isReducedMotion) return // Skip mouse interaction if reduced motion
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      if (!isVisible || isReducedMotion) {
        animationRef.current = requestAnimationFrame(animate)
        return
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Simplified gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) / 2,
      )
      gradient.addColorStop(0, "rgba(10, 10, 10, 1)")
      gradient.addColorStop(0.5, "rgba(5, 5, 5, 0.9)")
      gradient.addColorStop(1, "rgba(0, 0, 0, 1)")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles with reduced complexity
      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy
        particle.life++

        // Simplified mouse interaction (only if not reduced motion)
        if (!isReducedMotion) {
          const dx = mouseRef.current.x - particle.x
          const dy = mouseRef.current.y - particle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) { // Reduced interaction radius
            const force = (100 - distance) / 100
            particle.vx += (dx / distance) * force * 0.005 // Reduced force
            particle.vy += (dy / distance) * force * 0.005
          }
        }

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // Fade out over time
        const lifeRatio = particle.life / particle.maxLife
        particle.opacity = Math.max(0, 0.6 * (1 - lifeRatio)) // Reduced max opacity

        // Reset particle if it's dead
        if (particle.life >= particle.maxLife) {
          particle.x = Math.random() * canvas.width
          particle.y = Math.random() * canvas.height
          particle.life = 0
          particle.opacity = Math.random() * 0.4 + 0.1
        }

        // Simplified particle drawing
        ctx.save()
        ctx.globalCompositeOperation = "screen"

        // Main particle only (removed glow effect for performance)
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 127, 0, ${particle.opacity})`
        ctx.fill()

        ctx.restore()

        // Reduced connection drawing (only every 3rd particle)
        if (index % 3 === 0) {
          particlesRef.current.slice(index + 1, index + 4).forEach((otherParticle) => {
            const dx = particle.x - otherParticle.x
            const dy = particle.y - otherParticle.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 80) { // Reduced connection distance
              ctx.save()
              ctx.globalCompositeOperation = "screen"
              ctx.strokeStyle = `rgba(255, 127, 0, ${0.05 * (1 - distance / 80)})` // Reduced opacity
              ctx.lineWidth = 0.3 // Thinner lines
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
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [isVisible, isReducedMotion])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />
}

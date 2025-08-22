import { useEffect, useState } from "react"

export function usePerformance() {
  const [isReducedMotion, setIsReducedMotion] = useState(false)
  const [isLowPowerMode, setIsLowPowerMode] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setIsReducedMotion(reducedMotionQuery.matches)

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches)
    }

    // Check for low power mode (if available)
    const lowPowerQuery = window.matchMedia("(prefers-reduced-data: reduce)")
    setIsLowPowerMode(lowPowerQuery.matches)

    const handleLowPowerChange = (e: MediaQueryListEvent) => {
      setIsLowPowerMode(e.matches)
    }

    // Check device performance
    const checkDevicePerformance = () => {
      const hardwareConcurrency = navigator.hardwareConcurrency || 4
      const memory = (navigator as any).deviceMemory || 4
      
      // Consider it low performance if less than 4 cores or 4GB RAM
      const isLowPerformance = hardwareConcurrency < 4 || memory < 4
      setIsLowPowerMode(prev => prev || isLowPerformance)
    }

    checkDevicePerformance()

    reducedMotionQuery.addEventListener("change", handleReducedMotionChange)
    lowPowerQuery.addEventListener("change", handleLowPowerChange)

    return () => {
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange)
      lowPowerQuery.removeEventListener("change", handleLowPowerChange)
    }
  }, [])

  return {
    isReducedMotion,
    isLowPowerMode,
    shouldReduceAnimations: isReducedMotion || isLowPowerMode,
  }
}

"use client"
import React, { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

type TimelineItem = {
  title: string
  time?: string
  date?: string
  description?: string
  location?: string
  type?: string
}

export default function TimelineWithProgress({ items }: { items: TimelineItem[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)
  const itemRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const update = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()

      const total = rect.height + window.innerHeight
      const visible = window.innerHeight - rect.top
      let p = visible / total
      p = Math.min(Math.max(p, 0), 1)
      setProgress(p)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement
          if (entry.isIntersecting) target.dataset.visible = "true"
        })
      },
      { root: null, rootMargin: "0px", threshold: 0.2 }
    )

    itemRefs.current.forEach((el) => {
      if (el) obs.observe(el)
    })

    return () => obs.disconnect()
  }, [items])

  return (
    <div ref={containerRef} className="relative py-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative pl-12">
          {/* Track */}
          <div className="absolute left-5 top-0 bottom-0 w-1 bg-accent/20 rounded">
            <div
              className="absolute left-0 top-0 w-full bg-accent rounded origin-top"
              style={{ height: `${progress * 100}%`, transition: "height 300ms linear" }}
            />
          </div>

          {/* Items */}
          <div className="space-y-10">
            {items.map((ev, idx) => (
              <div
                key={idx}
                ref={(el) => (itemRefs.current[idx] = el)}
                data-visible="false"
                className="flex items-start gap-6"
              >
                {/* Dot + time */}
                <div className="w-12 flex flex-col items-center">
                  <div className="relative">
                    <div
                      className="w-5 h-5 rounded-full border-2 border-accent bg-background transform"
                      style={{
                        transform: (itemRefs.current[idx]?.dataset.visible === "true") ? "scale(1)" : "scale(0.6)",
                        transition: "transform 400ms cubic-bezier(.2,.9,.2,1)",
                      }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground text-center">
                    <div className="font-semibold text-foreground">{ev.time}</div>
                    <div className="">{ev.date}</div>
                  </div>
                </div>

                {/* Card */}
                <motion.div
                  className="flex-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={(itemRefs.current[idx]?.dataset.visible === "true") ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, ease: "easeOut", delay: idx * 0.06 }}
                >
                  <Card className="p-6 bg-card/80 backdrop-blur-sm border-accent/30 hover:border-accent/60 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-bold text-foreground">{ev.title}</h3>
                      </div>
                      <div className="text-sm text-muted-foreground">{ev.location}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{ev.description}</p>
                  </Card>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
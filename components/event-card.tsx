"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface EventCardProps {
  title: string
  description: string
  date: string
  time: string
  location: string
  category: string
  prizes: string[]
  requirements: string[]
  index: number
}

export function EventCard({
  title,
  description,
  date,
  time,
  location,
  category,
  prizes,
  requirements,
  index,
}: EventCardProps) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
    >
      <Card className="p-6 bg-card/80 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300 h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-semibold">{category}</div>
          <div className="text-accent text-2xl">⚡</div>
        </div>

        <h3 className="text-2xl font-bold mb-3 text-glow">{title}</h3>
        <p className="text-muted-foreground mb-4 leading-relaxed">{description}</p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-accent">📅</span>
            <span className="text-sm">
              {date} at {time}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-accent">📍</span>
            <span className="text-sm">{location}</span>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold mb-2 text-accent">Prizes:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {prizes.map((prize, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-accent">•</span>
                {prize}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-semibold mb-2 text-accent">Requirements:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {requirements.map((req, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-accent">•</span>
                {req}
              </li>
            ))}
          </ul>
        </div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button className="w-full glow-effect">Register for Event</Button>
        </motion.div>
      </Card>
    </motion.div>
  )
}

"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

interface TimelineEventProps {
  title: string
  time: string
  date: string
  description: string
  location: string
  type: "workshop" | "competition" | "ceremony" | "break"
  index: number
}

export function TimelineEvent({ title, time, date, description, location, type, index }: TimelineEventProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "workshop":
        return "🛠️"
      case "competition":
        return "⚔️"
      case "ceremony":
        return "🏆"
      case "break":
        return "☕"
      default:
        return "📅"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "workshop":
        return "border-blue-500/50"
      case "competition":
        return "border-accent/50"
      case "ceremony":
        return "border-yellow-500/50"
      case "break":
        return "border-green-500/50"
      default:
        return "border-accent/50"
    }
  }

  return (
    <motion.div
      className="flex items-center gap-6 mb-8"
      initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      {/* Timeline line and dot */}
      <div className="flex flex-col items-center">
        <motion.div
          className="w-4 h-4 rounded-full bg-accent shadow-lg shadow-accent/50"
          whileHover={{ scale: 1.5 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
        {index < 7 && <div className="w-0.5 h-16 bg-gradient-to-b from-accent to-accent/20 mt-2" />}
      </div>

      {/* Event card */}
      <motion.div className="flex-1" whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
        <Card
          className={`p-6 bg-card/80 backdrop-blur-sm ${getTypeColor(type)} hover:border-accent transition-all duration-300`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getTypeIcon(type)}</span>
              <div>
                <h3 className="text-xl font-bold text-foreground">{title}</h3>
                <p className="text-accent font-semibold">
                  {date}  {/*{date}.{time}*/}
                </p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground bg-muted/20 px-3 py-1 rounded-full"></div> {/*location*/}
          </div>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </Card>
      </motion.div>
    </motion.div>
  )
}

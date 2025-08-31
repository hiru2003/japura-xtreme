"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

export function LeaderboardStats() {
  const stats = [
    {
      label: "Total Teams",
      value: "200+",
      icon: "👥",
      color: "text-blue-400",
    },
    {
      label: "Active Submissions",
      value: "00",
      icon: "⚡",
      color: "text-green-400",
    },
    {
      label: "Completed Projects",
      value: "00",
      icon: "✅",
      color: "text-accent",
    },
    {
      label: "Hours Remaining",
      value: "24",
      icon: "⏰",
      color: "text-red-400",
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
        >
          <Card className="p-4 bg-card/80 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300 text-center">
            <motion.div
              className="text-2xl mb-2"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 2 }}
            >
              {stat.icon}
            </motion.div>
            <motion.div
              className={`text-2xl font-bold mb-1 ${stat.color}`}
              animate={{ textShadow: ["0 0 5px currentColor", "0 0 10px currentColor", "0 0 5px currentColor"] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              {stat.value}
            </motion.div>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

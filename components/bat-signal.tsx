"use client"

import { motion } from "framer-motion"

export function BatSignal() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <div className="w-96 h-96 rounded-full bg-gradient-radial from-accent/20 via-accent/5 to-transparent blur-sm" />
        <motion.svg
          className="absolute inset-0 w-96 h-96"
          viewBox="0 0 100 100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <path
            d="M50 20 C35 25, 25 35, 25 50 C25 65, 35 75, 50 80 C65 75, 75 65, 75 50 C75 35, 65 25, 50 20 Z M50 30 C40 35, 35 40, 35 50 C35 60, 40 65, 50 70 C60 65, 65 60, 65 50 C65 40, 60 35, 50 30 Z"
            fill="currentColor"
            className="text-accent/30"
          />
          <path
            d="M50 35 L45 45 L40 40 L35 50 L40 60 L45 55 L50 65 L55 55 L60 60 L65 50 L60 40 L55 45 Z"
            fill="currentColor"
            className="text-accent/50"
          />
        </motion.svg>
      </motion.div>
    </div>
  )
}

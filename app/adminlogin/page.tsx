"use client"

import { AnimatedBackground } from "@/components/animated-background"
import ExportRegistrationsButton from "@/components/export-registrations-button"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"
import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function AdminLoginPage() {
  const [password, setPassword] = useState("")
  const [authorized, setAuthorized] = useState(false)
  const [error, setError] = useState("")

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault()
    if (password.trim() === "!@jpuraxtreme@2025!") {
      setAuthorized(true)
      setError("")
    } else {
      setAuthorized(false)
      setError("Invalid code. Access denied.")
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden">
        <AnimatedBackground />

        {/* Navigation */}
        <motion.nav
          className="relative z-20 flex justify-between items-center px-4 pt-1 pb-2"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div className="flex items-center" whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <img
              src="/j'Xtreme2.0Flyers[2].png"
              alt="J'pura Xtreme 2.0 Logo"
              className="h-48 w-auto object-contain"
              style={{ maxHeight: "100px" }}
            />
          </motion.div>
          <div className="flex gap-4 items-center">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">Home</Link>
            <Link href="/events" className="text-foreground hover:text-accent transition-colors">Events</Link>
            <Link href="/register" className="text-foreground hover:text-accent transition-colors">Register</Link>
          </div>
        </motion.nav>

        {/* Content */}
        <section className="relative z-10 px-6 pb-20">
          <div className="max-w-4xl mx-auto">
            <motion.h1
              className="text-3xl md:text-5xl font-bold mb-6 text-glow text-center"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              Admin Panel
            </motion.h1>

            {!authorized ? (
              <motion.form
                onSubmit={handleUnlock}
                className="mx-auto max-w-md grid grid-cols-1 gap-3 p-4 rounded-xl bg-card/80 border border-accent/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-sm text-muted-foreground text-center">Enter admin code to unlock exports</p>
                <Input
                  type="password"
                  placeholder="Enter admin code"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 border-border focus:border-accent"
                />
                {error && (
                  <p className="text-xs text-destructive text-center">{error}</p>
                )}
                <Button type="submit" className="w-full">Unlock</Button>
              </motion.form>
            ) : (
              <div className="flex justify-center">
                <ExportRegistrationsButton />
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  )
}




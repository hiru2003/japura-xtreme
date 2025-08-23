"use client"

import { AnimatedBackground } from "@/components/animated-background"
import { LeaderboardTable } from "@/components/leaderboard-table"
import { LeaderboardStats } from "@/components/leaderboard-stats"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function LeaderboardPage() {
  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden">
        <AnimatedBackground />

        {/* Navigation */}
        <motion.nav
          className="relative z-10 flex justify-between items-center p-6"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Link href="/" className="text-2xl font-bold text-accent hover:scale-105 transition-transform">
            J'pura Xtreme 2.0
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/events" className="text-foreground hover:text-accent transition-colors">
              Events
            </Link>
            <Link href="/register">
              <Button className="glow-effect">Register Now</Button>
            </Link>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="relative z-10 py-12 px-6 text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 text-glow"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            HALL OF
            <br />
            <span className="text-accent">LEGENDS</span>
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Witness the rise of digital warriors as they battle through code and innovation. The leaderboard updates in
            real-time as teams push their limits.
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <motion.div
              className="w-2 h-2 bg-accent rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            />
            <span>Live Updates</span>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="relative z-10 px-6">
          <div className="max-w-6xl mx-auto">
            <LeaderboardStats />
          </div>
        </section>

        {/* Leaderboard */}
        <section className="relative z-10 px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-center mb-2 text-glow">Current Rankings</h2>
              <p className="text-center text-muted-foreground">
                Rankings are based on project completion, code quality, innovation, and presentation scores.
              </p>
            </motion.div>

            <LeaderboardTable />

            {/* Footer Info */}
            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 0.8 }}
            >
              <p className="text-muted-foreground mb-4">
                Leaderboard updates every 5 minutes during the hackathon. Final rankings will be announced at the
                closing ceremony.
              </p>
              <div className="flex justify-center gap-4">
                <Link href="/events">
                  <Button
                    variant="outline"
                    className="border-accent text-accent hover:bg-accent hover:text-background bg-transparent"
                  >
                    View Events
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="glow-effect">Join the Competition</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  )
}

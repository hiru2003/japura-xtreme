"use client"

import { AnimatedBackground } from "@/components/animated-background"
import { BatSignal } from "@/components/bat-signal"
import { FloatingBats } from "@/components/floating-bats"
import { BatmanElements, BatmanShapes, GothamSkyline } from "@/components/batman-elements"
import { BatmanParticles } from "@/components/batman-particles"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import Link from "next/link"
import { useEffect, useState } from "react"
import { TimelineEvent } from "@/components/timeline-event"

const timeline = [
  {
    title: "Registration & Welcome",
    time: "8:00 AM",
    date: "March 15",
    description:
      "Check-in, team formation, and opening ceremony. Get your Batman-themed swag and meet fellow participants.",
    location: "Main Auditorium",
    type: "ceremony" as const,
  },
  {
    title: "Hackathon Kickoff",
    time: "9:00 AM",
    date: "March 15",
    description:
      "Official start of the 48-hour coding marathon. Problem statements revealed and teams begin their journey.",
    location: "All Venues",
    type: "ceremony" as const,
  },
  {
    title: "Tech Workshops",
    time: "11:00 AM",
    date: "March 15",
    description:
      "Learn cutting-edge technologies from industry experts. Sessions on React, AI/ML, Mobile Dev, and Cybersecurity.",
    location: "Workshop Rooms",
    type: "workshop" as const,
  },
  {
    title: "Lunch Break",
    time: "1:00 PM",
    date: "March 15",
    description: "Fuel up with delicious food and network with other participants. Sponsored by Wayne Enterprises.",
    location: "Cafeteria",
    type: "break" as const,
  },
  {
    title: "Mentor Sessions",
    time: "3:00 PM",
    date: "March 15",
    description:
      "One-on-one guidance from industry mentors. Get expert advice on your project direction and implementation.",
    location: "Mentor Booths",
    type: "workshop" as const,
  },
  {
    title: "Midnight Coding",
    time: "12:00 AM",
    date: "March 16",
    description: "The night shift begins. Coffee, energy drinks, and pure determination fuel the coding warriors.",
    location: "All Venues",
    type: "competition" as const,
  },
  {
    title: "Final Presentations",
    time: "2:00 PM",
    date: "March 16",
    description: "Teams present their solutions to judges. Show off your hard work and innovative ideas.",
    location: "Main Auditorium",
    type: "competition" as const,
  },
  {
    title: "Awards Ceremony",
    time: "5:00 PM",
    date: "March 16",
    description: "Winners announced and prizes awarded. Celebrate the achievements of all participants.",
    location: "Main Auditorium",
    type: "ceremony" as const,
  },
]

export default function HomePage() {
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setIsReducedMotion(mediaQuery.matches)

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleReducedMotionChange)

    return () => {
      mediaQuery.removeEventListener("change", handleReducedMotionChange)
    }
  }, [])

  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden">
        {/* Performance-optimized Batman-themed background layers */}
        <AnimatedBackground />
        <BatmanParticles />
        <BatmanElements />
        <BatmanShapes />
        <GothamSkyline />
        <BatSignal />
        <FloatingBats />

        {/* Navigation */}
        <motion.nav
          className="relative z-10 flex justify-between items-center p-6"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="text-2xl font-bold text-accent"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            J'pura Xtreme 2.0
          </motion.div>
          <div className="flex gap-6 items-center">
            <Link href="/events" className="text-foreground hover:text-accent transition-colors">
              {/*Events*/}
            </Link>
            <Link href="/leaderboard" className="text-foreground hover:text-accent transition-colors">
              {/*Leaderboard*/}
            </Link>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/register">
                <Button className="glow-effect">Register Now</Button>
              </Link>
            </motion.div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] text-center px-6">
          <div className="max-w-4xl mx-auto">
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 text-glow"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              J'PURA
             <br/>
              <motion.span
                className="text-accent"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                XTREME 2.0
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              Enter the digital realm where innovation meets darkness. Code your way through the shadows and emerge
              victorious in Gotham's greatest hackathon.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/register">
                  <Button size="lg" className="glow-effect text-lg px-8 py-4">
                    REGISTRATION NOW
                  </Button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/events">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 py-4 border-accent text-accent hover:bg-accent hover:text-background bg-transparent"
                  >
                    VIEW EVENTS
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
        
        {/* Quick Info Cards */}
        <section className="relative z-10 px-6 pb-20">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2, duration: 0.8 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <Card className="p-6 bg-card/80 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300">
                <motion.div
                  className="text-accent text-3xl mb-4"
                  animate={isReducedMotion ? {} : { rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: isReducedMotion ? 0 : Number.POSITIVE_INFINITY, repeatDelay: 3 }}
                >
                  ⏰
                </motion.div>
                <h3 className="text-xl font-bold mb-2">48 Hours</h3>
                <p className="text-muted-foreground">
                  Two days of intense coding, innovation, and collaboration in the digital shadows of Gotham.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.3, duration: 0.8 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <Card className="p-6 bg-card/80 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300">
                <motion.div
                  className="text-accent text-3xl mb-4"
                  animate={isReducedMotion ? {} : { scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: isReducedMotion ? 0 : Number.POSITIVE_INFINITY, repeatDelay: 2 }}
                >
                  ⚡
                </motion.div>
                <h3 className="text-xl font-bold mb-2">Multiple Tracks</h3>
                <p className="text-muted-foreground">
                  Web Development, Mobile Apps, AI/ML, and Cybersecurity challenges await the brave.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2.6, duration: 0.8 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <Card className="p-6 bg-card/80 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all duration-300">
                <motion.div
                  className="text-accent text-3xl mb-4"
                  animate={isReducedMotion ? {} : { y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: isReducedMotion ? 0 : Number.POSITIVE_INFINITY }}
                >
                  🏆
                </motion.div>
                <h3 className="text-xl font-bold mb-2">Epic Prizes</h3>
                <p className="text-muted-foreground">
                  Win cutting-edge tech, mentorship opportunities, and eternal glory in the halls of Wayne Enterprises.
                </p>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="relative z-10 px-6 pb-20">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-4xl font-bold text-center mb-12 text-glow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Event Timeline
            </motion.h2>
            <div className="relative">
              {timeline.map((event, index) => (
                <TimelineEvent key={index} {...event} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Events Preview Section */}
        <motion.section
          className="relative z-10 py-20 px-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="max-w-6xl mx-auto text-center">
            <motion.h2
              className="text-4xl md:text-6xl font-bold mb-6 text-glow"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Choose Your Path
            </motion.h2>
            <p className="text-xl mb-12 text-muted-foreground max-w-3xl mx-auto">
              Four epic challenges await. Web Development, AI/ML Innovation, Mobile Apps, and Cybersecurity. Which will
              you conquer?
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/events">
                <Button size="lg" className="glow-effect text-xl px-12 py-6">
                  View All Events
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.section>

        {/* Call to Action Section */}
        <motion.section
          className="relative z-10 py-20 px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              className="text-4xl md:text-6xl font-bold mb-6 text-glow"
              animate={isReducedMotion ? {} : { textShadow: ["0 0 10px #ff7f00", "0 0 20px #ff7f00", "0 0 10px #ff7f00"] }}
              transition={{ duration: 2, repeat: isReducedMotion ? 0 : Number.POSITIVE_INFINITY }}
            >
              The Night Calls
            </motion.h2>
            <p className="text-xl mb-8 text-muted-foreground">
              Will you answer? Join the ranks of digital vigilantes and code your way to victory.
            </p>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Link href="/register">
                <Button size="lg" className="glow-effect text-xl px-12 py-6">
                  Begin Your Journey
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.section>

        <Footer />
      </div>
    </PageTransition>
  )
}
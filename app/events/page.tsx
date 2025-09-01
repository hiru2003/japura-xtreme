"use client"

import { AnimatedBackground } from "@/components/animated-background"
import { TimelineEvent } from "@/components/timeline-event"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

const timeline = [
  {
    title: "Registration Opening",
    time: "8:00 AM",
    date: "September 01",
    description:
      "Participants can sign up and form their teams as registration opens for all eligible students ready to embark on this exciting coding journey.",
    location: "Main Auditorium",
    type: "ceremony" as const,
  },
  {
    title: "Awareness Session",
    time: "9:00 AM",
    date: "September 10",
    description:
      "A dedicated session to guide participants through the hackathon process, rules, and expectations—ensuring everyone is prepared and inspired.",
    location: "All Venues",
    type: "ceremony" as const,
  },
  {
    title: "Registration Closing",
    time: "11:00 AM",
    date: "September 23",
    description:
      "Once the deadline is reached, registration is officially closed. Teams are finalized, and the stage is set.",
    location: "Workshop Rooms",
    type: "workshop" as const,
  },
  {
    title: "Hakathon Day",
    time: "1:00 PM",
    date: "September 24",
    description: "An 8-hour coding marathon designed to test participants’ logical thinking, problem-solving, and coding skills.",
    location: "Cafeteria",
    type: "break" as const,
  },
]

export default function EventsPage() {
  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden">
        <AnimatedBackground />

        {/* Navigation */}
        <motion.nav
          className="relative z-10 flex justify-between items-center p-6 pt-1 pb-2"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
          <img 
                src="/j'Xtreme2.0Flyers[1].png" 
                alt="J'pura Xtreme 2.0 Logo" 
                className="h-48 w-auto object-contain"
                style={{ maxHeight: '100px' }}
              />
              </motion.div>
          <div className="flex gap-6 items-center">
            <Link href="/" className="glow-effect">
              <Button className="glow-effect">Home</Button>
            </Link>
            
           {/* <Link href="/register">
              <Button className="glow-effect">Register Now</Button>
            </Link>*/}
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="relative z-10 py-20 px-6 text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 text-glow"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            HACKATHON
            <br />
            <span className="text-accent">EVENTS</span>
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Choose your battlefield and prove your worth in the digital realm. Multiple tracks await the brave souls
            ready to code through the night.
          </motion.p>
        </section>

        {/* Events Grid removed as requested */}

        {/* Timeline Section */}
        <section className="relative z-10 px-6 pb-20">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-4xl font-bold text-center mb-12 text-glow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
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

        <Footer />
      </div>
    </PageTransition>
  )
}

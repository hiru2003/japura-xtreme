"use client"

import { AnimatedBackground } from "@/components/animated-background"
import { EventCard } from "@/components/event-card"
import { TimelineEvent } from "@/components/timeline-event"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"

const events = [
  {
    title: "Web Development Challenge",
    description:
      "Build a responsive web application using modern frameworks. Show your skills in React, Next.js, or Vue.js while creating something that could change the world.",
    date: "March 15, 2024",
    time: "9:00 AM - 6:00 PM",
    location: "Main Hall",
    category: "Competition",
    prizes: ["$5000 First Prize", "$3000 Second Prize", "$1000 Third Prize", "Internship Opportunities"],
    requirements: ["Team of 2-4 members", "Laptop with development environment", "GitHub account"],
  },
  {
    title: "AI/ML Innovation Track",
    description:
      "Harness the power of artificial intelligence and machine learning to solve real-world problems. Create intelligent solutions that push the boundaries of technology.",
    date: "March 15, 2024",
    time: "9:00 AM - 6:00 PM",
    location: "Tech Lab",
    category: "Competition",
    prizes: ["$6000 First Prize", "$4000 Second Prize", "$2000 Third Prize", "GPU Credits"],
    requirements: ["Team of 2-4 members", "Python/R knowledge", "Dataset access provided"],
  },
  {
    title: "Mobile App Development",
    description:
      "Design and develop innovative mobile applications for iOS or Android. Create apps that users will love and that solve meaningful problems.",
    date: "March 15, 2024",
    time: "9:00 AM - 6:00 PM",
    location: "Innovation Center",
    category: "Competition",
    prizes: ["$4500 First Prize", "$2500 Second Prize", "$1500 Third Prize", "App Store Credits"],
    requirements: ["Team of 2-4 members", "Mobile development experience", "Design tools access"],
  },
  {
    title: "Cybersecurity Challenge",
    description:
      "Test your skills in ethical hacking, penetration testing, and security analysis. Protect the digital realm from cyber threats like a true digital guardian.",
    date: "March 16, 2024",
    time: "10:00 AM - 4:00 PM",
    location: "Security Lab",
    category: "Competition",
    prizes: ["$5500 First Prize", "$3500 Second Prize", "$1500 Third Prize", "Security Certifications"],
    requirements: ["Team of 2-3 members", "Basic security knowledge", "Kali Linux familiarity"],
  },
]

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

export default function EventsPage() {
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
            Japura Xtreme 2.0
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/leaderboard" className="text-foreground hover:text-accent transition-colors">
              Leaderboard
            </Link>
            <Link href="/register">
              <Button className="glow-effect">Register Now</Button>
            </Link>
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

        {/* Events Grid */}
        <section className="relative z-10 px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              className="text-4xl font-bold text-center mb-12 text-glow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              Competition Tracks
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8">
              {events.map((event, index) => (
                <EventCard key={index} {...event} index={index} />
              ))}
            </div>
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

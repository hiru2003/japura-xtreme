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
import { useEffect, useState, useRef } from "react"
import { TimelineEvent } from "@/components/timeline-event"

const timeline = [
  {
    title: "Registration Opening",
    time: "September 03",
    date: "6.00 PM",
    description:
      "Participants can sign up and form their teams as registration opens for all eligible students ready to embark on this exciting coding journey.",
    type: "ceremony" as const,
  },
  {
    title: "Algo Ace x J\'pura Xtreme 2.0 workshop",
    time: "",
    date: "(TBD)",
    description:
      "A dedicated session to guide participants through the hackathon process, rules, and expectations—ensuring everyone is prepared and inspired.",
    
    type: "ceremony" as const,
  },
  {
    title: "Awareness Session",
    time: "",
    date: "(TBD)",
    description:
      "A dedicated session to guide participants through the hackathon process, rules, and expectations—ensuring everyone is prepared and inspired.",
    
    type: "ceremony" as const,
  },
  {
    title: "Registration Closing",
    time: "September 27",
    date: "12.00 PM",
    description:
      "Once the deadline is reached, registration is officially closed. Teams are finalized, and the stage is set.",
   
    type: "workshop" as const,
  },
  {
    title: "Hackathon Day",
    time: "October 04",
    date: "5.30 AM",
    description: "The ultimate day of the hackathon, the competition kicks off for 24 hours of intense coding, collaboration and creativity.",
    
    type: "break" as const,
  },
]

// New timeline component: a vertical "actual" timeline with a scroll-driven fill
function TimelineWithProgress({ items }: { items: typeof timeline }) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)
  const itemRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const update = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()

      // Calculate progress as portion of the timeline that has entered the viewport.
      // Adjust formula to taste.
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

  // Intersection observer for per-item reveal animation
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
                // data-visible attribute will be toggled by IntersectionObserver
                data-visible="false"
                className="flex items-start gap-6"
              >
                {/* Dot + time */}
                <div className="w-12 flex flex-col items-center">
                  <div className="relative">
                    <div
                      className={`w-5 h-5 rounded-full border-2 border-accent bg-background transform transition-transform duration-400 ${
                        // simple CSS reveal: when data-visible="true" scale up
                        // tailwind doesn't read data-attrs, so we use inline style below
                        ""
                      }`}
                      style={{
                        transform: (itemRefs.current[idx]?.dataset.visible === "true") ? "scale(1)" : "scale(0.6)",
                        transition: "transform 400ms cubic-bezier(.2,.9,.2,1)"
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
        <BatmanElements />
        <BatmanShapes />
        <BatSignal />
        

        {/* Hero Section with Navbar Background */}
        <section 
          className="relative z-10 min-h-screen"
          style={{
            backgroundImage: 'url("/batman city.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[0.5px]"></div>
          
                     {/* Navigation */}
           <motion.nav
             className="relative z-20 flex justify-between items-center px-4 pt-1 pb-2"
             initial={{ y: -100, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
           >
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img 
                src="/j'Xtreme2.0Flyers[2].png" 
                alt="J'pura Xtreme 2.0 Logo" 
                className="h-48 w-auto object-contain"
                style={{ maxHeight: '100px' }}
              />
            </motion.div>
            <div className="flex gap-3 items-center">
              <Link href="/events" className="text-foreground hover:text-accent transition-colors">
                {/*Events*/}
              </Link>
              <Link href="/leaderboard" className="text-foreground hover:text-accent transition-colors">
                {/*Leaderboard*/}
              </Link>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/#">
                  <Button className="glow-effect">Registration opens Soon! </Button>
                </Link>
              </motion.div>
            </div>
          </motion.nav>

          {/* Hero Content */}
          <div className="relative z-20 flex flex-col items-center justify-center min-h-[80vh] text-center px-6">
            <div className="max-w-4xl mx-auto">
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 text-glow"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              J'PURA
             {/* <br/> */}
              <motion.span
                className="text-accent text-[1.25em] md:text-[1.35em] leading-none"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                X
              </motion.span>
              TREME 2.0
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              Enter the digital realm where innovation meets darkness. Code your way through the shadows and emerge
              victorious in one of Sri Lanka's greatest hackathons.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/#">
                  <Button size="lg" className="glow-effect text-lg px-8 py-4">
                    REGISTRATION OPENS SOON!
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
          </div>
        </section>
        
        {/* About Section */}
        <section className="relative z-10 px-6 pb-20 pt-32">
          <div className="max-w-5xl mx-auto">
            <motion.h2
              className="text-4xl font-bold text-center mb-12 text-glow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              About J'puraXtreme 2.0
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                className="md:col-span-2"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 bg-card/80 backdrop-blur-sm border-accent/30 hover:border-accent/60 transition-all">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">🏁</span>
                    <p className="text-muted-foreground leading-relaxed">
                      J’pura Xtreme 2.0 is an island-wide, inter-university coding hackathon organized by Computer Society Chapter - IEEE Student Branch of University of Sri Jayewardenepura.
                    </p>
                  </div>
                </Card>
              </motion.div>

              {[
                { icon: "🕗", text: "A 24-hours coding marathon designed to test your logical thinking, problem-solving, and coding skills." },
                { icon: "🌐", text: "Acts as a preparatory platform for the IEEEXtreme 19.0 Global Hackathon, inspiring students to compete at the international grounds." },
                { icon: "💻", text: "Fully Online Format – inclusive participation from universities across Sri Lanka." },
                { icon: "🤝", text: "Encourages teamwork, innovation, and collaboration among undergraduates." },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full bg-card/80 backdrop-blur-sm border-accent/20 hover:border-accent/60 transition-all">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{item.icon}</span>
                      <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Hackathon Guidelines (using timeline design) */}
        <section className="relative z-10 px-6 pb-20">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-4xl font-bold text-center mb-12 text-glow"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Hackathon Guidelines
            </motion.h2>

            {(() => {
              const guidelines = [
                { title: "Who Can Participate", description: "Open to all university undergraduates across all Sri Lankan universities. No prior experience required." },
                { title: "Team Size", description: "Teams of maximum of 3 members. You can compete either individually or as a team of 2 or 3 members." },
                { title: "Location", description: "Fully Online Format Hackathon! All teams are need to be registered online and compete through HackerRank" },
                { title: "Registration", description: "All teams are need to be registered before the closing date and need to be your official team name as same as your HackerRank account handle!" },
               
              ]

              return (
                <div className="relative">
                  {guidelines.map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-6 mb-8"
                      initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex flex-col items-center">
                        <motion.div className="w-4 h-4 rounded-full bg-accent shadow-lg shadow-accent/50" whileHover={{ scale: 1.5 }} transition={{ type: "spring", stiffness: 300 }} />
                        {index < guidelines.length - 1 && (
                          <div className="w-0.5 h-16 bg-gradient-to-b from-accent to-accent/20 mt-2" />
                        )}
                      </div>

                      <motion.div className="flex-1" whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                        <Card className="p-6 bg-card/80 backdrop-blur-sm border-accent/50 hover:border-accent transition-all duration-300">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">✅</span>
                              <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                            </div>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                        </Card>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              )
            })()}
          </div>
        </section>

        {/* Timeline Section (replaced with TimelineWithProgress) */}
        <section className="relative z-10 px-6 pb-12">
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

            {/* New timeline that fills as user scrolls */}
            <TimelineWithProgress items={timeline} />
          </div>
        </section>

        {/* Call to Action Section */}
        <motion.section
          className="relative z-10 py-16 px-6"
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
              <Link href="/#">
                <Button size="lg" className="glow-effect text-xl px-12 py-6">
                  Registration opens Soon!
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
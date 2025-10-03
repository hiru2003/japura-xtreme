"use client"

import { AnimatedBackground } from "@/components/animated-background"
import { TimelineEvent } from "@/components/timeline-event"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"
import TimelineWithProgress from "@/components/timeline"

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
    time: "September 30",
    date: "11.59 PM",
    description:
      "Once the deadline is reached, registration is officially closed. Teams are finalized, and the stage is set.",
   
    type: "workshop" as const,
  },
  {
    title: "Hackathon Day",
    time: "October 04",
    date: "8.00 PM",
    description: "The ultimate day of the hackathon, the competition kicks off for 24 hours of intense coding, collaboration and creativity.",
    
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
							src="/j'Xtreme2.0Flyers[2].png"
							alt="J'pura Xtreme 2.0 Logo"
							className="h-48 w-auto object-contain"
							style={{ maxHeight: "100px" }}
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
						Conquer the battlefield and prove your worth in the digital realm.
						This is the official timeline for Upto the J'pura Xtreme 2.0 Hackathon.
            Prepare yourself for an epic journey of innovation, collaboration, and
            coding excellence.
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
							<TimelineWithProgress items={timeline} />
						</div>
					</div>
				</section>

				<Footer />
			</div>
		</PageTransition>
	)
}

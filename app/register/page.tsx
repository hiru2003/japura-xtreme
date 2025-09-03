"use client"

import { AnimatedBackground } from "@/components/animated-background"
import { RegistrationForm } from "@/components/registration-form"
import { Footer } from "@/components/footer"
import { PageTransition } from "@/components/page-transition"
import { motion } from "framer-motion"
import Link from "next/link"

export default function RegisterPage() {
  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden">
        <AnimatedBackground />

        {/* Navigation (matches Home/Events style with logo) */}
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
              style={{ maxHeight: "100px" }}
            />
          </motion.div>
          <div className="flex gap-4 items-center">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/events" className="text-foreground hover:text-accent transition-colors">
              Events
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
            JOIN THE
            <br />
            <span className="text-accent">LEGION</span>
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Assemble your team of digital warriors and register for the ultimate coding challenge. The shadows of the city awaits for the best of the heroes to rise.
          </motion.p>
        </section>

        {/* Registration Form */}
        <section className="relative z-10 px-6 pb-20">
          <div className="max-w-4xl mx-auto">
            <RegistrationForm />
          </div>
        </section>

        {/* Footer Info */}
        <motion.section
          className="relative z-10 py-12 px-6 text-center border-t border-border/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <p className="text-muted-foreground mb-4">
            {/*Need help? Contact us at{" "}*/}
            <a href="mailto:support@japuraxtreme.com" className="text-accent hover:underline">
              {/*support@japuraxtreme.com*/}
            </a>
          </p>
          <p className="text-sm text-muted-foreground">
            By registering, you agree to our terms and conditions. All team members must be current undergraduate students.
          </p>
        </motion.section>

        <Footer />
      </div>
    </PageTransition>
  )
}

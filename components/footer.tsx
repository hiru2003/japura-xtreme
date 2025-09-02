"use client"

import { motion } from "framer-motion"
import Link from "next/link"

// Social Media Icons as SVG Components
const FacebookIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const InstagramIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

export function Footer() {
  const socialLinks = [
    { 
      name: "Facebook", 
      icon: <FacebookIcon />, 
      href: "https://www.facebook.com/share/1FEQgbxm3u/", 
      color: "hover:text-blue-500" 
    },
    { 
      name: "Instagram", 
      icon: <InstagramIcon />, 
      href: "https://www.instagram.com/ieee_usj_cs?igsh=MXEwb25lenQ3bnJsbw==", 
      color: "hover:text-pink-500" 
    },
    { 
      name: "LinkedIn", 
      icon: <LinkedInIcon />, 
      href: "https://www.linkedin.com/company/ieee-cs-student-branch-chapter-university-of-sri-jayewardenepura/", 
      color: "hover:text-blue-600" 
    },
  ]

  return (
    <footer className="relative z-10 border-t border-border/20 bg-background/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Logo and Description */}
          <div className="space-y-4">
            <motion.div
              className="flex justify-center md:justify-start items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img 
                src="/j'Xtreme2.0Flyers.png" 
                alt="J'pura Xtreme 2.0 Logo" 
                className="h-24 w-auto object-contain"
                style={{ maxHeight: '96px' }}
              />
            </motion.div>
            <p className="text-muted-foreground">
              The ultimate hackathon experience where innovation meets darkness. Join the digital revolution in one of Sri Lanka's
              greatest Hackathons..
            </p>
            <div className="text-xs text-muted-foreground ">
              <p>September 2025</p>
              <p>Computer Society Chapter</p>
              <p>IEEE Student Branch - University of Sri Jayewardenepura</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <div className="space-y-2">
              {[
                { name: "Home", href: "/" },
                { name: "Events", href: "/events" },
                { name: "Leaderboard Coming Soon", href: "/#" },
                { name: "Registration Coming Soon", href: "/#" },
              ].map((link) => (
                <motion.div key={link.name} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link href={link.href} className="block text-muted-foreground hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact and Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Connect</h4>
            <div className="space-y-2 text-muted-foreground"></div>

            {/* Social Icons */}
            <div className="flex justify-center md:justify-start gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-muted-foreground transition-colors ${social.color}`}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{
                    textShadow: ["0 0 5px currentColor", "0 0 15px currentColor", "0 0 5px currentColor"],
                  }}
                  transition={{
                    textShadow: { duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.3 },
                    scale: { type: "spring", stiffness: 300 },
                  }}
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="mt-8 pt-8 border-t border-border/20 flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 text-center md:text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <p className="text-xs text-muted-foreground">
            © 2025 all rights reserved. <br/>
            J'pura Xtreme 2.0 by IEEE computer society chapter - IEEE Student Branch - University of Sri Jayewardenepura.
          </p>
          <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
              Code of Conduct
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

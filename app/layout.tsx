import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

export const metadata: Metadata = {
  title: 'J\'pura Xtreme 2.0',
  description: 'The ultimate hackathon experience where innovation meets darkness. Join the digital revolution in one of Sri Lanka\'s greatest Hackathons.',
  generator: 'Next.js',
  icons: {
    icon: '/Event Logo.jpg',
    shortcut: '/Event Logo.jpg',
    apple: '/Event Logo.jpg',
  },
}

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-sans' })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={montserrat.className}>
      <body>{children}</body>
    </html>
  )
}

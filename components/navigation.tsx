"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Camera, Instagram, Facebook, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'Mountains', href: '#mountains' },
  { name: 'Animals', href: '#animals' },
  { name: 'Forests', href: '#forests' },
  { name: 'Streets', href: '#streets' },
  { name: 'Cafes', href: '#cafes' },
  { name: 'Temples', href: '#temples' },
  { name: 'Portraits', href: '#portraits' },
  { name: 'Random', href: '#random' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      // Determine active section
      const sections = navItems.map(item => item.href.replace('#', ''))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <motion.nav
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed left-0 top-0 z-50 hidden h-screen w-20 flex-col items-center justify-between py-8 lg:flex"
        style={{
          background: 'linear-gradient(to right, oklch(0.08 0.005 250 / 0.95), oklch(0.08 0.005 250 / 0.7))',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <Camera className="h-6 w-6 text-primary" />
          <span className="text-xs font-medium tracking-widest text-foreground/80 [writing-mode:vertical-rl] rotate-180">
            AAYUSH
          </span>
        </div>

        {/* Nav Items */}
        <div className="flex flex-col items-center gap-1">
          {navItems.slice(0, 9).map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className={cn(
                "group relative flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300",
                activeSection === item.href.replace('#', '')
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <span className="text-[10px] font-medium uppercase tracking-wider">
                {item.name.slice(0, 2)}
              </span>
              <span className="absolute left-full ml-3 whitespace-nowrap rounded-md bg-card px-2 py-1 text-xs font-medium text-foreground opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100">
                {item.name}
              </span>
            </button>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center gap-3">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href="mailto:hello@aayush.com"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </motion.nav>

      {/* Mobile Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn(
          "fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 lg:hidden",
          scrolled ? "glass" : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          <span className="font-serif text-lg font-semibold text-foreground">Aayush</span>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/50 text-foreground transition-colors hover:bg-secondary"
        >
          <Menu className="h-5 w-5" />
        </button>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-primary" />
                  <span className="font-serif text-lg font-semibold">Aayush</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/50 text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col items-center justify-center gap-4">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      "text-2xl font-serif transition-colors",
                      activeSection === item.href.replace('#', '')
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.name}
                  </motion.button>
                ))}
              </nav>

              <div className="flex items-center justify-center gap-6 p-8">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a
                  href="mailto:hello@aayush.com"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-6 w-6" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

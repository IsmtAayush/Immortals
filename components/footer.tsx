"use client"

import { motion } from 'framer-motion'
import { Camera, Heart, Instagram, Facebook, Mail } from 'lucide-react'

const quotes = [
  "Photography is the art of freezing time and emotion into a single frame.",
  "Every picture tells a story beyond words.",
  "In photography, there are no mistakes, only happy accidents.",
  "The camera is an instrument that teaches people how to see without a camera.",
]

export function Footer() {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]

  return (
    <footer className="relative border-t border-border bg-card/30 py-12 lg:pl-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <blockquote className="font-serif text-lg italic text-muted-foreground md:text-xl">
            &ldquo;{randomQuote}&rdquo;
          </blockquote>
        </motion.div>

        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Camera className="h-6 w-6 text-primary" />
            <span className="font-serif text-xl font-semibold text-foreground">
              {"Aayush's Photography"}
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="mailto:hello@aayush.com"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 flex flex-col items-center gap-2 border-t border-border pt-8 text-center">
          <p 
            className="text-sm text-muted-foreground"
            style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
          >
            &copy; 2026 {"Aayush's Photography"}. All rights reserved.
          </p>
          <p 
            className="flex items-center gap-1 text-xs text-muted-foreground/60"
            style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
          >
            Made with <Heart className="h-3 w-3 fill-current text-primary" /> in Kathmandu, Nepal
          </p>
        </div>
      </div>
    </footer>
  )
}

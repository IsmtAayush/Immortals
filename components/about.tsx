"use client"

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Camera, MapPin, Image, FolderOpen, Instagram, Facebook, Mail } from 'lucide-react'

const stats = [
  { label: 'Photos Taken', value: 500, suffix: '+', icon: Image },
  { label: 'Places Visited', value: 25, suffix: '+', icon: MapPin },
  { label: 'Categories', value: 8, suffix: '', icon: FolderOpen },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const stepValue = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += stepValue
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-24 lg:py-32 lg:pl-20">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={ref} className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80)',
                }}
              />
              {/* Decorative Frame */}
              <div className="absolute inset-4 rounded-xl border border-primary/20" />
            </div>

            {/* Camera Icon Accent */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 flex h-24 w-24 items-center justify-center rounded-full bg-card shadow-xl lg:-right-8"
            >
              <Camera className="h-10 w-10 text-primary" />
            </motion.div>

            {/* Location Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="absolute -left-4 top-8 glass rounded-full px-4 py-2 lg:-left-8"
            >
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-foreground/80" style={{ fontFamily: 'var(--font-poppins), sans-serif' }}>
                  Kathmandu, Nepal
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <span 
              className="mb-4 text-sm uppercase tracking-widest text-primary"
              style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
            >
              About Me
            </span>

            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              Hi, I&apos;m Aayush
            </h2>

            <div 
              className="mt-6 space-y-4 text-muted-foreground leading-relaxed"
              style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
            >
              <p>
                I&apos;m a 20-year-old photography enthusiast from Kathmandu, Nepal. 
                I&apos;ve been doing photography since last year and have developed a deep passion 
                for capturing emotions, landscapes, nature, streets, and everyday moments through my lens.
              </p>
              <p>
                Alongside photography, I am currently studying IT Engineering with interests in creativity, 
                storytelling, and visual arts. Through this website, I want to share the beauty I see in the 
                world — from mountains and forests to human emotions and urban life.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="rounded-xl bg-card/50 p-4 text-center"
                >
                  <stat.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                  <div className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div 
                    className="mt-1 text-xs text-muted-foreground"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-8 flex gap-4"
            >
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-card text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-card text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="mailto:hello@aayush.com"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-card text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                <Mail className="h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 text-center"
        >
          <blockquote className="font-serif text-xl italic text-muted-foreground md:text-2xl">
            &ldquo;Every picture tells a story beyond words.&rdquo;
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}

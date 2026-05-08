"use client"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mountain, Trees, User, Dog, Building2, Coffee, Landmark, Sparkles } from 'lucide-react'

const categories = [
  {
    name: 'Mountains',
    href: '#mountains',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    icon: Mountain,
    description: 'Majestic peaks and alpine landscapes',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    name: 'Forests',
    href: '#forests',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
    icon: Trees,
    description: 'Deep greens and misty atmospheres',
    color: 'from-emerald-500/20 to-green-500/20',
  },
  {
    name: 'Portraits',
    href: '#portraits',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
    icon: User,
    description: 'Emotional human storytelling',
    color: 'from-amber-500/20 to-orange-500/20',
  },
  {
    name: 'Animals',
    href: '#animals',
    image: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800&q=80',
    icon: Dog,
    description: 'Wildlife and beloved creatures',
    color: 'from-rose-500/20 to-pink-500/20',
  },
  {
    name: 'Streets',
    href: '#streets',
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=80',
    icon: Building2,
    description: 'Urban neon and night vibes',
    color: 'from-violet-500/20 to-purple-500/20',
  },
  {
    name: 'Cafes',
    href: '#cafes',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80',
    icon: Coffee,
    description: 'Cozy warm aesthetic moments',
    color: 'from-yellow-500/20 to-amber-500/20',
  },
  {
    name: 'Temples',
    href: '#temples',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
    icon: Landmark,
    description: 'Spiritual and peaceful vibes',
    color: 'from-red-500/20 to-orange-500/20',
  },
  {
    name: 'Random',
    href: '#random',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    icon: Sparkles,
    description: 'Daily life captured beautifully',
    color: 'from-teal-500/20 to-cyan-500/20',
  },
]

export function Highlights() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative py-24 lg:py-32 lg:pl-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span 
            className="mb-4 inline-block text-sm uppercase tracking-widest text-primary"
            style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
          >
            Featured Work
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Explore Categories
          </h2>
          <p 
            className="mx-auto mt-4 max-w-2xl text-muted-foreground"
            style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
          >
            Browse through my photography collection organized by themes and moods
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => scrollToSection(category.href)}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 || index === 5 ? 'sm:row-span-2' : ''
              }`}
              style={{ aspectRatio: index === 0 || index === 5 ? '3/4' : '4/3' }}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
                {/* Icon */}
                <motion.div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-2"
                >
                  <category.icon className="h-6 w-6 text-primary" />
                </motion.div>

                {/* Title */}
                <h3 className="font-serif text-xl font-semibold text-foreground md:text-2xl">
                  {category.name}
                </h3>

                {/* Description - shows on hover */}
                <p 
                  className="mt-2 max-h-0 overflow-hidden text-sm text-foreground/70 opacity-0 transition-all duration-300 group-hover:max-h-20 group-hover:opacity-100"
                  style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                >
                  {category.description}
                </p>

                {/* View More indicator */}
                <div 
                  className="mt-3 flex items-center gap-1 text-xs uppercase tracking-wider text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                >
                  View Gallery
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    &rarr;
                  </motion.span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}

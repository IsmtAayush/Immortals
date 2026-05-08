"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Aperture } from 'lucide-react'

const heroImages = [
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80',
]

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const scrollToContent = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Slideshow */}
      {heroImages.map((image, index) => (
        <motion.div
          key={image}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{
            opacity: currentImage === index ? 1 : 0,
            scale: currentImage === index ? 1 : 1.1,
          }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div
            className="h-full w-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${image})` }}
          />
        </motion.div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />

      {/* Vignette Effect */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, oklch(0.12 0.005 250 / 0.7) 100%)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center lg:ml-20">
        {/* Camera Shutter Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={isLoaded ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 100 }}
          className="mb-8"
        >
          <Aperture className="h-16 w-16 text-primary/80 md:h-20 md:w-20" strokeWidth={1} />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-4xl font-bold tracking-wide text-foreground md:text-6xl lg:text-7xl"
        >
          {"Aayush's Photography"}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 max-w-2xl text-balance font-sans text-lg text-foreground/70 md:text-xl"
          style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
        >
          Capturing stories through mountains, streets, forests, people, and moments.
        </motion.p>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 text-sm italic text-muted-foreground md:text-base"
          style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
        >
          {"\"Photography is the art of freezing time and emotion into a single frame.\""}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          onClick={scrollToContent}
          className="mt-12 group relative overflow-hidden rounded-full border border-primary/30 bg-primary/10 px-8 py-3 font-medium text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-primary/20"
          style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
        >
          <span className="relative z-10">Explore Gallery</span>
          <motion.div
            className="absolute inset-0 bg-primary/20"
            initial={{ x: '-100%' }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>

        {/* Slideshow Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          className="mt-12 flex gap-2"
        >
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                currentImage === index 
                  ? 'w-8 bg-primary' 
                  : 'w-4 bg-foreground/30 hover:bg-foreground/50'
              }`}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 lg:left-[calc(50%+40px)]"
      >
        <motion.button
          onClick={scrollToContent}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="text-xs uppercase tracking-widest" style={{ fontFamily: 'var(--font-poppins), sans-serif' }}>
            Scroll
          </span>
          <ChevronDown className="h-5 w-5" />
        </motion.button>
      </motion.div>
    </section>
  )
}

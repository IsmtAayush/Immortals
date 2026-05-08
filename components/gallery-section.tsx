"use client"

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Lightbox, type Photo } from './lightbox'
import type { LucideIcon } from 'lucide-react'

interface GallerySectionProps {
  id: string
  title: string
  description: string
  icon: LucideIcon
  photos: Photo[]
  accentColor?: string
}

export function GallerySection({ 
  id, 
  title, 
  description, 
  icon: Icon, 
  photos,
  accentColor = 'from-primary/10'
}: GallerySectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id={id} className="relative py-24 lg:py-32 lg:pl-20">
      {/* Background Accent */}
      <div 
        className={`absolute inset-0 bg-gradient-to-b ${accentColor} to-transparent opacity-30`} 
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 flex flex-col items-center text-center md:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-lg"
          >
            <Icon className="h-8 w-8 text-primary" />
          </motion.div>
          
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            {title}
          </h2>
          
          <p 
            className="mt-4 max-w-xl text-muted-foreground"
            style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
          >
            {description}
          </p>
        </motion.div>

        {/* Photo Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              onClick={() => openLightbox(index)}
              className={`group relative overflow-hidden rounded-xl ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
              style={{ aspectRatio: index === 0 ? '16/9' : '4/3' }}
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${photo.src})` }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground md:text-xl">
                  {photo.title}
                </h3>
                {photo.caption && (
                  <p 
                    className="mt-1 line-clamp-2 text-sm text-foreground/70"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    {photo.caption}
                  </p>
                )}
                {photo.location && (
                  <p 
                    className="mt-2 text-xs text-primary"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    {photo.location}
                  </p>
                )}
              </div>

              {/* View indicator */}
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-card/80 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <svg className="h-4 w-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        photos={photos}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  )
}

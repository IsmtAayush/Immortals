"use client"

import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Camera, MapPin, Calendar, Aperture } from 'lucide-react'

export interface Photo {
  id: string
  src: string
  title: string
  caption?: string
  camera?: string
  lens?: string
  location?: string
  date?: string
}

interface LightboxProps {
  photos: Photo[]
  currentIndex: number
  isOpen: boolean
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function Lightbox({ photos, currentIndex, isOpen, onClose, onPrev, onNext }: LightboxProps) {
  const currentPhoto = photos[currentIndex]

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return
    
    switch (e.key) {
      case 'Escape':
        onClose()
        break
      case 'ArrowLeft':
        onPrev()
        break
      case 'ArrowRight':
        onNext()
        break
    }
  }, [isOpen, onClose, onPrev, onNext])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown, isOpen])

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl"
          onClick={onClose}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-card/80 text-foreground backdrop-blur-sm transition-colors hover:bg-card"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Navigation Arrows */}
          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onPrev()
                }}
                className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-card/80 text-foreground backdrop-blur-sm transition-colors hover:bg-card md:left-8"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onNext()
                }}
                className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-card/80 text-foreground backdrop-blur-sm transition-colors hover:bg-card md:right-8"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Image Container */}
          <motion.div
            key={currentPhoto.id}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex max-h-[90vh] max-w-[90vw] flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative overflow-hidden rounded-lg shutter-reveal">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            {/* Photo Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-center"
            >
              <h3 className="font-serif text-xl font-semibold text-foreground md:text-2xl">
                {currentPhoto.title}
              </h3>
              
              {currentPhoto.caption && (
                <p 
                  className="mt-2 max-w-lg text-muted-foreground"
                  style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                >
                  {currentPhoto.caption}
                </p>
              )}

              {/* Photo Details */}
              <div 
                className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground"
                style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
              >
                {currentPhoto.camera && (
                  <div className="flex items-center gap-1">
                    <Camera className="h-4 w-4 text-primary" />
                    <span>{currentPhoto.camera}</span>
                  </div>
                )}
                {currentPhoto.lens && (
                  <div className="flex items-center gap-1">
                    <Aperture className="h-4 w-4 text-primary" />
                    <span>{currentPhoto.lens}</span>
                  </div>
                )}
                {currentPhoto.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{currentPhoto.location}</span>
                  </div>
                )}
                {currentPhoto.date && (
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{currentPhoto.date}</span>
                  </div>
                )}
              </div>

              {/* Counter */}
              <div 
                className="mt-4 text-sm text-muted-foreground"
                style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
              >
                {currentIndex + 1} / {photos.length}
              </div>
            </motion.div>
          </motion.div>

          {/* Thumbnail Strip */}
          {photos.length > 1 && (
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2 overflow-x-auto rounded-full bg-card/80 p-2 backdrop-blur-sm">
              {photos.slice(0, 10).map((photo, index) => (
                <button
                  key={photo.id}
                  onClick={(e) => {
                    e.stopPropagation()
                    // Navigate to this photo
                    const diff = index - currentIndex
                    if (diff > 0) {
                      for (let i = 0; i < diff; i++) onNext()
                    } else {
                      for (let i = 0; i < -diff; i++) onPrev()
                    }
                  }}
                  className={`h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg transition-all ${
                    index === currentIndex 
                      ? 'ring-2 ring-primary' 
                      : 'opacity-50 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
              {photos.length > 10 && (
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-muted text-xs text-muted-foreground">
                  +{photos.length - 10}
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

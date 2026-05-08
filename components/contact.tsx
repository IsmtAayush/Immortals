"use client"

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Instagram, Facebook, Mail, Camera, MapPin, MessageSquare } from 'lucide-react'

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormState({ name: '', email: '', message: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32 lg:pl-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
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
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            {"Let's Collaborate"}
          </h2>
          <p 
            className="mx-auto mt-4 max-w-xl text-muted-foreground"
            style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
          >
            Have a project in mind or just want to say hello? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-8">
              {/* Info Cards */}
              <div className="glass rounded-2xl p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                  <Camera className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  Photography Services
                </h3>
                <p 
                  className="mt-2 text-muted-foreground"
                  style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                >
                  Available for portraits, events, landscapes, and commercial projects.
                </p>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  Location
                </h3>
                <p 
                  className="mt-2 text-muted-foreground"
                  style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                >
                  Based in Kathmandu, Nepal. Available for travel worldwide.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-full bg-card px-5 py-3 text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                >
                  <Instagram className="h-5 w-5" />
                  <span 
                    className="text-sm font-medium"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    Instagram
                  </span>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-full bg-card px-5 py-3 text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                >
                  <Facebook className="h-5 w-5" />
                  <span 
                    className="text-sm font-medium"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    Facebook
                  </span>
                </a>
              </div>

              <a
                href="mailto:hello@aayush.com"
                className="inline-flex items-center gap-2 text-primary transition-colors hover:text-primary/80"
                style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
              >
                <Mail className="h-5 w-5" />
                <span>hello@aayush.com</span>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8">
              <div className="mb-6 flex items-center gap-3">
                <MessageSquare className="h-6 w-6 text-primary" />
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  Send a Message
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label 
                    htmlFor="name" 
                    className="mb-2 block text-sm font-medium text-foreground"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                    className="w-full rounded-lg border border-border bg-background/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Your name"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  />
                </div>

                <div>
                  <label 
                    htmlFor="email" 
                    className="mb-2 block text-sm font-medium text-foreground"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                    className="w-full rounded-lg border border-border bg-background/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="your@email.com"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  />
                </div>

                <div>
                  <label 
                    htmlFor="message" 
                    className="mb-2 block text-sm font-medium text-foreground"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full resize-none rounded-lg border border-border bg-background/50 px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Tell me about your project..."
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Send Message
                    </>
                  )}
                </button>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-primary"
                    style={{ fontFamily: 'var(--font-poppins), sans-serif' }}
                  >
                    Thank you! Your message has been sent successfully.
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Aayush's Photography | Capturing Stories Through Mountains, Streets & Moments",
  description: 'A visual storytelling gallery showcasing cinematic photography from Nepal - mountains, forests, streets, human portraits, and everyday moments captured through the lens of Aayush.',
  keywords: ['photography', 'Nepal', 'Kathmandu', 'mountains', 'nature', 'portraits', 'street photography', 'landscape'],
  authors: [{ name: 'Aayush' }],
  creator: 'Aayush',
  openGraph: {
    title: "Aayush's Photography",
    description: 'Capturing stories through mountains, streets, forests, people, and moments.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a1f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} bg-background`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

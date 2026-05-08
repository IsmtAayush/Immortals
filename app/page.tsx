import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Highlights } from '@/components/highlights'
import { GallerySection } from '@/components/gallery-section'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { 
  Mountain, 
  Trees, 
  User, 
  Dog, 
  Building2, 
  Coffee, 
  Landmark, 
  Sparkles 
} from 'lucide-react'
import {
  mountainPhotos,
  forestPhotos,
  portraitPhotos,
  animalPhotos,
  streetPhotos,
  cafePhotos,
  templePhotos,
  randomPhotos,
} from '@/lib/photos'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Highlights />
      
      {/* Gallery Sections */}
      <GallerySection
        id="mountains"
        title="Mountains"
        description="Majestic peaks, alpine landscapes, and the raw beauty of the Himalayas captured in their most dramatic moments."
        icon={Mountain}
        photos={mountainPhotos}
        accentColor="from-blue-500/10"
      />
      
      <GallerySection
        id="animals"
        title="Animals"
        description="Wildlife encounters and beloved creatures, each frame capturing a moment of connection with nature."
        icon={Dog}
        photos={animalPhotos}
        accentColor="from-rose-500/10"
      />
      
      <GallerySection
        id="forests"
        title="Trees & Forests"
        description="Deep greens, misty atmospheres, and the serene beauty of woodland landscapes."
        icon={Trees}
        photos={forestPhotos}
        accentColor="from-emerald-500/10"
      />
      
      <GallerySection
        id="streets"
        title="Streets"
        description="Urban exploration, night vibes, and the pulse of city life captured through candid moments."
        icon={Building2}
        photos={streetPhotos}
        accentColor="from-violet-500/10"
      />
      
      <GallerySection
        id="cafes"
        title="Cafes"
        description="Cozy corners, warm atmospheres, and the simple pleasures of cafe culture."
        icon={Coffee}
        photos={cafePhotos}
        accentColor="from-amber-500/10"
      />
      
      <GallerySection
        id="temples"
        title="Temples"
        description="Sacred spaces, ancient architecture, and the spiritual essence of Nepal."
        icon={Landmark}
        photos={templePhotos}
        accentColor="from-orange-500/10"
      />
      
      <GallerySection
        id="portraits"
        title="Human Portraits"
        description="Emotional storytelling through faces, capturing the essence of human experience."
        icon={User}
        photos={portraitPhotos}
        accentColor="from-amber-500/10"
      />
      
      <GallerySection
        id="random"
        title="Random Daily Life"
        description="Everyday moments, unexpected beauty, and the art of finding wonder in the ordinary."
        icon={Sparkles}
        photos={randomPhotos}
        accentColor="from-teal-500/10"
      />
      
      <Contact />
      <Footer />
    </main>
  )
}

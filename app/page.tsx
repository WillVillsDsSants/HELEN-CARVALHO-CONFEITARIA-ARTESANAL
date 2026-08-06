import { About } from '@/components/sections/about'
import { Catalog } from '@/components/sections/catalog'
import { Categories } from '@/components/sections/categories'
import { Contact } from '@/components/sections/contact'
import { Faq } from '@/components/sections/faq'
import { Gallery } from '@/components/sections/gallery'
import { Hero } from '@/components/sections/hero'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Instagram } from '@/components/sections/instagram'
import { Testimonials } from '@/components/sections/testimonials'
import { WeddingBand } from '@/components/sections/wedding-band'
import { StructuredData } from '@/components/common/structured-data'

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <About />
      <Categories />
      <Catalog />
      <HowItWorks />
      <WeddingBand />
      <Gallery />
      <Testimonials />
      <Instagram />
      <Faq />
      <Contact />
    </>
  )
}

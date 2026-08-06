import { About } from '@/components/sections/about'
import { Catalog } from '@/components/sections/catalog'
import { Categories } from '@/components/sections/categories'
import { Contact } from '@/components/sections/contact'
import { Faq } from '@/components/sections/faq'
import { Featured } from '@/components/sections/featured'
import { Gallery } from '@/components/sections/gallery'
import { Hero } from '@/components/sections/hero'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Instagram } from '@/components/sections/instagram'
import { QuoteBand } from '@/components/sections/quote-band'
import { Testimonials } from '@/components/sections/testimonials'
import { WeddingBand } from '@/components/sections/wedding-band'
import { StructuredData } from '@/components/common/structured-data'

/**
 * Ordem pensada como ritmo: creme, branco, creme, verde escuro, branco,
 * verde, creme, verde profundo, creme, branco, creme, verde claro, creme.
 * Nenhuma superfície se repete em seguida.
 */
export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <About />
      <Categories />
      <Featured />
      <Catalog />
      <QuoteBand />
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

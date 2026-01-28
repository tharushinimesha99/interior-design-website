'use client'

import Hero from '../components/Hero'
import Introduction from '@/components/Introduction'
import Services from '@/components/Services'
import FeaturedProjects from '../components/FeaturedProjects'
import Testimonials from '../components/Testimonials'
import TrustIndicators from '../components/TrustIndicators'
import CTA from '../components/CTA'

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Introduction />
      <Services />
      <FeaturedProjects />
      <Testimonials />
      <TrustIndicators />
      <CTA />
    </main>
  )
}

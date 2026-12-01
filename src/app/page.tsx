import { Faq } from '@/components/landing/Faq'
import { Features } from '@/components/landing/Features'
import { FinalCta } from '@/components/landing/FinalCta'
import { Footer } from '@/components/landing/Footer'
import { Formula } from '@/components/landing/Formula'
import { Hero } from '@/components/landing/Hero'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { Nav } from '@/components/landing/Nav'
import { Privacy } from '@/components/landing/Privacy'

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Nav />
      <main id="main-content" className="flex-1">
        <Hero />
        <HowItWorks />
        <Features />
        <Formula />
        <Privacy />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}

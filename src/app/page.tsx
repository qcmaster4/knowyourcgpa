import { Faq } from '@/components/landing/Faq'
import { Features } from '@/components/landing/Features'
import { FinalCta } from '@/components/landing/FinalCta'
import { Footer } from '@/components/landing/Footer'
import { Formula } from '@/components/landing/Formula'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { LivePreviewBand } from '@/components/landing/LivePreviewBand'
import { Privacy } from '@/components/landing/Privacy'
import { StrataHero } from '@/components/landing/StrataHero'

export default function LandingPage() {
  return (
    <div className="strata-shell strata-grid-bg flex min-h-dvh flex-col">
      <main id="main-content" className="flex-1">
        <StrataHero />
        <LivePreviewBand />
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

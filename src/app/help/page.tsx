import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { HelpContent } from '@/components/help/HelpContent'
import { Footer } from '@/components/landing/Footer'
import { Nav } from '@/components/landing/Nav'

export const metadata: Metadata = {
  title: 'How scores are calculated',
  description:
    'Grade point bands, SGPA and CGPA formulas, worked examples, and ISA/MSE/ESE breakdown for VIT B.Tech IT (NEP R-2024).',
}

export default function HelpPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Nav />
      <main id="main-content" className="flex-1">
        <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-6 sm:py-14">
          <Link
            href="/calculator"
            className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-medium text-text-secondary transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to calculator</span>
          </Link>

          <h1 className="display-section mt-4 text-3xl text-text sm:text-4xl text-balance">
            How your score is calculated
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
            Every rule used in CGPA Calci comes from the Vidyalankar Institute of Technology B.Tech Information Technology NEP R-2024 curriculum.
          </p>

          <div className="mt-8">
            <HelpContent />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

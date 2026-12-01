'use client'

import Link from 'next/link'
import { isProfileComplete } from '@/lib/calc'
import { useAppStore } from '@/lib/store'
import { HeroCalc } from './HeroCalc'

export function Hero() {
  const { hydrated, state } = useAppStore()
  const hasProfile = hydrated && isProfileComplete(state.profile)

  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs text-accent">
            VIT B.Tech IT · NEP R-2024
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-[-0.03em] text-text sm:text-5xl text-balance">
            Know your CGPA before the results do.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-text-secondary">
            Drop in your SGPAs and subject scores, tweak any number, and watch your CGPA move. Pre-filled with your exact R-2024 subjects and credits.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href={hasProfile ? '/calculator' : '/start'}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-bg transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              {hasProfile ? 'Continue' : 'Start calculating'}
            </Link>
            <Link
              href="/help"
              className="inline-flex h-11 items-center px-2 text-sm text-text-secondary transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            >
              How is it calculated?
            </Link>
          </div>

          <p className="mt-4 text-xs text-text-tertiary">
            No sign-up. Nothing leaves your browser.
          </p>
        </div>

        <div className="lg:col-span-6">
          <HeroCalc />
        </div>
      </div>
    </section>
  )
}

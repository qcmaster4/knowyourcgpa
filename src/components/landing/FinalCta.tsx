'use client'

import Link from 'next/link'
import { isProfileComplete } from '@/lib/calc'
import { useAppStore } from '@/lib/store'

export function FinalCta() {
  const { hydrated, state } = useAppStore()
  const hasProfile = hydrated && isProfileComplete(state.profile)

  return (
    <section>
      <div className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-medium tracking-tight text-text sm:text-2xl">
              Ready to check your numbers?
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              Takes under 30 seconds to set your track and start entering scores.
            </p>
          </div>
          <Link
            href={hasProfile ? '/calculator' : '/start'}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-bg transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            {hasProfile ? 'Continue to calculator' : 'Start calculating'}
          </Link>
        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { isProfileComplete } from '@/lib/calc'
import { useAppStore } from '@/lib/store'

export function FinalCta() {
  const { hydrated, state } = useAppStore()
  const hasProfile = hydrated && isProfileComplete(state.profile)

  return (
    <section>
      <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24">
        <Card className="flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="display-section text-xl text-text sm:text-2xl">
              Ready to check your numbers?
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Takes under 30 seconds to set your track and start entering scores.
            </p>
          </div>
          <Link
            href={hasProfile ? '/calculator' : '/start'}
            className="strata-btn-violet inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-[#c4b5fd]/50 bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-6 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(109,40,217,0.4)] transition-colors duration-150 hover:from-[#6d28d9] hover:to-[#8b5cf6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
          >
            {hasProfile ? 'Continue to calculator' : 'Start calculating'}
          </Link>
        </Card>
      </div>
    </section>
  )
}

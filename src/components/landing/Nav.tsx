'use client'

import { Menu } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { BrandMark } from '@/components/ui/BrandMark'
import { Sheet } from '@/components/ui/Sheet'
import { isProfileComplete } from '@/lib/calc'
import { useAppStore } from '@/lib/store'

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { hydrated, state } = useAppStore()
  const hasProfile = hydrated && isProfileComplete(state.profile)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-lg py-1 text-sm font-medium text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <BrandMark className="h-5 w-5 text-text" />
          <span translate="no">CGPA Calci</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 sm:flex">
          <a
            href="#how-it-works"
            className="text-sm text-text-secondary transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
          >
            How it works
          </a>
          <Link
            href="/help"
            className="text-sm text-text-secondary transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5"
          >
            Help
          </Link>
          <Link
            href={hasProfile ? '/calculator' : '/start'}
            className="inline-flex h-9 items-center justify-center rounded-lg bg-accent px-3.5 text-sm font-medium text-bg transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            Open calculator
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-white/[0.05] hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:hidden cursor-pointer"
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <Sheet
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="CGPA Calci"
        subtitle="VIT B.Tech IT (NEP R-2024)"
      >
        <div className="flex flex-col gap-2">
          <a
            href="#how-it-works"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[44px] items-center rounded-lg px-3 text-sm text-text hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            How it works
          </a>
          <Link
            href="/help"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[44px] items-center rounded-lg px-3 text-sm text-text hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Help &amp; formula
          </Link>
          <div className="pt-2">
            <Link
              href={hasProfile ? '/calculator' : '/start'}
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-full items-center justify-center rounded-lg bg-accent text-sm font-medium text-bg transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Open calculator
            </Link>
          </div>
        </div>
      </Sheet>
    </header>
  )
}

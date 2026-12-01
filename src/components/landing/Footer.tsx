import Link from 'next/link'
import { BrandMark } from '@/components/ui/BrandMark'

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-4 py-10 text-xs text-text-tertiary sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2 text-text-secondary">
          <BrandMark className="h-4 w-4" />
          <span translate="no" className="font-medium text-text">CGPA Calci</span>
          <span>·</span>
          <span>VIT B.Tech IT (NEP R-2024)</span>
        </div>

        <p className="max-w-md text-text-tertiary">
          Unofficial student-made tool. Always confirm results against your official marksheet.
        </p>

        <div className="flex items-center gap-4">
          <Link
            href="/help"
            className="rounded px-1.5 py-1 text-text-secondary transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          >
            Help
          </Link>
          <Link
            href="/calculator"
            className="rounded px-1.5 py-1 text-text-secondary transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          >
            Calculator
          </Link>
        </div>
      </div>
    </footer>
  )
}

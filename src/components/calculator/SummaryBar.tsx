'use client'

import { HelpCircle, MoreVertical, RotateCcw, Settings } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NumberDisplay } from '@/components/ui/NumberDisplay'
import { formatDelta } from '@/lib/format'

export interface SummaryBarProps {
  cgpa: number | null
  countedCount: number
  totalSemesters: number
  baselineCgpa: number | null
  hasChanges: boolean
  onResetChanges: () => void
  onOpenSettings: () => void
  onOpenHelp: () => void
  onOpenExport: () => void
}

export function SummaryBar({
  cgpa,
  countedCount,
  totalSemesters,
  baselineCgpa,
  hasChanges,
  onResetChanges,
  onOpenSettings,
  onOpenHelp,
  onOpenExport,
}: SummaryBarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const delta =
    cgpa !== null && baselineCgpa !== null ? cgpa - baselineCgpa : null
  const deltaInfo = formatDelta(delta)
  const showDelta = hasChanges && delta !== null && deltaInfo.direction !== 'flat'

  return (
    <div className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-md lg:hidden print:hidden">
      <div className="mx-auto flex max-w-[960px] items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5">
            <span
              className="text-3xl font-semibold tracking-[-0.03em] text-text"
              aria-live="polite"
            >
              <NumberDisplay value={cgpa} decimals={2} />
            </span>

            {showDelta ? (
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-xs font-medium tabular-nums ${
                  deltaInfo.direction === 'up'
                    ? 'bg-accent-tint text-accent'
                    : 'bg-danger/15 text-danger'
                }`}
              >
                {deltaInfo.direction === 'up' ? '▲' : '▼'} {deltaInfo.text}
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 truncate text-xs text-text-secondary tabular-nums">
            CGPA so far · based on {countedCount} of {totalSemesters} semesters
          </p>
        </div>

        <div className="relative flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenHelp}
            aria-label="How scores are calculated"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-secondary transition-colors duration-150 hover:bg-raised hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
          >
            <HelpCircle className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="More actions"
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-secondary transition-colors duration-150 hover:bg-raised hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
          >
            <MoreVertical className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          {menuOpen ? (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
              />
              <div
                role="menu"
                className="absolute right-0 top-full z-50 mt-1.5 w-48 rounded-xl border border-border-strong bg-overlay panel-edge p-1.5"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false)
                    onOpenExport()
                  }}
                  className="flex min-h-[40px] w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm text-text transition-colors hover:bg-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
                >
                  <span>Export sheet / PDF</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false)
                    onOpenSettings()
                  }}
                  className="flex min-h-[40px] w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm text-text transition-colors hover:bg-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
                >
                  <Settings className="h-4 w-4 text-text-secondary" strokeWidth={1.5} aria-hidden="true" />
                  <span>Settings</span>
                </button>
                {hasChanges ? (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false)
                      onResetChanges()
                    }}
                    className="flex min-h-[40px] w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm text-warning transition-colors hover:bg-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Reset changes</span>
                  </button>
                ) : null}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}

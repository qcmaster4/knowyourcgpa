'use client'

import type { AnySemNo } from '@/data/curriculum'
import type { SemesterSummary } from '@/lib/calc'
import { formatScore } from '@/lib/format'

export interface SemesterTabsProps {
  semesters: readonly SemesterSummary[]
  activeSem: AnySemNo
  onSelect: (sem: AnySemNo) => void
}

export function SemesterTabs({ semesters, activeSem, onSelect }: SemesterTabsProps) {
  return (
    <>
      {/* Mobile horizontal scrollable strip */}
      <div
        role="tablist"
        aria-label="Semesters"
        className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-border bg-bg px-4 py-2.5 lg:hidden print:hidden"
      >
        {semesters.map((s) => {
          const active = s.sem === activeSem
          const hasPartial = !s.isComplete && s.enteredCount > 0 && s.sem >= 5
          return (
            <button
              key={s.sem}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(s.sem)}
              className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border px-3 font-mono text-xs font-medium tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                active
                  ? 'border-accent/60 bg-accent-tint text-accent'
                  : 'border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text'
              }`}
            >
              <span>S{s.sem}</span>
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  s.isComplete
                    ? 'bg-accent'
                    : hasPartial
                      ? 'bg-warning'
                      : 'bg-white/15'
                }`}
              />
            </button>
          )
        })}
      </div>

      {/* Desktop left rail */}
      <nav aria-label="Semesters" className="hidden lg:flex lg:flex-col lg:gap-1.5 print:hidden">
        {semesters.map((s) => {
          const active = s.sem === activeSem
          const hasPartial = !s.isComplete && s.enteredCount > 0 && s.sem >= 5
          return (
            <button
              key={s.sem}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelect(s.sem)}
              className={`flex min-h-[46px] w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                active
                  ? 'border-accent/50 bg-accent-tint/70 text-text'
                  : 'border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    s.isComplete
                      ? 'bg-accent'
                      : hasPartial
                        ? 'bg-warning'
                        : 'bg-white/15'
                  }`}
                />
                <div>
                  <p className="text-sm font-medium leading-none">Semester {s.sem}</p>
                  <p className="mt-1 font-mono text-[11px] text-text-tertiary tabular-nums">
                    {s.credits} cr
                  </p>
                </div>
              </div>

              <span
                className={`font-mono text-sm font-medium tabular-nums ${
                  s.isComplete
                    ? 'text-accent'
                    : s.provisionalSgpa !== null
                      ? 'text-warning'
                      : 'text-text-tertiary'
                }`}
              >
                {s.isComplete
                  ? formatScore(s.displaySgpa)
                  : s.provisionalSgpa !== null
                    ? formatScore(s.provisionalSgpa)
                    : '–'}
              </span>
            </button>
          )
        })}
      </nav>
    </>
  )
}

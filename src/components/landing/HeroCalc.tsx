'use client'

import { useState } from 'react'
import { NumberDisplay } from '@/components/ui/NumberDisplay'

type DemoCourse = {
  id: string
  code: string
  name: string
  credits: number
}

const DEMO_COURSES: readonly DemoCourse[] = [
  { id: 'PCIT16', code: 'PCIT16', name: 'DevOps Lab', credits: 2 },
  { id: 'PCIT13T', code: 'PCIT13T', name: 'Cloud Computing', credits: 2 },
  { id: 'PRJIT04', code: 'PRJIT04', name: 'Project-1 (Synopsis)', credits: 3 },
]

const CHIPS = [10, 9, 8, 7, 6, 5, 0] as const

export function HeroCalc() {
  const [scores, setScores] = useState<Record<string, number>>({
    PCIT16: 9,
    PCIT13T: 8,
    PRJIT04: 10,
  })

  const totalCredits = DEMO_COURSES.reduce((acc, c) => acc + c.credits, 0)
  const weightedTotal = DEMO_COURSES.reduce((acc, c) => acc + (scores[c.id] ?? 0) * c.credits, 0)
  const sgpa = weightedTotal / totalCredits

  return (
    <div
      className="rounded-2xl border border-border-strong bg-surface panel-edge p-4 sm:p-6"
      aria-label="Interactive semester preview calculator"
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="text-xs text-text-tertiary">Interactive preview</p>
          <p className="mt-0.5 text-sm font-medium tracking-[-0.01em] text-text">
            Semester 6 sample
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-text-secondary">Live SGPA</p>
          <p className="mt-0.5 text-3xl font-semibold tracking-[-0.03em] text-accent" aria-live="polite">
            <NumberDisplay value={sgpa} decimals={2} />
          </p>
        </div>
      </div>

      <div className="divide-y divide-border">
        {DEMO_COURSES.map((course) => {
          const current = scores[course.id] ?? 0
          return (
            <div key={course.id} className="py-3.5 first:pt-3.5 last:pb-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-text">{course.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-text-tertiary tabular-nums">
                    <span translate="no">{course.code}</span> · {course.credits} cr · {current * course.credits} pts
                  </p>
                </div>
                <span
                  className={`shrink-0 font-mono text-sm font-medium tabular-nums ${
                    current === 0 ? 'text-danger' : 'text-text'
                  }`}
                >
                  {current === 0 ? 'F' : current}
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-7 gap-2" role="group" aria-label={`Grade point for ${course.name}`}>
                {CHIPS.map((gp) => {
                  const selected = current === gp
                  const isFail = gp === 0
                  return (
                    <button
                      key={gp}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setScores((prev) => ({ ...prev, [course.id]: gp }))}
                      className={`h-9 min-h-[36px] rounded-lg border font-mono text-xs font-medium tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer ${
                        selected
                          ? isFail
                            ? 'border-danger/70 bg-danger/20 text-red-200'
                            : 'border-accent bg-accent/20 text-accent'
                          : 'border-white/20 bg-raised text-text hover:border-white/40 hover:bg-overlay'
                      }`}
                    >
                      {isFail ? 'F' : gp}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-1 flex items-center justify-between rounded-lg border border-border bg-raised px-3.5 py-2.5 font-mono text-xs text-text-secondary tabular-nums">
        <span>
          {weightedTotal} ÷ {totalCredits} credits
        </span>
        <span className="font-medium text-text">{sgpa.toFixed(4)}</span>
      </div>
    </div>
  )
}

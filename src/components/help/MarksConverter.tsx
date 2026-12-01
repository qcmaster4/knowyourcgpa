'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { percentageToGradePoint } from '@/lib/calc'

export function MarksConverter() {
  const [obtainedRaw, setObtainedRaw] = useState('56')
  const [totalRaw, setTotalRaw] = useState('75')

  const obtained = obtainedRaw.trim() === '' ? null : Number(obtainedRaw)
  const total = totalRaw.trim() === '' ? null : Number(totalRaw)

  const invalidTotal = total !== null && (!Number.isFinite(total) || total <= 0)
  const invalidObtained =
    obtained !== null &&
    (!Number.isFinite(obtained) || obtained < 0 || (total !== null && total > 0 && obtained > total))

  const canCompute =
    obtained !== null &&
    total !== null &&
    !invalidTotal &&
    !invalidObtained

  const percentage = canCompute ? (obtained / total) * 100 : null
  const gp = percentage !== null ? percentageToGradePoint(percentage) : null

  return (
    <Card className="p-4 sm:p-6">
      <h3 className="text-sm font-medium text-text">Quick marks converter</h3>
      <p className="mt-1 text-xs text-text-secondary">
        Check how any raw mark total maps to a grade point. Percentage is never rounded before the band lookup.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end">
        <div>
          <label htmlFor="conv-obtained" className="block text-xs text-text-secondary">
            Marks obtained
          </label>
          <input
            id="conv-obtained"
            name="obtained"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={obtainedRaw}
            onChange={(e) => setObtainedRaw(e.target.value)}
            placeholder="e.g. 56…"
            autoComplete="off"
            className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-raised px-3 font-mono text-base text-text tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          />
        </div>

        <div>
          <label htmlFor="conv-total" className="block text-xs text-text-secondary">
            Total max marks
          </label>
          <input
            id="conv-total"
            name="total"
            type="number"
            inputMode="decimal"
            min={1}
            step="any"
            value={totalRaw}
            onChange={(e) => setTotalRaw(e.target.value)}
            placeholder="e.g. 75…"
            autoComplete="off"
            className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-raised px-3 font-mono text-base text-text tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          />
        </div>

        <div className="flex h-11 items-center justify-between rounded-lg border border-border bg-raised px-3.5">
          <span className="text-xs text-text-secondary">
            {percentage !== null ? `${percentage.toFixed(2)}%` : 'Result'}
          </span>
          <span
            className={`font-mono text-base font-medium tabular-nums ${
              gp === 0 ? 'text-danger' : gp !== null ? 'text-accent' : 'text-text-tertiary'
            }`}
          >
            {gp === null ? '–' : gp === 0 ? 'F (0)' : `GP ${gp}`}
          </span>
        </div>
      </div>

      {invalidTotal ? (
        <p className="mt-2 text-xs text-danger" role="alert">
          Total marks must be greater than 0.
        </p>
      ) : invalidObtained ? (
        <p className="mt-2 text-xs text-danger" role="alert">
          Obtained marks must be between 0 and {total ?? 'total'}.
        </p>
      ) : null}
    </Card>
  )
}

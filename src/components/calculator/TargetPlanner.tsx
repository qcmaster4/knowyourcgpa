'use client'

import { useId, useState } from 'react'
import { Card } from '@/components/ui/Card'
import { CGPA_METHOD } from '@/config/rules'
import { computeTargetPlan, type SemesterSummary } from '@/lib/calc'

export interface TargetPlannerProps {
  semesters: readonly SemesterSummary[]
  embedded?: boolean
}

const TARGET_PATTERN = /^\d{1,2}(\.\d{0,2})?$/

export function TargetPlanner({ semesters, embedded = false }: TargetPlannerProps) {
  const inputId = useId()
  const [targetText, setTargetText] = useState('9.00')
  const [error, setError] = useState<string | null>(null)

  const remainingCount = semesters.filter((s) => !s.isComplete).length
  if (remainingCount === 0) return null

  const trimmed = targetText.trim()
  let targetNum: number | null = null
  if (trimmed !== '' && TARGET_PATTERN.test(trimmed)) {
    const parsed = Number(trimmed)
    if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 10) {
      targetNum = parsed
    }
  }

  const plan = computeTargetPlan(targetNum, semesters, CGPA_METHOD)

  const handleChange = (raw: string) => {
    setTargetText(raw)
    const t = raw.trim()
    if (t === '') {
      setError(null)
      return
    }
    if (!TARGET_PATTERN.test(t)) {
      setError('Enter a target between 0 and 10 (max 2 decimals).')
      return
    }
    const n = Number(t)
    if (!Number.isFinite(n) || n < 0 || n > 10) {
      setError('Target CGPA must be between 0.00 and 10.00.')
      return
    }
    setError(null)
  }

  const body = (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-medium tracking-[-0.01em] text-text">Target planner</h3>
        <p className="mt-0.5 text-xs text-text-secondary">
          See the average SGPA needed across your remaining {plan.remainingCount}{' '}
          {plan.remainingCount === 1 ? 'semester' : 'semesters'}.
        </p>
      </div>

      <div>
        <label htmlFor={inputId} className="block text-xs text-text-secondary">
          Target CGPA
        </label>
        <input
          id={inputId}
          name="target-cgpa"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          value={targetText}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="e.g. 9.00…"
          aria-invalid={error !== null}
          className={`mt-1.5 h-11 w-full rounded-lg border bg-raised px-3 font-mono text-base text-text tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
            error ? 'border-danger' : 'border-border-strong'
          }`}
        />
        {error ? (
          <p role="alert" className="mt-1.5 text-xs text-danger">
            {error}
          </p>
        ) : null}
      </div>

      {plan.requiredAverageSgpa !== null && !error ? (
        <div className="rounded-lg border border-border bg-raised px-3 py-2.5 text-xs leading-relaxed">
          {plan.isAlreadyMet ? (
            <p className="text-accent">
              Target already secured — any passing SGPA in the remaining{' '}
              {plan.remainingCount}{' '}
              {plan.remainingCount === 1 ? 'semester' : 'semesters'} keeps you at or above{' '}
              <span className="font-mono tabular-nums">{targetNum?.toFixed(2)}</span>.
            </p>
          ) : plan.isAchievable ? (
            <p className="text-text">
              You need an average SGPA of{' '}
              <span className="font-mono font-medium text-accent tabular-nums">
                {plan.requiredAverageSgpa.toFixed(2)}
              </span>{' '}
              across the next {plan.remainingCount}{' '}
              {plan.remainingCount === 1 ? 'semester' : 'semesters'}.
            </p>
          ) : (
            <p className="text-warning">
              Not reachable yet: you would need{' '}
              <span className="font-mono font-medium tabular-nums">
                {plan.requiredAverageSgpa.toFixed(2)}
              </span>{' '}
              across {plan.remainingCount}{' '}
              {plan.remainingCount === 1 ? 'semester' : 'semesters'} (max is 10.00).
            </p>
          )}
        </div>
      ) : null}
    </div>
  )

  if (embedded) return body
  return <Card className="p-4">{body}</Card>
}

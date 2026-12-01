'use client'

import { useId, useState } from 'react'
import { Card } from '@/components/ui/Card'
import { NumberDisplay } from '@/components/ui/NumberDisplay'
import type { AnySemNo } from '@/data/curriculum'

export interface SgpaOnlyCardProps {
  sem: AnySemNo
  credits: number
  value: number | null
  onChange: (value: number | null) => void
  embedded?: boolean
}

const SGPA_PATTERN = /^\d{1,2}(\.\d{0,2})?$/

export function SgpaOnlyCard({
  sem,
  credits,
  value,
  onChange,
  embedded = false,
}: SgpaOnlyCardProps) {
  const inputId = useId()
  const errorId = useId()
  const [draft, setDraft] = useState<{
    sem: AnySemNo
    syncedValue: number | null
    text: string
    error: string | null
  } | null>(null)

  const isDraftActive =
    draft !== null && draft.sem === sem && draft.syncedValue === value
  const text = isDraftActive ? draft.text : value === null ? '' : String(value)
  const error = isDraftActive ? draft.error : null

  const handleChange = (raw: string) => {
    const trimmed = raw.trim()
    if (trimmed === '') {
      setDraft({ sem, syncedValue: null, text: '', error: null })
      onChange(null)
      return
    }
    if (!SGPA_PATTERN.test(trimmed)) {
      setDraft({
        sem,
        syncedValue: value,
        text: raw,
        error: 'Enter a number between 0 and 10 with up to 2 decimal places.',
      })
      return
    }
    const num = Number(trimmed)
    if (!Number.isFinite(num) || num < 0 || num > 10) {
      setDraft({
        sem,
        syncedValue: value,
        text: raw,
        error: 'SGPA must be between 0.00 and 10.00.',
      })
      return
    }
    setDraft({ sem, syncedValue: num, text: raw, error: null })
    onChange(num)
  }

  const inner = (
    <div className="space-y-4">
      {!embedded ? (
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 className="text-lg font-medium tracking-[-0.015em] text-text">Semester {sem}</h2>
            <p className="mt-0.5 font-mono text-xs text-text-secondary tabular-nums">
              {credits} credits · Final SGPA only
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-text-secondary">SGPA</p>
            <p className="mt-0.5 text-2xl font-semibold tracking-[-0.025em] text-accent">
              <NumberDisplay value={value} decimals={2} />
            </p>
          </div>
        </div>
      ) : null}

      <div>
        <label htmlFor={inputId} className="block text-sm font-medium text-text">
          Official SGPA for Semester {sem}
        </label>
        <p className="mt-0.5 text-xs text-text-secondary">
          Enter the 2-decimal SGPA from your V-ERP marksheet (0.00 to 10.00).
        </p>

        <div className="mt-3 flex items-center gap-3">
          <input
            id={inputId}
            name={`sem-${sem}-sgpa`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            value={text}
            onChange={(e) => handleChange(e.target.value)}
            onFocus={(e) => e.currentTarget.scrollIntoView({ block: 'center', behavior: 'smooth' })}
            placeholder="e.g. 9.42…"
            aria-invalid={error !== null}
            aria-describedby={error ? errorId : undefined}
            className={`h-12 w-full max-w-[200px] rounded-lg border bg-raised px-3.5 font-mono text-base text-text tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
              error ? 'border-danger' : 'border-border-strong'
            }`}
          />
          {text !== '' ? (
            <button
              type="button"
              onClick={() => {
                setDraft({ sem, syncedValue: null, text: '', error: null })
                onChange(null)
              }}
              className="inline-flex h-11 items-center rounded-lg border border-border bg-raised px-3.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
            >
              Clear
            </button>
          ) : null}
        </div>

        {error ? (
          <p id={errorId} role="alert" className="mt-2 text-xs text-danger">
            {error}
          </p>
        ) : (
          <p className="mt-2 text-xs text-text-tertiary">
            {value !== null
              ? 'Counted in your overall CGPA.'
              : 'Leave blank if you have not received this semester yet.'}
          </p>
        )}
      </div>
    </div>
  )

  if (embedded) return inner
  return <Card className="p-4 sm:p-6">{inner}</Card>
}

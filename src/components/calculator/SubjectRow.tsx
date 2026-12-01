'use client'

import { SlidersHorizontal } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { isValidGradePoint, type CourseComputation, type Entry } from '@/lib/calc'
import { formatGradePointLabel } from '@/lib/format'

export interface SubjectRowProps {
  row: CourseComputation
  entry: Entry | undefined
  rowIndex: number
  totalRows: number
  showWorking: boolean
  onOpenSheet: (courseId: string) => void
  onQuickGpChange: (courseId: string, gp: number | null) => void
  onMoveRow: (nextIndex: number) => void
}

const KIND_LABEL: Record<CourseComputation['course']['kind'], string> = {
  theory: 'Theory',
  lab: 'Lab',
  other: 'Project / Audit',
}

export function SubjectRow({
  row,
  entry,
  rowIndex,
  totalRows,
  showWorking,
  onOpenSheet,
  onQuickGpChange,
  onMoveRow,
}: SubjectRowProps) {
  const { course, gp, weighted, percentage } = row
  const [inlineError, setInlineError] = useState(false)

  const handleDesktopInput = (raw: string) => {
    const trimmed = raw.trim()
    if (trimmed === '') {
      setInlineError(false)
      onQuickGpChange(course.id, null)
      return
    }
    if (trimmed.toUpperCase() === 'F') {
      setInlineError(false)
      onQuickGpChange(course.id, 0)
      return
    }
    if (!/^\d{1,2}$/.test(trimmed)) {
      setInlineError(true)
      return
    }
    const num = Number(trimmed)
    if (!isValidGradePoint(num)) {
      setInlineError(true)
      return
    }
    setInlineError(false)
    onQuickGpChange(course.id, num)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (rowIndex + 1 < totalRows) {
        onMoveRow(rowIndex + 1)
      }
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = gp === null ? 5 : Math.min(10, gp + 1)
      setInlineError(false)
      onQuickGpChange(course.id, next)
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = gp === null ? 0 : Math.max(0, gp - 1)
      setInlineError(false)
      onQuickGpChange(course.id, next)
    }
  }

  const isFail = gp === 0
  const isMarksMode = entry?.mode === 'marks'

  return (
    <div className="flex items-center justify-between gap-3 py-3.5 first:pt-3 last:pb-3">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="text-sm font-medium leading-snug text-text">{course.name}</p>
          {course.tag ? (
            <span className="inline-flex items-center rounded-full border border-border-strong bg-raised px-2 py-0.5 text-[11px] text-text-secondary">
              {course.tag}
            </span>
          ) : null}
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-text-tertiary">
          <span translate="no" className="font-mono">
            {course.code}
          </span>
          <span aria-hidden="true">·</span>
          <span>{KIND_LABEL[course.kind]}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-text-secondary tabular-nums">
            {course.credits} cr
          </span>
          {isMarksMode && percentage !== null ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-accent tabular-nums">
                {percentage.toFixed(1)}%
              </span>
            </>
          ) : null}
        </div>

        {showWorking ? (
          <p className="mt-1 font-mono text-xs text-text-secondary tabular-nums">
            {gp !== null && weighted !== null
              ? `${gp} × ${course.credits} = ${weighted}`
              : `– × ${course.credits} = –`}
          </p>
        ) : null}
      </div>

      {/* Mobile score button (opens bottom sheet) */}
      <div className="flex shrink-0 items-center gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => onOpenSheet(course.id)}
          aria-label={`Set score for ${course.name}, current ${formatGradePointLabel(gp)}`}
          className={`inline-flex h-11 min-w-[52px] items-center justify-center rounded-lg border px-2.5 font-mono text-base font-medium tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer ${
            gp === null
              ? 'border-white/25 bg-raised text-text-secondary'
              : isFail
                ? 'border-danger/70 bg-danger/20 text-red-200'
                : 'border-accent bg-accent/20 text-accent'
          }`}
        >
          {formatGradePointLabel(gp)}
        </button>
      </div>

      {/* Desktop direct numeric input + marks sheet trigger */}
      <div className="hidden shrink-0 items-center gap-2 sm:flex">
        <input
          type="text"
          name={`gp-${course.id}`}
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          data-score-row={rowIndex}
          aria-label={`Grade point for ${course.name}`}
          value={gp === null ? '' : gp === 0 ? '0' : String(gp)}
          placeholder="–"
          onChange={(e) => handleDesktopInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className={`h-10 w-14 rounded-lg border bg-raised px-2 text-center font-mono text-base font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
            inlineError
              ? 'border-danger text-danger'
              : gp === null
                ? 'border-border-strong text-text placeholder:text-text-tertiary'
                : isFail
                  ? 'border-danger/55 bg-danger/10 text-danger'
                  : 'border-accent/45 text-accent'
          }`}
        />

        <button
          type="button"
          onClick={() => onOpenSheet(course.id)}
          aria-label={`Open score & marks entry for ${course.name}`}
          title="Chips or ISA/MSE/ESE marks"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-raised text-text-secondary transition-colors duration-150 hover:border-border-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
        >
          <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

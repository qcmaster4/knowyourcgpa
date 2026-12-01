'use client'

import { useRef, useState } from 'react'
import { Card } from '@/components/ui/Card'
import { NumberDisplay } from '@/components/ui/NumberDisplay'
import { ProgressRing } from '@/components/ui/ProgressRing'
import { SegmentedTabs } from '@/components/ui/Tabs'
import type { SemNo } from '@/data/curriculum'
import type { Entry, SemesterSummary } from '@/lib/calc'
import { formatScore } from '@/lib/format'
import { SgpaOnlyCard } from './SgpaOnlyCard'
import { SubjectRow } from './SubjectRow'

export interface SemesterCardProps {
  summary: SemesterSummary
  semSgpaValue: number | null
  entries: Readonly<Record<string, Entry>>
  onModeChange: (sem: SemNo, mode: 'subjects' | 'sgpa') => void
  onSemSgpaChange: (sem: SemNo, value: number | null) => void
  onOpenScoreSheet: (courseId: string) => void
  onQuickGpChange: (courseId: string, gp: number | null) => void
}

export function SemesterCard({
  summary,
  semSgpaValue,
  entries,
  onModeChange,
  onSemSgpaChange,
  onOpenScoreSheet,
  onQuickGpChange,
}: SemesterCardProps) {
  const [showWorking, setShowWorking] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const sem = summary.sem as SemNo

  const handleMoveRow = (nextIndex: number) => {
    const input = listRef.current?.querySelector<HTMLInputElement>(
      `[data-score-row="${nextIndex}"]`,
    )
    input?.focus()
    input?.select()
  }

  return (
    <Card className="p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-medium tracking-[-0.015em] text-text">
              Semester {sem}
            </h2>
            <span className="rounded-full border border-border bg-raised px-2.5 py-0.5 font-mono text-xs text-text-secondary tabular-nums">
              {summary.credits} cr
            </span>
          </div>

          {summary.mode === 'subjects' ? (
            <div className="mt-1.5 flex items-center gap-2 text-xs text-text-secondary">
              <ProgressRing
                value={summary.enteredCount}
                max={summary.totalCount}
                size={16}
                strokeWidth={2}
                className="text-text-tertiary"
              />
              <span className="tabular-nums">
                {summary.enteredCount} / {summary.totalCount} scores entered
              </span>
            </div>
          ) : (
            <p className="mt-1.5 text-xs text-text-secondary">
              Using official semester SGPA
            </p>
          )}
        </div>

        <div className="text-right">
          {summary.isComplete ? (
            <>
              <p className="text-xs text-text-secondary">SGPA</p>
              <p className="mt-0.5 text-3xl font-semibold tracking-[-0.03em] text-accent">
                <NumberDisplay value={summary.displaySgpa} decimals={2} />
              </p>
            </>
          ) : summary.provisionalSgpa !== null ? (
            <>
              <p className="text-xs text-warning">Provisional · Not counted yet</p>
              <p className="mt-0.5 text-2xl font-semibold tracking-[-0.025em] text-text-secondary">
                <NumberDisplay value={summary.provisionalSgpa} decimals={2} />
              </p>
            </>
          ) : (
            <>
              <p className="text-xs text-text-tertiary">Not counted yet</p>
              <p className="mt-0.5 font-mono text-2xl font-medium text-text-tertiary tabular-nums">
                –
              </p>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-secondary">Enter:</span>
          <SegmentedTabs
            ariaLabel={`Entry mode for Semester ${sem}`}
            items={[
              { id: 'subjects', label: 'Subject scores' },
              { id: 'sgpa', label: 'Official SGPA' },
            ]}
            value={summary.mode}
            onChange={(nextMode) => onModeChange(sem, nextMode)}
          />
        </div>

        {summary.mode === 'subjects' ? (
          <button
            type="button"
            aria-pressed={showWorking}
            onClick={() => setShowWorking((v) => !v)}
            className={`inline-flex h-9 items-center rounded-lg border px-3 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer ${
              showWorking
                ? 'border-accent/55 bg-accent-tint text-accent'
                : 'border-border bg-raised text-text-secondary hover:border-border-strong hover:text-text'
            }`}
          >
            {showWorking ? 'Hide working' : 'Show working'}
          </button>
        ) : null}
      </div>

      {summary.mode === 'sgpa' ? (
        <div className="mt-5">
          <SgpaOnlyCard
            sem={sem}
            credits={summary.credits}
            value={semSgpaValue}
            onChange={(val) => onSemSgpaChange(sem, val)}
            embedded
          />
        </div>
      ) : (
        <div className="mt-4">
          <div ref={listRef} className="divide-y divide-border">
            {summary.rows.map((row, index) => (
              <SubjectRow
                key={row.course.id}
                row={row}
                entry={entries[row.course.id]}
                rowIndex={index}
                totalRows={summary.rows.length}
                showWorking={showWorking}
                onOpenSheet={onOpenScoreSheet}
                onQuickGpChange={onQuickGpChange}
                onMoveRow={handleMoveRow}
              />
            ))}
          </div>

          {showWorking ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-raised px-3.5 py-2.5 font-mono text-xs text-text-secondary tabular-nums">
              <span>
                Σ weighted = <strong className="font-medium text-text">{summary.weightedTotal}</strong> · Σ credits ={' '}
                <strong className="font-medium text-text">{summary.credits}</strong>
              </span>
              <span className="text-text">
                {summary.isComplete
                  ? `${summary.weightedTotal} ÷ ${summary.credits} = ${formatScore(summary.sgpa, 4)} (${formatScore(summary.displaySgpa)})`
                  : 'Complete all subjects to finalize SGPA'}
              </span>
            </div>
          ) : null}
        </div>
      )}
    </Card>
  )
}

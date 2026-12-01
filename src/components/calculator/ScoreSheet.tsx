'use client'

import { useId, useState } from 'react'
import { VALID_GRADE_POINTS } from '@/config/rules'
import type { Course } from '@/data/curriculum'
import {
  courseMaxMarks,
  isValidGradePoint,
  marksToPercentage,
  percentageToGradePoint,
  type Entry,
} from '@/lib/calc'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { Sheet } from '@/components/ui/Sheet'
import { SegmentedTabs } from '@/components/ui/Tabs'
import { Tooltip } from '@/components/ui/Tooltip'

export interface ScoreSheetProps {
  course: Course | null
  entry: Entry | undefined
  onClose: () => void
  onSave: (courseId: string, entry: Entry | null) => void
}

type ComponentKey = 'isa' | 'mse' | 'ese'

const COMPONENT_HELP: Record<ComponentKey, string> = {
  isa: 'In-Semester Assessment: continuous class tests, quizzes, and assignments.',
  mse: 'Mid-Semester Exam conducted mid-term.',
  ese: 'End-Semester Exam (practical/oral exam for laboratory courses).',
}

function ScoreSheetBody({
  course,
  entry,
  onClose,
  onSave,
}: {
  course: Course
  entry: Entry | undefined
  onClose: () => void
  onSave: (courseId: string, entry: Entry | null) => void
}) {
  const gpInputId = useId()
  const [tab, setTab] = useState<'gp' | 'marks'>(() =>
    entry?.mode === 'marks' ? 'marks' : 'gp',
  )
  const [gpText, setGpText] = useState<string>(() => {
    if (entry?.mode === 'gp' && entry.gp !== null) return String(entry.gp)
    if (entry?.mode === 'marks') {
      const pct = marksToPercentage(entry, course)
      return pct !== null ? String(percentageToGradePoint(pct)) : ''
    }
    return ''
  })
  const [gpError, setGpError] = useState<string | null>(null)

  const [isaText, setIsaText] = useState<string>(() =>
    entry?.mode === 'marks' && entry.isa !== null ? String(entry.isa) : '',
  )
  const [mseText, setMseText] = useState<string>(() =>
    entry?.mode === 'marks' && entry.mse !== null ? String(entry.mse) : '',
  )
  const [eseText, setEseText] = useState<string>(() =>
    entry?.mode === 'marks' && entry.ese !== null ? String(entry.ese) : '',
  )

  const totalMax = courseMaxMarks(course)
  const currentGp =
    entry?.mode === 'gp'
      ? entry.gp
      : entry?.mode === 'marks'
        ? (() => {
            const p = marksToPercentage(entry, course)
            return p !== null ? percentageToGradePoint(p) : null
          })()
        : null

  const handleChipSelect = (gp: number) => {
    onSave(course.id, { mode: 'gp', gp })
    onClose()
  }

  const handleGpTextChange = (raw: string) => {
    setGpText(raw)
    const trimmed = raw.trim()
    if (trimmed === '') {
      setGpError(null)
      onSave(course.id, null)
      return
    }
    if (trimmed.toUpperCase() === 'F') {
      setGpError(null)
      onSave(course.id, { mode: 'gp', gp: 0 })
      return
    }
    if (!/^\d+$/.test(trimmed)) {
      setGpError('Enter a whole number from 0 to 10 (or F).')
      return
    }
    const num = Number(trimmed)
    if (!isValidGradePoint(num)) {
      setGpError('Grade point must be an integer between 0 and 10.')
      return
    }
    setGpError(null)
    onSave(course.id, { mode: 'gp', gp: num })
  }

  const parseComponent = (raw: string, max: number | undefined) => {
    if (max === undefined) return { value: null, error: null }
    const trimmed = raw.trim()
    if (trimmed === '') return { value: null, error: null }
    const num = Number(trimmed)
    if (!Number.isFinite(num) || num < 0 || num > max) {
      return { value: null, error: `Enter 0 to ${max}.` }
    }
    return { value: num, error: null }
  }

  const isaParsed = parseComponent(isaText, course.marks.isa)
  const mseParsed = parseComponent(mseText, course.marks.mse)
  const eseParsed = parseComponent(eseText, course.marks.ese)

  const syncMarks = (nextIsaRaw: string, nextMseRaw: string, nextEseRaw: string) => {
    const pIsa = parseComponent(nextIsaRaw, course.marks.isa)
    const pMse = parseComponent(nextMseRaw, course.marks.mse)
    const pEse = parseComponent(nextEseRaw, course.marks.ese)

    if (pIsa.error || pMse.error || pEse.error) return

    if (pIsa.value === null && pMse.value === null && pEse.value === null) {
      onSave(course.id, null)
      return
    }

    onSave(course.id, {
      mode: 'marks',
      isa: pIsa.value,
      mse: course.marks.mse !== undefined ? pMse.value : null,
      ese: course.marks.ese !== undefined ? pEse.value : null,
    })
  }

  const livePercentage =
    !isaParsed.error && !mseParsed.error && !eseParsed.error
      ? marksToPercentage(
          { isa: isaParsed.value, mse: mseParsed.value, ese: eseParsed.value },
          course,
        )
      : null
  const liveMarksGp = livePercentage !== null ? percentageToGradePoint(livePercentage) : null

  return (
    <div className="space-y-5">
      <SegmentedTabs
        ariaLabel="Score entry method"
        items={[
          { id: 'gp', label: 'Grade point' },
          { id: 'marks', label: 'Enter marks' },
        ]}
        value={tab}
        onChange={setTab}
        className="grid w-full grid-cols-2"
      />

      {tab === 'gp' ? (
        <div className="space-y-4">
          <div>
            <p className="text-xs text-text-secondary">
              Tap a grade point (selects and closes):
            </p>
            <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {VALID_GRADE_POINTS.map((gp) => (
                <Chip
                  key={gp}
                  selected={currentGp === gp}
                  tone={gp === 0 ? 'danger' : 'default'}
                  onClick={() => handleChipSelect(gp)}
                >
                  {gp === 0 ? 'F' : gp}
                </Chip>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <label htmlFor={gpInputId} className="block text-xs text-text-secondary">
              Or enter a whole number (0–10)
            </label>
            <input
              id={gpInputId}
              name="grade-point"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              spellCheck={false}
              value={gpText}
              onChange={(e) => handleGpTextChange(e.target.value)}
              placeholder="0–10 or F…"
              aria-invalid={gpError !== null}
              className={`mt-1.5 h-11 w-full rounded-lg border bg-raised px-3 font-mono text-base text-text tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
                gpError ? 'border-danger' : 'border-border-strong'
              }`}
            />
            {gpError ? (
              <p role="alert" className="mt-1.5 text-xs text-danger">
                {gpError}
              </p>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="marks-isa" className="text-xs font-medium text-text">
                  ISA
                </label>
                <span className="flex items-center gap-0.5 font-mono text-xs text-text-tertiary tabular-nums">
                  of {course.marks.isa}
                  <Tooltip label="About ISA" content={COMPONENT_HELP.isa} />
                </span>
              </div>
              <input
                id="marks-isa"
                name="isa"
                type="number"
                inputMode="decimal"
                min={0}
                max={course.marks.isa}
                step="any"
                autoComplete="off"
                value={isaText}
                onChange={(e) => {
                  const v = e.target.value
                  setIsaText(v)
                  syncMarks(v, mseText, eseText)
                }}
                placeholder={`0–${course.marks.isa}…`}
                className={`mt-1 h-11 w-full rounded-lg border bg-raised px-3 font-mono text-base text-text tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
                  isaParsed.error ? 'border-danger' : 'border-border-strong'
                }`}
              />
              {isaParsed.error ? (
                <p role="alert" className="mt-1 text-xs text-danger">
                  {isaParsed.error}
                </p>
              ) : null}
            </div>

            {course.marks.mse !== undefined ? (
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="marks-mse" className="text-xs font-medium text-text">
                    MSE
                  </label>
                  <span className="flex items-center gap-0.5 font-mono text-xs text-text-tertiary tabular-nums">
                    of {course.marks.mse}
                    <Tooltip label="About MSE" content={COMPONENT_HELP.mse} />
                  </span>
                </div>
                <input
                  id="marks-mse"
                  name="mse"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={course.marks.mse}
                  step="any"
                  autoComplete="off"
                  value={mseText}
                  onChange={(e) => {
                    const v = e.target.value
                    setMseText(v)
                    syncMarks(isaText, v, eseText)
                  }}
                  placeholder={`0–${course.marks.mse}…`}
                  className={`mt-1 h-11 w-full rounded-lg border bg-raised px-3 font-mono text-base text-text tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
                    mseParsed.error ? 'border-danger' : 'border-border-strong'
                  }`}
                />
                {mseParsed.error ? (
                  <p role="alert" className="mt-1 text-xs text-danger">
                    {mseParsed.error}
                  </p>
                ) : null}
              </div>
            ) : null}

            {course.marks.ese !== undefined ? (
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="marks-ese" className="text-xs font-medium text-text">
                    ESE
                  </label>
                  <span className="flex items-center gap-0.5 font-mono text-xs text-text-tertiary tabular-nums">
                    of {course.marks.ese}
                    <Tooltip
                      label="About ESE"
                      content={
                        course.kind === 'lab'
                          ? 'End-Semester Practical / Oral Examination.'
                          : COMPONENT_HELP.ese
                      }
                    />
                  </span>
                </div>
                <input
                  id="marks-ese"
                  name="ese"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={course.marks.ese}
                  step="any"
                  autoComplete="off"
                  value={eseText}
                  onChange={(e) => {
                    const v = e.target.value
                    setEseText(v)
                    syncMarks(isaText, mseText, v)
                  }}
                  placeholder={`0–${course.marks.ese}…`}
                  className={`mt-1 h-11 w-full rounded-lg border bg-raised px-3 font-mono text-base text-text tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 ${
                    eseParsed.error ? 'border-danger' : 'border-border-strong'
                  }`}
                />
                {eseParsed.error ? (
                  <p role="alert" className="mt-1 text-xs text-danger">
                    {eseParsed.error}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border bg-raised px-3.5 py-2.5">
            <div>
              <p className="text-xs text-text-secondary">Calculated result</p>
              <p className="mt-0.5 font-mono text-xs text-text-tertiary tabular-nums">
                {livePercentage !== null
                  ? `${livePercentage.toFixed(2)}% of ${totalMax}`
                  : 'Fill all components to compute'}
              </p>
            </div>
            <span
              className={`font-mono text-lg font-medium tabular-nums ${
                liveMarksGp === 0
                  ? 'text-danger'
                  : liveMarksGp !== null
                    ? 'text-accent'
                    : 'text-text-tertiary'
              }`}
            >
              {liveMarksGp === null ? '–' : liveMarksGp === 0 ? 'F (0)' : `GP ${liveMarksGp}`}
            </span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            onSave(course.id, null)
            onClose()
          }}
        >
          Clear score
        </Button>
        <Button variant="primary" size="sm" onClick={onClose}>
          Done
        </Button>
      </div>
    </div>
  )
}

export function ScoreSheet({ course, entry, onClose, onSave }: ScoreSheetProps) {
  if (!course) {
    return (
      <Sheet open={false} onClose={onClose} title="">
        {null}
      </Sheet>
    )
  }

  const totalMax = courseMaxMarks(course)

  return (
    <Sheet
      open={true}
      onClose={onClose}
      title={course.name}
      subtitle={`${course.code} · ${course.credits} ${course.credits === 1 ? 'credit' : 'credits'} · Total max ${totalMax}`}
    >
      <ScoreSheetBody
        key={course.id}
        course={course}
        entry={entry}
        onClose={onClose}
        onSave={onSave}
      />
    </Sheet>
  )
}

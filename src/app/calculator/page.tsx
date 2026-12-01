'use client'

import {
  Download,
  HelpCircle,
  RotateCcw,
  Settings,
  Target,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ExportMenu } from '@/components/calculator/ExportMenu'
import { PrintSheet } from '@/components/calculator/PrintSheet'
import { SemesterCard } from '@/components/calculator/SemesterCard'
import { SemesterTabs } from '@/components/calculator/SemesterTabs'
import { SettingsSheet } from '@/components/calculator/SettingsSheet'
import { ScoreSheet } from '@/components/calculator/ScoreSheet'
import { SgpaOnlyCard } from '@/components/calculator/SgpaOnlyCard'
import { SummaryBar } from '@/components/calculator/SummaryBar'
import { TargetPlanner } from '@/components/calculator/TargetPlanner'
import { HelpContent } from '@/components/help/HelpContent'
import { BrandMark } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { NumberDisplay } from '@/components/ui/NumberDisplay'
import { Sheet } from '@/components/ui/Sheet'
import { Toast } from '@/components/ui/Toast'
import {
  MDM_COURSE3,
  TRACKS,
  VEC_OPTIONS,
  buildSemester,
  type AnySemNo,
  type Course,
  type SemNo,
} from '@/data/curriculum'
import { computeProgramResults, isProfileComplete } from '@/lib/calc'
import { formatDelta } from '@/lib/format'
import { storeActions, useAppStore } from '@/lib/store'

function CalculatorSkeleton() {
  return (
    <div className="min-h-dvh bg-bg" aria-busy="true" aria-label="Loading calculator">
      <div className="h-14 border-b border-border px-4">
        <div className="mx-auto flex h-full max-w-[1040px] items-center justify-between">
          <div className="h-6 w-32 animate-pulse rounded-md bg-surface" />
          <div className="h-8 w-24 animate-pulse rounded-md bg-surface" />
        </div>
      </div>
      <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="hidden lg:block lg:col-span-3 space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded-lg bg-surface" />
            ))}
          </div>
          <div className="lg:col-span-6 space-y-3">
            <div className="h-72 animate-pulse rounded-xl bg-surface" />
          </div>
          <div className="hidden lg:block lg:col-span-3 space-y-4">
            <div className="h-44 animate-pulse rounded-xl bg-surface" />
            <div className="h-40 animate-pulse rounded-xl bg-surface" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CalculatorPage() {
  const router = useRouter()
  const { hydrated, state, baseline } = useAppStore()

  const [selectedSem, setSelectedSem] = useState<AnySemNo | null>(null)
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null)
  const [exportOpen, setExportOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [targetOpen, setTargetOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const notify = (msg: string) => {
    setToastMsg(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2800)
  }

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (hydrated && !isProfileComplete(state.profile)) {
      router.replace('/start')
    }
  }, [hydrated, state.profile, router])

  const result = useMemo(
    () =>
      computeProgramResults({
        profile: state.profile,
        sgpaOnly: state.sgpaOnly,
        semMode: state.semMode,
        semSgpa: state.semSgpa,
        entries: state.entries,
      }),
    [state],
  )

  const baselineResult = useMemo(
    () =>
      computeProgramResults({
        profile: baseline.profile,
        sgpaOnly: baseline.sgpaOnly,
        semMode: baseline.semMode,
        semSgpa: baseline.semSgpa,
        entries: baseline.entries,
      }),
    [baseline],
  )

  const activeSem: AnySemNo = useMemo(() => {
    if (selectedSem !== null) return selectedSem
    if (typeof window !== 'undefined') {
      const rawSem = Number(new URLSearchParams(window.location.search).get('sem'))
      if (Number.isInteger(rawSem) && rawSem >= 1 && rawSem <= 8) {
        return rawSem as AnySemNo
      }
    }
    const firstIncomplete = result.semesters.find((s) => !s.isComplete)
    return firstIncomplete ? firstIncomplete.sem : 5
  }, [selectedSem, result.semesters])

  const handleSelectSem = (sem: AnySemNo) => {
    setSelectedSem(sem)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('sem', String(sem))
      window.history.replaceState(null, '', url.toString())
    }
  }

  const hasChanges = useMemo(
    () => JSON.stringify(state) !== JSON.stringify(baseline),
    [state, baseline],
  )

  if (!hydrated || !isProfileComplete(state.profile)) {
    return <CalculatorSkeleton />
  }

  const profile = state.profile
  const activeSummary = result.semesters.find((s) => s.sem === activeSem) ?? result.semesters[0]

  let editingCourse: Course | null = null
  if (editingCourseId) {
    for (const sem of [5, 6, 7, 8] as const) {
      const match = buildSemester(sem, profile).find((c) => c.id === editingCourseId)
      if (match) {
        editingCourse = match
        break
      }
    }
  }

  const delta =
    result.cgpa !== null && baselineResult.cgpa !== null
      ? result.cgpa - baselineResult.cgpa
      : null
  const deltaInfo = formatDelta(delta)
  const showDesktopDelta =
    hasChanges && delta !== null && deltaInfo.direction !== 'flat'

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      {/* Desktop top bar */}
      <header className="hidden h-14 border-b border-border bg-bg lg:block print:hidden">
        <div className="mx-auto flex h-full max-w-[1040px] items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium tracking-[-0.01em] text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            >
              <BrandMark className="h-5 w-5" />
              <span translate="no">CGPA Calci</span>
            </Link>
            <span className="h-4 w-px bg-border" aria-hidden="true" />
            <span className="text-xs text-text-secondary">
              <span className="font-mono text-text">{TRACKS[profile.track].short}</span>
              {' · '}
              {MDM_COURSE3[profile.mdm].title}
              {' · '}
              <span translate="no" className="font-mono">{VEC_OPTIONS[profile.vec].code}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setHelpOpen(true)}>
              <HelpCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Help</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setSettingsOpen(true)}>
              <Settings className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Settings</span>
            </Button>
            <Button variant="primary" size="sm" onClick={() => setExportOpen(true)}>
              <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Export</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile sticky summary + mobile-only semester tabs */}
      <SummaryBar
        cgpa={result.cgpa}
        countedCount={result.countedCount}
        totalSemesters={result.totalSemesters}
        baselineCgpa={baselineResult.cgpa}
        hasChanges={hasChanges}
        onResetChanges={() => {
          storeActions.resetSessionChanges()
          notify('Restored values from when you opened this page')
        }}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenExport={() => setExportOpen(true)}
      />

      <SemesterTabs
        variant="mobile"
        semesters={result.semesters}
        activeSem={activeSem}
        onSelect={handleSelectSem}
      />

      {/* Main workspace */}
      <main
        id="main-content"
        className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-5 pb-28 sm:px-6 lg:py-8 lg:pb-12 print:hidden"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Desktop Left Rail */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-6 space-y-4">
              <SemesterTabs
                variant="desktop"
                semesters={result.semesters}
                activeSem={activeSem}
                onSelect={handleSelectSem}
              />
              <p className="px-1 text-[11px] leading-relaxed text-text-tertiary">
                Saved locally in your browser. Nothing leaves your device.
              </p>
            </div>
          </aside>

          {/* Center Panel */}
          <section className="min-w-0 lg:col-span-6" aria-label={`Semester ${activeSem} scores`}>
            {activeSem <= 4 ? (
              <SgpaOnlyCard
                sem={activeSem}
                credits={activeSummary.credits}
                value={state.sgpaOnly[activeSem as 1 | 2 | 3 | 4]}
                onChange={(val) =>
                  storeActions.setSgpaOnly(activeSem as 1 | 2 | 3 | 4, val)
                }
              />
            ) : (
              <SemesterCard
                summary={activeSummary}
                semSgpaValue={state.semSgpa[activeSem as SemNo]}
                entries={state.entries}
                onModeChange={(sem, mode) => storeActions.setSemMode(sem, mode)}
                onSemSgpaChange={(sem, val) => storeActions.setSemSgpa(sem, val)}
                onOpenScoreSheet={(courseId) => setEditingCourseId(courseId)}
                onQuickGpChange={(courseId, gp) =>
                  storeActions.setCourseEntry(
                    courseId,
                    gp === null ? null : { mode: 'gp', gp },
                  )
                }
              />
            )}
          </section>

          {/* Desktop Right Column */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-6 space-y-4">
              <Card className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-text-secondary">Overall CGPA</p>
                    <p
                      className="mt-1 text-4xl font-semibold tracking-[-0.03em] text-text"
                      aria-live="polite"
                    >
                      <NumberDisplay value={result.cgpa} decimals={2} />
                    </p>
                  </div>

                  {showDesktopDelta ? (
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

                <p className="mt-1.5 text-xs text-text-secondary tabular-nums">
                  CGPA so far, based on {result.countedCount} of {result.totalSemesters} semesters
                </p>

                {hasChanges ? (
                  <div className="mt-3.5 border-t border-border pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        storeActions.resetSessionChanges()
                        notify('Restored values from when you opened this page')
                      }}
                      className="inline-flex items-center gap-1.5 rounded px-1 py-0.5 text-xs font-medium text-warning transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>Reset session changes</span>
                    </button>
                  </div>
                ) : null}
              </Card>

              <TargetPlanner semesters={result.semesters} />
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden print:hidden">
        <div className="mx-auto grid max-w-[960px] grid-cols-2 gap-2.5">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setTargetOpen(true)}
            className="w-full"
          >
            <Target className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Target</span>
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() => setExportOpen(true)}
            className="w-full"
          >
            <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      {/* Sheets & Modals */}
      <ScoreSheet
        course={editingCourse}
        entry={editingCourse ? state.entries[editingCourse.id] : undefined}
        onClose={() => setEditingCourseId(null)}
        onSave={(courseId, entry) => storeActions.setCourseEntry(courseId, entry)}
      />

      <ExportMenu
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        profile={profile}
        result={result}
        onNotify={notify}
      />

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        profile={profile}
        onNotify={notify}
      />

      <Sheet
        open={targetOpen}
        onClose={() => setTargetOpen(false)}
        title="Target CGPA planner"
      >
        {result.countedCount === result.totalSemesters ? (
          <p className="text-sm text-text-secondary">
            All 8 semesters are already complete. Your final CGPA is{' '}
            <span className="font-mono font-medium text-accent tabular-nums">
              {result.cgpa?.toFixed(2)}
            </span>
            .
          </p>
        ) : (
          <TargetPlanner semesters={result.semesters} embedded />
        )}
      </Sheet>

      <Sheet
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="How scores are calculated"
        maxWidthClass="sm:max-w-2xl"
      >
        <div className="space-y-4">
          <HelpContent />
          <div className="pt-2">
            <Link
              href="/help"
              onClick={() => setHelpOpen(false)}
              className="rounded px-1 py-0.5 text-xs font-medium text-accent hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            >
              Open full Help page
            </Link>
          </div>
        </div>
      </Sheet>

      {/* Print layout (A4 light background, only visible on @media print) */}
      <PrintSheet profile={profile} result={result} />

      <Toast message={toastMsg} />
    </div>
  )
}

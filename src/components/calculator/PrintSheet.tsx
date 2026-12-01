'use client'

import { useState } from 'react'
import { MDM_COURSE3, TRACKS, VEC_OPTIONS } from '@/data/curriculum'
import type { CgpaResult, CompleteProfile } from '@/lib/calc'
import { formatDisplayDate, formatGradePointLabel, formatScore } from '@/lib/format'

export interface PrintSheetProps {
  profile: CompleteProfile
  result: CgpaResult
  previewVisible?: boolean
}

export function PrintSheet({
  profile,
  result,
  previewVisible = false,
}: PrintSheetProps) {
  const [generatedDate] = useState(() => formatDisplayDate())

  const wrapperClass = previewVisible
    ? 'block bg-white text-neutral-900 p-6 sm:p-10 rounded-xl border border-neutral-300'
    : 'hidden print:block bg-white text-neutral-900'

  return (
    <section aria-label="Printable CGPA report" className={wrapperClass}>
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-300 pb-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-950">
            CGPA Calci — Academic Summary
          </h1>
          <p className="mt-0.5 text-xs text-neutral-600">
            Vidyalankar Institute of Technology · B.Tech Information Technology (NEP R-2024)
          </p>
          <p className="mt-1.5 text-xs text-neutral-700">
            {profile.name.trim() ? (
              <>
                <span className="font-medium">Student:</span> {profile.name.trim()} ·{' '}
              </>
            ) : null}
            <span className="font-medium">Track:</span> {TRACKS[profile.track].short} ·{' '}
            <span className="font-medium">MDM:</span> {MDM_COURSE3[profile.mdm].title} ·{' '}
            <span className="font-medium">VEC:</span> {VEC_OPTIONS[profile.vec].code}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-neutral-600">Generated {generatedDate}</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-neutral-950 tabular-nums">
            CGPA {formatScore(result.cgpa)}
          </p>
          <p className="text-xs text-neutral-600 tabular-nums">
            Based on {result.countedCount} of {result.totalSemesters} semesters
          </p>
        </div>
      </header>

      <div className="mt-5">
        <h2 className="text-sm font-semibold text-neutral-900">Semester overview</h2>
        <table className="mt-2 w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-neutral-300 bg-neutral-100 text-neutral-700">
              <th scope="col" className="border border-neutral-300 px-2.5 py-1.5 font-medium">Semester</th>
              <th scope="col" className="border border-neutral-300 px-2.5 py-1.5 text-right font-medium">Credits</th>
              <th scope="col" className="border border-neutral-300 px-2.5 py-1.5 font-medium">Entry mode</th>
              <th scope="col" className="border border-neutral-300 px-2.5 py-1.5 font-medium">Status</th>
              <th scope="col" className="border border-neutral-300 px-2.5 py-1.5 text-right font-medium">SGPA</th>
            </tr>
          </thead>
          <tbody>
            {result.semesters.map((s) => (
              <tr key={s.sem}>
                <td className="border border-neutral-300 px-2.5 py-1.5">Semester {s.sem}</td>
                <td className="border border-neutral-300 px-2.5 py-1.5 text-right font-mono tabular-nums">
                  {s.credits}
                </td>
                <td className="border border-neutral-300 px-2.5 py-1.5">
                  {s.mode === 'sgpa' ? 'Official SGPA' : 'Subject scores'}
                </td>
                <td className="border border-neutral-300 px-2.5 py-1.5">
                  {s.isComplete ? 'Counted' : 'Incomplete (excluded)'}
                </td>
                <td className="border border-neutral-300 px-2.5 py-1.5 text-right font-mono font-medium tabular-nums">
                  {s.isComplete ? formatScore(s.displaySgpa) : '–'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 space-y-5">
        {result.semesters
          .filter((s) => s.sem >= 5 && s.mode === 'subjects')
          .map((s) => (
            <div key={s.sem} className="break-inside-avoid">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-neutral-900">
                  Semester {s.sem} breakdown
                </h3>
                <p className="font-mono text-xs text-neutral-700 tabular-nums">
                  SGPA: {s.isComplete ? formatScore(s.displaySgpa) : 'Incomplete'}
                </p>
              </div>
              <table className="mt-1.5 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-neutral-100 text-neutral-700">
                    <th scope="col" className="border border-neutral-300 px-2 py-1 font-medium">Subject</th>
                    <th scope="col" className="border border-neutral-300 px-2 py-1 font-medium">Code</th>
                    <th scope="col" className="border border-neutral-300 px-2 py-1 text-right font-medium">Cr</th>
                    <th scope="col" className="border border-neutral-300 px-2 py-1 text-right font-medium">Score</th>
                    <th scope="col" className="border border-neutral-300 px-2 py-1 text-right font-medium">Weighted</th>
                  </tr>
                </thead>
                <tbody>
                  {s.rows.map((r) => (
                    <tr key={r.course.id}>
                      <td className="border border-neutral-300 px-2 py-1">{r.course.name}</td>
                      <td className="border border-neutral-300 px-2 py-1 font-mono">{r.course.code}</td>
                      <td className="border border-neutral-300 px-2 py-1 text-right font-mono tabular-nums">
                        {r.course.credits}
                      </td>
                      <td className="border border-neutral-300 px-2 py-1 text-right font-mono tabular-nums">
                        {formatGradePointLabel(r.gp)}
                      </td>
                      <td className="border border-neutral-300 px-2 py-1 text-right font-mono tabular-nums">
                        {r.weighted !== null ? r.weighted : '–'}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-neutral-50 font-medium">
                    <td colSpan={2} className="border border-neutral-300 px-2 py-1">
                      Totals
                    </td>
                    <td className="border border-neutral-300 px-2 py-1 text-right font-mono tabular-nums">
                      {s.credits}
                    </td>
                    <td className="border border-neutral-300 px-2 py-1 text-right font-mono">
                      –
                    </td>
                    <td className="border border-neutral-300 px-2 py-1 text-right font-mono tabular-nums">
                      {s.weightedTotal}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ))}
      </div>

      <footer className="mt-6 border-t border-neutral-300 pt-3 text-[11px] text-neutral-600">
        Unofficial student-made report generated by CGPA Calci. Confirm all grades against your official VIT marksheet.
      </footer>
    </section>
  )
}

import Link from 'next/link'
import { GRADE_BANDS } from '@/config/rules'

export function Formula() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-text sm:text-3xl text-balance">
              The math in plain sight
            </h2>
            <p className="mt-2 max-w-xl text-sm text-text-secondary">
              No hidden rounding or black-box weights. Percentages map straight to grade points before any rounding.
            </p>
          </div>
          <Link
            href="/help"
            className="text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5 self-start sm:self-auto"
          >
            Read full guide &amp; examples
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-x-auto rounded-xl border border-border bg-surface lg:col-span-7">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-text-secondary">
                  <th scope="col" className="px-4 py-3 font-medium">Percentage band</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Grade point</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {GRADE_BANDS.map((band) => (
                  <tr key={band.label}>
                    <td className="px-4 py-2.5 text-text">{band.rangeText}</td>
                    <td
                      className={`px-4 py-2.5 text-right font-mono font-medium tabular-nums ${
                        band.gradePoint === 0 ? 'text-danger' : 'text-accent'
                      }`}
                    >
                      {band.gradePoint === 0 ? '0 (F)' : band.label}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-5 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-medium text-text-secondary">Per-subject weighted score</p>
                <p className="mt-1.5 rounded-lg border border-border bg-bg px-3 py-2.5 font-mono text-xs sm:text-sm text-text tabular-nums">
                  weighted = grade_point × credits
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-secondary">Semester SGPA</p>
                <p className="mt-1.5 rounded-lg border border-border bg-bg px-3 py-2.5 font-mono text-xs sm:text-sm text-text tabular-nums">
                  SGPA = Σ(weighted) ÷ Σ(credits)
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-secondary">Overall CGPA (NEP R-2024 sheet)</p>
                <p className="mt-1.5 rounded-lg border border-border bg-bg px-3 py-2.5 font-mono text-xs sm:text-sm text-text tabular-nums">
                  CGPA = Σ(completed SGPA) ÷ N
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-text-tertiary">
              Each completed semester contributes its 2-decimal SGPA equally. Incomplete semesters stay excluded until every subject has a score.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

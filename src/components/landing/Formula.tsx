import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { GRADE_BANDS } from '@/config/rules'

export function Formula() {
  return (
    <section id="formula" className="scroll-mt-16 border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="display-section text-2xl text-text sm:text-[34px] text-balance">
              The math in plain sight
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
              No hidden rounding or black-box weights. Percentages map straight to grade points before any rounding.
            </p>
          </div>
          <Link
            href="/help"
            className="self-start rounded-md px-1.5 py-1 text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 sm:self-auto"
          >
            Read full guide &amp; examples
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="overflow-x-auto lg:col-span-7">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-text-secondary">
                  <th scope="col" className="px-5 py-3.5 font-medium">Percentage band</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">Grade point</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {GRADE_BANDS.map((band) => (
                  <tr key={band.label} className="transition-colors hover:bg-raised/60">
                    <td className="px-5 py-3 text-text">{band.rangeText}</td>
                    <td
                      className={`px-5 py-3 text-right font-mono font-medium tabular-nums ${
                        band.gradePoint === 0 ? 'text-danger' : 'text-accent'
                      }`}
                    >
                      {band.gradePoint === 0 ? '0 (F)' : band.label}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card className="flex flex-col justify-between gap-5 p-6 lg:col-span-5">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-text-secondary">Per-subject weighted score</p>
                <p className="mt-1.5 rounded-lg border border-border bg-raised px-3.5 py-2.5 font-mono text-xs sm:text-sm text-text tabular-nums">
                  weighted = grade_point × credits
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-secondary">Semester SGPA</p>
                <p className="mt-1.5 rounded-lg border border-border bg-raised px-3.5 py-2.5 font-mono text-xs sm:text-sm text-text tabular-nums">
                  SGPA = Σ(weighted) ÷ Σ(credits)
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-secondary">Overall CGPA (NEP R-2024 sheet)</p>
                <p className="mt-1.5 rounded-lg border border-border bg-raised px-3.5 py-2.5 font-mono text-xs sm:text-sm text-text tabular-nums">
                  CGPA = Σ(completed SGPA) ÷ N
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-text-tertiary">
              Each completed semester contributes its 2-decimal SGPA equally. Incomplete semesters stay excluded until every subject has a score.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}

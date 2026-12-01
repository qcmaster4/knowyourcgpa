import { Card } from '@/components/ui/Card'
import { GradeTable } from './GradeTable'
import { HelpFaq } from './HelpFaq'
import { MarksConverter } from './MarksConverter'
import { WorkedExample } from './WorkedExample'

export function HelpContent() {
  return (
    <div className="space-y-10">
      <section aria-labelledby="help-steps-heading" className="space-y-4">
        <h2 id="help-steps-heading" className="text-lg font-medium tracking-[-0.015em] text-text">
          The 4 steps
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Card className="p-4 sm:p-5">
            <p className="font-mono text-xs text-accent tabular-nums">1. Score out of 10</p>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Each subject’s percentage maps directly to a grade point from 10 down to 5, or 0 (F) below 40%.
            </p>
          </Card>
          <Card className="p-4 sm:p-5">
            <p className="font-mono text-xs text-accent tabular-nums">2. Multiply by credits</p>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Every course carries fixed credits (usually 2 for theory, 1 for lab). Multiply grade point × credits for its weighted score.
            </p>
          </Card>
          <Card className="p-4 sm:p-5">
            <p className="font-mono text-xs text-accent tabular-nums">3. Compute SGPA</p>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Add all weighted scores in a semester and divide by that semester’s total credits. Display rounded to 2 decimals.
            </p>
          </Card>
          <Card className="p-4 sm:p-5">
            <p className="font-mono text-xs text-accent tabular-nums">4. Average for CGPA</p>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Take the simple average of your completed semester SGPAs (each rounded to 2 decimals). Incomplete semesters are left out.
            </p>
          </Card>
        </div>
      </section>

      <section aria-labelledby="help-table-heading" className="space-y-3">
        <h2 id="help-table-heading" className="text-lg font-medium tracking-[-0.015em] text-text">
          Grade-point table
        </h2>
        <GradeTable />
      </section>

      <section aria-labelledby="help-example-heading" className="space-y-3">
        <h2 id="help-example-heading" className="text-lg font-medium tracking-[-0.015em] text-text">
          Worked example
        </h2>
        <WorkedExample />
      </section>

      <section aria-labelledby="help-converter-heading" className="space-y-3">
        <h2 id="help-converter-heading" className="text-lg font-medium tracking-[-0.015em] text-text">
          Marks converter
        </h2>
        <MarksConverter />
      </section>

      <section aria-labelledby="help-marks-heading" className="space-y-3">
        <h2 id="help-marks-heading" className="text-lg font-medium tracking-[-0.015em] text-text">
          Where marks come from (ISA / MSE / ESE)
        </h2>
        <Card className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th scope="col" className="px-4 py-3 font-medium">Course type</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">ISA</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">MSE</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">ESE</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-mono tabular-nums">
              <tr className="transition-colors hover:bg-raised/60">
                <td className="px-4 py-2.5 font-sans text-text">2-credit Theory</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">15</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">20</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">40</td>
                <td className="px-4 py-2.5 text-right text-text">75</td>
              </tr>
              <tr className="transition-colors hover:bg-raised/60">
                <td className="px-4 py-2.5 font-sans text-text">1-credit Lab</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">25</td>
                <td className="px-4 py-2.5 text-right text-text-tertiary">–</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">25</td>
                <td className="px-4 py-2.5 text-right text-text">50</td>
              </tr>
              <tr className="transition-colors hover:bg-raised/60">
                <td className="px-4 py-2.5 font-sans text-text">4-credit MDM Course 3</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">45</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">30</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">50</td>
                <td className="px-4 py-2.5 text-right text-text">125</td>
              </tr>
              <tr className="transition-colors hover:bg-raised/60">
                <td className="px-4 py-2.5 font-sans text-text">1-credit PCD</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">50</td>
                <td className="px-4 py-2.5 text-right text-text-tertiary">–</td>
                <td className="px-4 py-2.5 text-right text-text-tertiary">–</td>
                <td className="px-4 py-2.5 text-right text-text">50</td>
              </tr>
              <tr className="transition-colors hover:bg-raised/60">
                <td className="px-4 py-2.5 font-sans text-text">Research Methodology (3 cr)</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">20</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">30</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">50</td>
                <td className="px-4 py-2.5 text-right text-text">100</td>
              </tr>
            </tbody>
          </table>
        </Card>
        <p className="text-xs text-text-secondary">
          ISA = In-Semester Assessment, MSE = Mid-Semester Exam, ESE = End-Semester Exam (practical/oral for labs).
        </p>
      </section>

      <section aria-labelledby="help-faq-heading" className="space-y-3">
        <h2 id="help-faq-heading" className="text-lg font-medium tracking-[-0.015em] text-text">
          Common questions
        </h2>
        <HelpFaq />
      </section>

      <Card className="px-4 py-3 text-xs text-text-secondary">
        Unofficial student-made tool for VIT B.Tech IT (NEP R-2024). Always confirm final grades and degree eligibility against your official marksheets.
      </Card>
    </div>
  )
}

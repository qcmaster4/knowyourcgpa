import { Card } from '@/components/ui/Card'

export function WorkedExample() {
  return (
    <Card className="space-y-4 p-4 sm:p-6">
      <div>
        <h3 className="text-sm font-medium text-text">Semester 8 SGPA example</h3>
        <p className="mt-1 text-xs text-text-secondary">
          Two courses in Sem 8: Industry Internship 2 (7 credits) and Research Methodology (3 credits).
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-raised">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-border text-text-secondary">
              <th scope="col" className="px-3.5 py-2.5 font-medium">Subject</th>
              <th scope="col" className="px-3.5 py-2.5 text-right font-medium">Credits</th>
              <th scope="col" className="px-3.5 py-2.5 text-right font-medium">Score</th>
              <th scope="col" className="px-3.5 py-2.5 text-right font-medium">Weighted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border font-mono tabular-nums">
            <tr>
              <td className="px-3.5 py-2.5 font-sans text-text">Industry Internship 2 (OJT02)</td>
              <td className="px-3.5 py-2.5 text-right text-text-secondary">7</td>
              <td className="px-3.5 py-2.5 text-right text-text">9</td>
              <td className="px-3.5 py-2.5 text-right text-accent">63</td>
            </tr>
            <tr>
              <td className="px-3.5 py-2.5 font-sans text-text">Research Methodology (RM01)</td>
              <td className="px-3.5 py-2.5 text-right text-text-secondary">3</td>
              <td className="px-3.5 py-2.5 text-right text-text">8</td>
              <td className="px-3.5 py-2.5 text-right text-accent">24</td>
            </tr>
          </tbody>
          <tfoot>
            <tr className="border-t border-border-strong bg-surface font-mono tabular-nums">
              <td className="px-3.5 py-2.5 font-sans font-medium text-text">Total</td>
              <td className="px-3.5 py-2.5 text-right font-medium text-text">10</td>
              <td className="px-3.5 py-2.5 text-right text-text-tertiary">–</td>
              <td className="px-3.5 py-2.5 text-right font-medium text-text">87</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="rounded-lg border border-border bg-raised px-3.5 py-2.5 font-mono text-xs sm:text-sm text-text-secondary tabular-nums">
        <div>
          SGPA = 87 ÷ 10 = <span className="font-medium text-accent">8.70</span>
        </div>
        <div className="mt-1.5 text-text-tertiary">
          CGPA = (9.50 + 9.79 + 9.41 + 9.42 + 9.40 + 8.16 + 8.20 + 8.70) ÷ 8 ={' '}
          <span className="font-medium text-text">9.07</span> (9.0725)
        </div>
      </div>
    </Card>
  )
}

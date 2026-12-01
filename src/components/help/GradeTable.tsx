import { Card } from '@/components/ui/Card'
import { GRADE_BANDS } from '@/config/rules'

export function GradeTable() {
  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border text-text-secondary">
            <th scope="col" className="px-4 py-3 font-medium">
              Percentage
            </th>
            <th scope="col" className="px-4 py-3 text-right font-medium">
              Grade point
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {GRADE_BANDS.map((band) => (
            <tr key={band.label} className="transition-colors hover:bg-raised/60">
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
    </Card>
  )
}

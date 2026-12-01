import { ChevronDown } from 'lucide-react'
import { Card } from '@/components/ui/Card'

const HELP_FAQ_ITEMS = [
  {
    q: 'Why might my calculated SGPA differ by 0.01 from my marksheet?',
    a: 'If you enter raw marks, small differences can occur when a component is rounded on the printed sheet, or if your batch had a minor credit variation. Switch any semester to "Official SGPA" once your marksheet is published to lock in the exact official number.',
  },
  {
    q: 'What does an F grade (0 grade points) do?',
    a: 'Scoring below 40% in a subject yields grade point 0 ("F"). Its weighted score is 0, while its credits still remain in the semester credit denominator, pulling the semester SGPA down until cleared.',
  },
  {
    q: 'How are summer-break credits counted?',
    a: 'Courses like Collaborative Inter-Institute Studies (OEC01, 4 credits) in Sem 5 and Industry Internship 1 (OJT01, 5 credits) in Sem 7 are completed during breaks but appear on those semester marksheets, so they count in Sem 5 (28 cr) and Sem 7 (22 cr).',
  },
  {
    q: 'How is overall CGPA averaged?',
    a: 'Following the VIT R-2024 spreadsheet, CGPA is the simple mean of completed semester SGPAs (using each semester’s SGPA rounded to 2 decimal places). Incomplete semesters are excluded until all subjects are entered.',
  },
  {
    q: 'Where do I find my official SGPA for Semesters 1–4?',
    a: 'Check your V-ERP portal grade cards or printed semester marksheets for Semesters 1 through 4. Enter the final 2-decimal SGPA shown at the bottom of each semester card.',
  },
] as const

export function HelpFaq() {
  return (
    <Card className="divide-y divide-border overflow-hidden">
      {HELP_FAQ_ITEMS.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-sm font-medium text-text transition-colors duration-150 hover:bg-raised/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/70">
            <span>{item.q}</span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-150 ease-[var(--ease-ui)] group-open:rotate-180"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </summary>
          <p className="px-4 pb-4 text-sm leading-relaxed text-text-secondary">
            {item.a}
          </p>
        </details>
      ))}
    </Card>
  )
}

import { ChevronDown } from 'lucide-react'
import { Card } from '@/components/ui/Card'

const LANDING_FAQ = [
  {
    q: 'Is my data saved anywhere?',
    a: 'Only inside your own browser’s localStorage on this device. Nothing is ever uploaded to a server, and clearing your browser data or clicking "Clear all my data" in Settings erases it completely.',
  },
  {
    q: 'Is this official?',
    a: 'No. CGPA Calci is an unofficial student-made calculator built from the VIT B.Tech IT NEP R-2024 programme structure. Always verify final results against your official college marksheets.',
  },
  {
    q: 'Why is my SGPA slightly different from the marksheet?',
    a: 'When entering raw ISA/MSE/ESE marks, minor differences can happen if an individual mark was rounded differently on the official result sheet. Once your official SGPA is out, you can switch that semester to "Official SGPA" mode.',
  },
  {
    q: 'What if I failed a subject?',
    a: 'A score below 40% maps to grade point 0 ("F"). Its weighted score is 0 while its credits still count in the semester denominator, accurately reflecting the impact on your SGPA until cleared.',
  },
  {
    q: 'Can I use it on my phone?',
    a: 'Yes. The layout is designed mobile-first for Chrome and Safari on phones, with 44 px touch targets, numeric keyboards, and an option to add it to your home screen.',
  },
] as const

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-xl">
          <h2 className="display-section text-2xl text-text sm:text-[34px] text-balance">
            Questions &amp; answers
          </h2>
        </div>

        <Card className="mt-8 divide-y divide-border overflow-hidden">
          {LANDING_FAQ.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-text transition-colors duration-150 hover:bg-raised/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/70">
                <span>{item.q}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-150 ease-[var(--ease-ui)] group-open:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-4 text-sm leading-relaxed text-text-secondary">
                {item.a}
              </p>
            </details>
          ))}
        </Card>
      </div>
    </section>
  )
}

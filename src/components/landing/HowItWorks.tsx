import { Card } from '@/components/ui/Card'

const STEPS = [
  {
    num: '1',
    title: 'Pick your track and minor',
    body: 'Choose AIML or CSec, your Multidisciplinary Minor, and your Sem 5 Value Education course once. Every semester updates automatically.',
  },
  {
    num: '2',
    title: 'Enter SGPAs and scores',
    body: 'Type your final SGPA for Semesters 1–4. For Semesters 5–8, tap grade points or enter ISA, MSE, and ESE marks.',
  },
  {
    num: '3',
    title: 'Export your sheet',
    body: 'Download a live-formula Excel workbook matching the college format, or print a clean A4 PDF directly from your browser.',
  },
] as const

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-xl">
          <h2 className="display-section text-2xl text-text sm:text-[34px] text-balance">
            Three steps from setup to marksheet
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
            Built for one curriculum so you never hunt through dropdowns inside the calculator.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.num} className="flex">
              <Card className="flex-1 p-6">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-strong bg-raised font-mono text-xs font-medium text-accent tabular-nums">
                  {step.num}
                </span>
                <h3 className="mt-4 text-base font-medium tracking-[-0.01em] text-text">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {step.body}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

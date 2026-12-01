import {
  ArrowUpDown,
  FileSpreadsheet,
  Lock,
  SlidersHorizontal,
  Smartphone,
  Target,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-xl">
          <h2 className="display-section text-2xl text-text sm:text-[34px] text-balance">
            Everything needed for R-2024 tracking
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
            Focused tools for checking current standing and testing what-if scenarios.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <Card className="p-6 lg:col-span-3">
            <SlidersHorizontal className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-4 text-base font-medium tracking-[-0.01em] text-text">
              Pre-filled AIML &amp; CSec subjects
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Every core course, programme elective (PE1–PE6), MDM Course 3, VEC, PCD, project, and internship is mapped with exact credits and ISA/MSE/ESE maxima.
            </p>
          </Card>

          <Card className="p-6 lg:col-span-3">
            <ArrowUpDown className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-4 text-base font-medium tracking-[-0.01em] text-text">
              Live what-if &amp; session delta
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Every tap updates SGPA and CGPA immediately. A change indicator tracks how far your score moved from when you opened the page, with one-click reset.
            </p>
          </Card>

          <Card className="p-6 lg:col-span-2">
            <Target className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-4 text-base font-medium tracking-[-0.01em] text-text">
              Target planner
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Enter your goal CGPA to see the exact average SGPA needed across your remaining semesters.
            </p>
          </Card>

          <Card className="p-6 lg:col-span-2">
            <FileSpreadsheet className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-4 text-base font-medium tracking-[-0.01em] text-text">
              Excel &amp; PDF export
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Download an <code className="font-mono text-text">.xlsx</code> sheet with live{' '}
              <code className="font-mono text-text">SUM</code> and{' '}
              <code className="font-mono text-text">AVERAGE</code> formulas, or print a clean A4 PDF report.
            </p>
          </Card>

          <Card className="p-6 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <Lock className="h-5 w-5 text-text-secondary" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-medium tracking-[-0.01em] text-text">
              Built for phones, private by design
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Thumb-friendly grade chips, numeric keypads, and offline browser storage with zero network requests.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}

import {
  ArrowUpDown,
  FileSpreadsheet,
  Lock,
  SlidersHorizontal,
  Smartphone,
  Target,
} from 'lucide-react'

export function Features() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 sm:py-16">
        <div className="max-w-xl">
          <h2 className="text-2xl font-medium tracking-tight text-text sm:text-3xl text-balance">
            Everything needed for R-2024 tracking
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Focused tools for checking current standing and testing what-if scenarios.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-3">
            <SlidersHorizontal className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-3.5 text-base font-medium text-text">
              Pre-filled AIML &amp; CSec subjects
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Every core course, programme elective (PE1–PE6), MDM Course 3, VEC, PCD, project, and internship is mapped with exact credits and ISA/MSE/ESE maxima.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-3">
            <ArrowUpDown className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-3.5 text-base font-medium text-text">
              Live what-if &amp; session delta
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Every tap updates SGPA and CGPA immediately. A change indicator tracks how far your score moved from when you opened the page, with one-click reset.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-2">
            <Target className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-3.5 text-base font-medium text-text">
              Target planner
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Enter your goal CGPA to see the exact average SGPA needed across your remaining semesters.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 lg:col-span-2">
            <FileSpreadsheet className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-3.5 text-base font-medium text-text">
              Excel &amp; PDF export
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Download an <code className="font-mono text-text">.xlsx</code> sheet with live{' '}
              <code className="font-mono text-text">SUM</code> and{' '}
              <code className="font-mono text-text">AVERAGE</code> formulas, or print a clean A4 PDF report.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
              <Lock className="h-5 w-5 text-text-secondary" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h3 className="mt-3.5 text-base font-medium text-text">
              Built for phones, private by design
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              Thumb-friendly grade chips, numeric keypads, and offline browser storage with zero network requests.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

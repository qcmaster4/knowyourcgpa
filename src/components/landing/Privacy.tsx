import { HardDrive, ShieldCheck, Trash2 } from 'lucide-react'

export function Privacy() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 sm:py-16">
        <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-medium tracking-tight text-text text-balance">
                Private by default
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                Your marks and SGPAs stay strictly on your own device in browser local storage. There are no accounts, no backend database, no analytics scripts, and no cookies.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-6">
              <div className="rounded-lg border border-border bg-bg p-3.5">
                <HardDrive className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-text">Local storage only</p>
                <p className="mt-1 text-xs text-text-secondary">
                  Saved under <code className="font-mono text-text">cgpa-calci:v1</code> so refreshes keep your numbers.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-bg p-3.5">
                <ShieldCheck className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-text">Zero server calls</p>
                <p className="mt-1 text-xs text-text-secondary">Calculations and Excel/PDF exports run offline in your browser.</p>
              </div>
              <div className="rounded-lg border border-border bg-bg p-3.5">
                <Trash2 className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-text">Clear anytime</p>
                <p className="mt-1 text-xs text-text-secondary">One click in Settings wipes every stored score from your device.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

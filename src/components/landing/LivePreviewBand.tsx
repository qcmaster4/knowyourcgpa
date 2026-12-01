import { HeroCalc } from './HeroCalc'

export function LivePreviewBand() {
  return (
    <section id="live-preview" className="scroll-mt-16 border-b border-white/[0.08]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.04em] text-[#9ff0ec]">
            Interactive sample
          </p>
          <h2
            className="mt-2.5 text-2xl font-normal tracking-[-0.025em] text-white sm:text-3xl text-balance"
            style={{ fontFamily: 'var(--font-strata-display)' }}
          >
            Tap a grade point and watch SGPA recompute live
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d3d3d7]">
            Every edit runs immediately in your browser using the exact VIT B.Tech IT NEP R-2024 credit weights. Switch to ISA/MSE/ESE marks inside the full calculator whenever you don&apos;t know your grade point yet.
          </p>
        </div>

        <div className="lg:col-span-7">
          <HeroCalc />
        </div>
      </div>
    </section>
  )
}

'use client'

import { ArrowLeft, Check } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { BrandMark } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'
import {
  MDM_COURSE3,
  PROGRAMME_ELECTIVES,
  TRACKS,
  VEC_OPTIONS,
  type MdmId,
  type TrackId,
  type VecId,
} from '@/data/curriculum'
import { isProfileComplete } from '@/lib/calc'
import { storeActions, useAppStore } from '@/lib/store'

type Step = 1 | 2 | 3

export default function OnboardingPage() {
  const router = useRouter()
  const { hydrated, state } = useAppStore()

  const [step, setStep] = useState<Step>(1)
  const [track, setTrack] = useState<TrackId | null>(null)
  const [mdm, setMdm] = useState<MdmId | null>(null)
  const [vec, setVec] = useState<VecId | null>(null)

  const canContinue =
    (step === 1 && track !== null) ||
    (step === 2 && mdm !== null) ||
    (step === 3 && vec !== null)

  const handleNext = () => {
    if (step === 1 && track !== null) {
      setStep(2)
      return
    }
    if (step === 2 && mdm !== null) {
      setStep(3)
      return
    }
    if (step === 3 && track !== null && mdm !== null && vec !== null) {
      storeActions.completeOnboarding({ track, mdm, vec })
      router.push('/calculator')
    }
  }

  const handleBack = () => {
    if (step === 2) setStep(1)
    else if (step === 3) setStep(2)
  }

  const hasSavedProfile = hydrated && isProfileComplete(state.profile)

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <header className="h-14 border-b border-border bg-bg">
        <div className="mx-auto flex h-full max-w-[680px] items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium tracking-[-0.01em] text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          >
            <BrandMark className="h-5 w-5" />
            <span translate="no">CGPA Calci</span>
          </Link>

          {hasSavedProfile ? (
            <Link
              href="/calculator"
              className="rounded-md px-2 py-1 text-xs font-medium text-text-secondary transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            >
              Return to calculator
            </Link>
          ) : (
            <span className="font-mono text-xs text-text-tertiary tabular-nums">
              Step {step} of 3
            </span>
          )}
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <div className="mx-auto max-w-[680px] px-4 py-8 sm:px-6 sm:py-12">
          <div
            className="grid grid-cols-3 gap-2"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={3}
            aria-valuenow={step}
            aria-label={`Setup progress: step ${step} of 3`}
          >
            {([1, 2, 3] as const).map((s) => (
              <div
                key={s}
                className={`h-1 rounded-full transition-colors duration-150 ${
                  s <= step ? 'bg-accent' : 'bg-border-strong'
                }`}
              />
            ))}
          </div>

          {step === 1 ? (
            <section className="mt-8" aria-labelledby="step-1-heading">
              <p className="font-mono text-xs text-text-tertiary tabular-nums">1 / 3</p>
              <h1
                id="step-1-heading"
                className="display-section mt-1.5 text-2xl text-text sm:text-3xl text-balance"
              >
                Your specialization track
              </h1>
              <p className="mt-2 text-sm text-text-secondary">
                Select your B.Tech IT track so Programme Electives 1–6 fill in automatically.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3" role="radiogroup" aria-labelledby="step-1-heading">
                {(['aiml', 'csec'] as const).map((id) => {
                  const t = TRACKS[id]
                  const electives = Object.values(PROGRAMME_ELECTIVES[id])
                  const selected = track === id
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setTrack(id)}
                      className={`group w-full rounded-xl border panel-edge p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer sm:p-5 ${
                        selected
                          ? 'border-accent/70 bg-accent-tint/60'
                          : 'border-border bg-surface hover:border-border-strong hover:bg-raised'
                      }`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="block min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-medium text-accent">
                              {t.short}
                            </span>
                            <span className="text-base font-medium text-text">
                              {t.name}
                            </span>
                          </span>
                          <span className="mt-3 grid grid-cols-1 gap-1 text-xs text-text-secondary sm:grid-cols-2">
                            {electives.map((el, idx) => (
                              <span key={el.code} className="block truncate">
                                <span className="font-mono text-text-tertiary tabular-nums">
                                  PE{idx + 1}:
                                </span>{' '}
                                {el.name}
                              </span>
                            ))}
                          </span>
                        </span>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-accent bg-accent text-on-accent'
                              : 'border-border-strong bg-bg'
                          }`}
                          aria-hidden="true"
                        >
                          {selected ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : null}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          ) : null}

          {step === 2 ? (
            <section className="mt-8" aria-labelledby="step-2-heading">
              <p className="font-mono text-xs text-text-tertiary tabular-nums">2 / 3</p>
              <h1
                id="step-2-heading"
                className="display-section mt-1.5 text-2xl text-text sm:text-3xl text-balance"
              >
                Your Multidisciplinary Minor
              </h1>
              <p className="mt-2 text-sm text-text-secondary">
                Select your MDM track. This sets your 4-credit MDM Course 3 in Semester 5.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3" role="radiogroup" aria-labelledby="step-2-heading">
                {(['bi', 'ie', 'bd', 'rb'] as const).map((id) => {
                  const item = MDM_COURSE3[id]
                  const selected = mdm === id
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setMdm(id)}
                      className={`w-full rounded-xl border panel-edge p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer ${
                        selected
                          ? 'border-accent/70 bg-accent-tint/60'
                          : 'border-border bg-surface hover:border-border-strong hover:bg-raised'
                      }`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="block min-w-0">
                          <span className="block text-base font-medium text-text">{item.title}</span>
                          <span className="mt-1 block text-xs text-text-secondary">
                            <span translate="no" className="font-mono text-text-tertiary">
                              {item.code}
                            </span>{' '}
                            · {item.name}
                          </span>
                        </span>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-accent bg-accent text-on-accent'
                              : 'border-border-strong bg-bg'
                          }`}
                          aria-hidden="true"
                        >
                          {selected ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : null}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          ) : null}

          {step === 3 ? (
            <section className="mt-8" aria-labelledby="step-3-heading">
              <p className="font-mono text-xs text-text-tertiary tabular-nums">3 / 3</p>
              <h1
                id="step-3-heading"
                className="display-section mt-1.5 text-2xl text-text sm:text-3xl text-balance"
              >
                Your Value Education course
              </h1>
              <p className="mt-2 text-sm text-text-secondary">
                Choose the 2-credit VEC option you took or plan to take in Semester 5.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3" role="radiogroup" aria-labelledby="step-3-heading">
                {(['vec02', 'vec03', 'vec04', 'vec05'] as const).map((id) => {
                  const item = VEC_OPTIONS[id]
                  const selected = vec === id
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setVec(id)}
                      className={`w-full rounded-xl border panel-edge p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer ${
                        selected
                          ? 'border-accent/70 bg-accent-tint/60'
                          : 'border-border bg-surface hover:border-border-strong hover:bg-raised'
                      }`}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="block min-w-0">
                          <span translate="no" className="block font-mono text-xs text-accent">
                            {item.code}
                          </span>
                          <span className="mt-0.5 block text-base font-medium text-text">{item.name}</span>
                        </span>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-accent bg-accent text-on-accent'
                              : 'border-border-strong bg-bg'
                          }`}
                          aria-hidden="true"
                        >
                          {selected ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : null}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          ) : null}

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-6">
            {step > 1 ? (
              <Button variant="secondary" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Back</span>
              </Button>
            ) : (
              <Link
                href="/"
                className="inline-flex h-11 items-center rounded-lg px-2 text-sm text-text-secondary transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
              >
                Cancel
              </Link>
            )}

            <Button
              variant="primary"
              disabled={!canContinue}
              onClick={handleNext}
            >
              {step === 3 ? 'Open calculator' : 'Continue'}
            </Button>
          </div>

          <p className="mt-4 text-xs text-text-tertiary">
            You can change any of these later in Settings without losing entered scores.
          </p>
        </div>
      </main>
    </div>
  )
}

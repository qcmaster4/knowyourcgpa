'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { isProfileComplete } from '@/lib/calc'
import { useAppStore } from '@/lib/store'

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getReducedMotionServerSnapshot() {
  return false
}

const ARTWORK_VIDEO_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/435a4fe7-43b4-4e7c-af78-0be083e73569.mp4'
const ARTWORK_STILL_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/782a4a52-4c1e-4471-bb0c-aa232927f4a6.webp'

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Live preview', href: '#live-preview' },
  { label: 'Features', href: '#features' },
  { label: 'Formula', href: '#formula' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'FAQ', href: '#faq' },
] as const

function NetworkGraphIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="6" cy="7" r="2.2" stroke="#9ff0ec" strokeWidth="1.6" />
      <circle cx="18" cy="6" r="2.2" stroke="#9ff0ec" strokeWidth="1.6" />
      <circle cx="12" cy="17.5" r="2.2" stroke="#9ff0ec" strokeWidth="1.6" />
      <path d="M8 7.5L15.8 6.3M7.4 8.8L10.7 15.6M16.7 7.9L13.2 15.6" stroke="#bdf7ee" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function FortressLockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 10V6.5L8 8V6L12 4.5L16 6V8L19 6.5V10L17.5 11.5V19.5H6.5V11.5L5 10Z"
        stroke="#9ff0ec"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="9.75" y="12.5" width="4.5" height="3.8" rx="1" stroke="#bdf7ee" strokeWidth="1.4" />
      <path d="M10.7 12.5V11.3C10.7 10.6 11.3 10 12 10C12.7 10 13.3 10.6 13.3 11.3V12.5" stroke="#bdf7ee" strokeWidth="1.4" />
    </svg>
  )
}

export function StrataHero() {
  const { hydrated, state } = useAppStore()
  const hasProfile = hydrated && isProfileComplete(state.profile)
  const primaryHref = hasProfile ? '/calculator' : '/start'
  const primaryLabel = hasProfile ? 'Continue' : 'Start calculating'

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  )
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion) return

    const root = rootRef.current
    if (!root) return

    const anims: Animation[] = []
    const animateSelector = (
      selector: string,
      keyframes: Keyframe[],
      duration: number,
      baseDelay: number,
      stagger = 0,
    ) => {
      const nodes = root.querySelectorAll<HTMLElement>(selector)
      nodes.forEach((el, idx) => {
        if (typeof el.animate !== 'function') return
        const anim = el.animate(keyframes, {
          duration,
          delay: baseDelay + idx * stagger,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'backwards',
        })
        anims.push(anim)
      })
    }

    animateSelector(
      '[data-strata="header-item"]',
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      480,
      40,
      55,
    )

    animateSelector(
      '[data-strata="headline-line"]',
      [
        { opacity: 0, transform: 'translateY(105%)' },
        { opacity: 1, transform: 'translateY(0%)' },
      ],
      620,
      160,
      120,
    )

    animateSelector(
      '[data-strata="subline"]',
      [
        { opacity: 0, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      520,
      500,
    )

    animateSelector(
      '[data-strata="cta-primary"]',
      [
        { opacity: 0, transform: 'scale(1.015) translateY(10px)' },
        { opacity: 1, transform: 'scale(1) translateY(0)' },
      ],
      520,
      610,
    )

    animateSelector(
      '[data-strata="cta-secondary"]',
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      520,
      670,
    )

    animateSelector(
      '[data-strata="stat-item"]',
      [
        { opacity: 0, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      480,
      740,
      80,
    )

    animateSelector(
      '[data-strata="glass-card"]',
      [
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      580,
      820,
      130,
    )

    animateSelector(
      '[data-strata="bottom-logo"]',
      [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      480,
      940,
      70,
    )

    return () => {
      anims.forEach((a) => a.cancel())
    }
  }, [reducedMotion])

  return (
    <section
      ref={rootRef}
      className="strata-shell strata-grid-bg relative overflow-x-clip border-b border-white/[0.08]"
    >
      {/* Desktop scaled 2048x1455 design canvas */}
      <div
        className="hidden lg:flex lg:min-h-[100dvh] lg:w-full lg:items-center lg:justify-center"
        style={{
          '--u': 'clamp(0.468px, min(calc(100dvh / 1455), calc(100vw / 2048)), 1px)',
        } as CSSProperties}
      >
        <div
          className="relative shrink-0"
          style={{
            width: 'calc(2048 * var(--u))',
            height: 'calc(1455 * var(--u))',
          }}
        >
          {/* Header (148u tall) */}
          <header
            className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between"
            style={{
              height: 'calc(148 * var(--u))',
              paddingLeft: 'calc(150 * var(--u))',
              paddingRight: 'calc(150 * var(--u))',
            }}
          >
            <Link
              href="/"
              data-strata="header-item"
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec] rounded-lg"
              style={{ gap: 'calc(18 * var(--u))' }}
            >
              <span
                className="strata-btn-violet inline-flex items-center justify-center font-bold text-white"
                style={{
                  width: 'calc(70 * var(--u))',
                  height: 'calc(69 * var(--u))',
                  borderRadius: 'calc(16 * var(--u))',
                  fontSize: 'calc(34 * var(--u))',
                  fontFamily: 'var(--font-strata-display)',
                }}
                aria-hidden="true"
              >
                C
              </span>
              <span
                translate="no"
                className="relative font-medium tracking-[-0.02em]"
                style={{
                  color: 'var(--strata-wordmark)',
                  fontSize: 'calc(34 * var(--u))',
                }}
              >
                CGPA Calci
                <sup
                  className="font-mono font-semibold"
                  style={{
                    color: 'var(--strata-sup)',
                    fontSize: 'calc(15 * var(--u))',
                    marginLeft: 'calc(4 * var(--u))',
                    verticalAlign: 'super',
                  }}
                >
                  R24
                </sup>
              </span>
            </Link>

            <nav
              aria-label="Primary"
              className="flex items-center"
              style={{ gap: 'calc(48 * var(--u))' }}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-strata="header-item"
                  className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec] rounded px-1"
                  style={{
                    color: 'var(--strata-nav)',
                    fontSize: 'calc(23 * var(--u))',
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div
              className="flex items-center"
              style={{ gap: 'calc(28 * var(--u))' }}
            >
              <Link
                href="/help"
                data-strata="header-item"
                className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec] rounded px-1"
                style={{
                  color: 'var(--strata-nav)',
                  fontSize: 'calc(23 * var(--u))',
                }}
              >
                Help
              </Link>
              <Link
                href={primaryHref}
                data-strata="header-item"
                className="strata-glass inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 font-medium text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
                style={{
                  width: 'calc(210 * var(--u))',
                  height: 'calc(63 * var(--u))',
                  fontSize: 'calc(23 * var(--u))',
                }}
              >
                {hasProfile ? 'Open Calci' : 'Open App'}
              </Link>
            </div>
          </header>

          {/* Left column (x = 150u) */}
          <div
            className="absolute z-20"
            style={{
              left: 'calc(150 * var(--u))',
              top: 'calc(270 * var(--u))',
              width: 'calc(880 * var(--u))',
            }}
          >
            <h1
              className="m-0"
              style={{
                fontFamily: 'var(--font-strata-display)',
                fontWeight: 380,
                fontSize: 'calc(104 * var(--u))',
                lineHeight: 'calc(122 * var(--u))',
                letterSpacing: '-0.03em',
              }}
            >
              <span className="block overflow-hidden">
                <span data-strata="headline-line" className="strata-headline-line block whitespace-nowrap">
                  Know your CGPA
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-strata="headline-line" className="strata-headline-line block whitespace-nowrap">
                  before the
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-strata="headline-line" className="strata-headline-line block whitespace-nowrap">
                  results drop.
                </span>
              </span>
            </h1>

            <p
              data-strata="subline"
              style={{
                marginTop: 'calc(38 * var(--u))',
                maxWidth: 'calc(760 * var(--u))',
                color: 'var(--strata-muted)',
                fontSize: 'calc(29.5 * var(--u))',
                lineHeight: 1.48,
                fontWeight: 360,
              }}
            >
              CGPA Calci layers your exact R-2024 subjects, credits, marks conversion, and what-if projections in one private browser tool.
            </p>

            <div
              className="flex items-center"
              style={{
                marginTop: 'calc(52 * var(--u))',
                gap: 'calc(24 * var(--u))',
              }}
            >
              <Link
                href={primaryHref}
                data-strata="cta-primary"
                className="strata-btn-violet inline-flex items-center justify-center rounded-full border border-[#c4b5fd]/50 bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] font-semibold text-white shadow-[0_8px_28px_rgba(109,40,217,0.45)] transition-colors duration-150 hover:from-[#6d28d9] hover:to-[#8b5cf6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
                style={{
                  height: 'calc(85 * var(--u))',
                  paddingLeft: 'calc(44 * var(--u))',
                  paddingRight: 'calc(44 * var(--u))',
                  fontSize: 'calc(26 * var(--u))',
                }}
              >
                {primaryLabel}
              </Link>
              <Link
                href="/help"
                data-strata="cta-secondary"
                className="strata-glass inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 font-medium text-white transition-colors duration-150 hover:border-white/55 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
                style={{
                  height: 'calc(85 * var(--u))',
                  paddingLeft: 'calc(42 * var(--u))',
                  paddingRight: 'calc(42 * var(--u))',
                  fontSize: 'calc(26 * var(--u))',
                }}
              >
                How it&apos;s calculated
              </Link>
            </div>

            <div
              className="flex items-center"
              style={{
                marginTop: 'calc(74 * var(--u))',
                gap: 'calc(44 * var(--u))',
              }}
            >
              <div data-strata="stat-item">
                <p
                  className="tabular-nums text-white"
                  style={{
                    fontFamily: 'var(--font-strata-display)',
                    fontWeight: 400,
                    fontSize: 'calc(50 * var(--u))',
                    lineHeight: 1.1,
                  }}
                >
                  8
                </p>
                <p style={{ fontSize: 'calc(25 * var(--u))', color: 'var(--strata-nav)', marginTop: 'calc(6 * var(--u))' }}>
                  semesters
                </p>
              </div>

              <span className="h-[calc(64*var(--u))] w-px bg-white/[0.16]" aria-hidden="true" />

              <div data-strata="stat-item">
                <p
                  className="tabular-nums text-white"
                  style={{
                    fontFamily: 'var(--font-strata-display)',
                    fontWeight: 400,
                    fontSize: 'calc(50 * var(--u))',
                    lineHeight: 1.1,
                  }}
                >
                  163
                </p>
                <p style={{ fontSize: 'calc(25 * var(--u))', color: 'var(--strata-nav)', marginTop: 'calc(6 * var(--u))' }}>
                  total credits
                </p>
              </div>

              <span className="h-[calc(64*var(--u))] w-px bg-white/[0.16]" aria-hidden="true" />

              <div data-strata="stat-item">
                <p
                  className="tabular-nums text-white"
                  style={{
                    fontFamily: 'var(--font-strata-display)',
                    fontWeight: 400,
                    fontSize: 'calc(50 * var(--u))',
                    lineHeight: 1.1,
                  }}
                >
                  100%
                </p>
                <p style={{ fontSize: 'calc(25 * var(--u))', color: 'var(--strata-nav)', marginTop: 'calc(6 * var(--u))' }}>
                  browser local
                </p>
              </div>
            </div>
          </div>

          {/* Right half: 1120u masked artwork + 2 overlapping glass cards */}
          <div
            className="strata-artwork-mask strata-bob pointer-events-none absolute z-10 overflow-hidden"
            style={{
              left: 'calc(980 * var(--u))',
              top: 'calc(145 * var(--u))',
              width: 'calc(1120 * var(--u))',
              height: 'calc(1120 * var(--u))',
            }}
          >
            {reducedMotion ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={ARTWORK_STILL_URL}
                alt=""
                width={1200}
                height={1200}
                className="h-full w-full object-cover"
              />
            ) : (
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={ARTWORK_STILL_URL}
                className="h-full w-full object-cover"
                aria-hidden="true"
              >
                <source src={ARTWORK_VIDEO_URL} type="video/mp4" />
              </video>
            )}
          </div>

          {/* Glass Card 1: Upper-left of slabs */}
          <a
            href="#live-preview"
            data-strata="glass-card"
            className="strata-glass absolute z-20 flex items-center transition-colors duration-150 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
            style={{
              left: 'calc(1035 * var(--u))',
              top: 'calc(292 * var(--u))',
              width: 'calc(451 * var(--u))',
              height: 'calc(201 * var(--u))',
              borderRadius: 'calc(18 * var(--u))',
              padding: 'calc(28 * var(--u))',
              gap: 'calc(22 * var(--u))',
            }}
          >
            <span
              className="strata-glass flex shrink-0 items-center justify-center"
              style={{
                width: 'calc(63 * var(--u))',
                height: 'calc(63 * var(--u))',
                borderRadius: 'calc(14 * var(--u))',
              }}
            >
              <NetworkGraphIcon className="h-[58%] w-[58%]" />
            </span>
            <span className="min-w-0">
              <span
                className="block font-medium"
                style={{
                  color: 'var(--strata-kicker)',
                  fontSize: 'calc(20 * var(--u))',
                  lineHeight: 1.2,
                }}
              >
                Live Engine
              </span>
              <span
                className="mt-1.5 block font-medium text-white"
                style={{
                  fontSize: 'calc(23 * var(--u))',
                  lineHeight: 1.32,
                }}
              >
                R-2024 Curriculum:
                <br />
                Sem 5–8 Auto-Filled.
              </span>
            </span>
          </a>

          {/* Glass Card 2: Lower-right of slabs */}
          <a
            href="#privacy"
            data-strata="glass-card"
            className="strata-glass absolute z-20 flex items-center transition-colors duration-150 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
            style={{
              left: 'calc(1450 * var(--u))',
              top: 'calc(932 * var(--u))',
              width: 'calc(451 * var(--u))',
              height: 'calc(201 * var(--u))',
              borderRadius: 'calc(18 * var(--u))',
              padding: 'calc(28 * var(--u))',
              gap: 'calc(22 * var(--u))',
            }}
          >
            <span
              className="strata-glass flex shrink-0 items-center justify-center"
              style={{
                width: 'calc(63 * var(--u))',
                height: 'calc(63 * var(--u))',
                borderRadius: 'calc(14 * var(--u))',
              }}
            >
              <FortressLockIcon className="h-[58%] w-[58%]" />
            </span>
            <span className="min-w-0">
              <span
                className="block font-medium"
                style={{
                  color: 'var(--strata-kicker)',
                  fontSize: 'calc(20 * var(--u))',
                  lineHeight: 1.2,
                }}
              >
                Local-First
              </span>
              <span
                className="mt-1.5 block font-medium text-white"
                style={{
                  fontSize: 'calc(23 * var(--u))',
                  lineHeight: 1.32,
                }}
              >
                Zero Servers: Browser
                <br />
                Storage &amp; Exports.
              </span>
            </span>
          </a>

          {/* Bottom row */}
          <div
            className="absolute right-0 left-0 z-20 flex items-center justify-center"
            style={{
              bottom: 'calc(54 * var(--u))',
              gap: 'calc(84 * var(--u))',
              color: 'var(--strata-logo-row)',
              fontFamily: 'var(--font-strata-display)',
              fontSize: 'calc(30 * var(--u))',
            }}
          >
            <span data-strata="bottom-logo" className="font-bold italic">
              AIML Track
            </span>
            <span data-strata="bottom-logo" className="font-bold italic">
              CSec Track
            </span>
            <span data-strata="bottom-logo" className="tracking-[0.22em]">
              nep r-2024
            </span>
            <span data-strata="bottom-logo" className="font-bold italic tracking-wide uppercase">
              VIT B.TECH IT
            </span>
          </div>
        </div>
      </div>

      {/* Smaller screens (< lg): fluid single-column layout */}
      <div
        className="mx-auto max-w-[680px] px-4 pt-4 pb-12 sm:px-10 lg:hidden"
        style={{ '--f': 'clamp(0.55px, 0.449px + 0.0284vw, 0.76px)' } as CSSProperties}
      >
        <header className="relative z-30 flex items-center justify-between py-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
          >
            <span
              className="strata-btn-violet inline-flex h-9 w-9 items-center justify-center rounded-lg text-lg font-bold text-white"
              style={{ fontFamily: 'var(--font-strata-display)' }}
              aria-hidden="true"
            >
              C
            </span>
            <span
              translate="no"
              className="text-lg font-medium tracking-[-0.02em] text-[#bdbdc1]"
            >
              CGPA Calci
              <sup className="ml-0.5 font-mono text-[10px] font-semibold text-[#9ff0ec]">
                R24
              </sup>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="strata-glass inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition-colors hover:border-white/50 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </header>

        {mobileMenuOpen ? (
          <div className="strata-glass mt-2 rounded-2xl p-3">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm text-[#d3d3d7] transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/help"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm text-[#d3d3d7] transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                Help &amp; formula
              </Link>
              <Link
                href={primaryHref}
                onClick={() => setMobileMenuOpen(false)}
                className="strata-btn-violet mt-2 flex h-11 items-center justify-center rounded-full border border-[#c4b5fd]/50 bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-sm font-semibold text-white"
              >
                {primaryLabel}
              </Link>
            </nav>
          </div>
        ) : null}

        <div className="mt-8 text-center">
          <h1
            className="text-[38px] leading-[1.12] font-normal tracking-[-0.03em] sm:text-5xl"
            style={{ fontFamily: 'var(--font-strata-display)', fontWeight: 380 }}
          >
            <span className="strata-headline-line block">Know your CGPA</span>
            <span className="strata-headline-line block">before the</span>
            <span className="strata-headline-line block">results drop.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#d3d3d7] sm:text-base">
            CGPA Calci layers your exact R-2024 subjects, credits, marks conversion, and what-if projections in one private browser tool.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primaryHref}
              className="strata-btn-violet inline-flex h-12 items-center justify-center rounded-full border border-[#c4b5fd]/50 bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-7 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(109,40,217,0.45)] transition-colors hover:from-[#6d28d9] hover:to-[#8b5cf6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
            >
              {primaryLabel}
            </Link>
            <Link
              href="/help"
              className="strata-glass inline-flex h-12 items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 text-sm font-medium text-white transition-colors hover:border-white/55 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ff0ec]"
            >
              How it&apos;s calculated
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <div>
              <p className="font-mono text-2xl text-white tabular-nums" style={{ fontFamily: 'var(--font-strata-display)' }}>
                8
              </p>
              <p className="text-xs text-[#b9b8bb]">semesters</p>
            </div>
            <span className="h-8 w-px bg-white/[0.16]" aria-hidden="true" />
            <div>
              <p className="font-mono text-2xl text-white tabular-nums" style={{ fontFamily: 'var(--font-strata-display)' }}>
                163
              </p>
              <p className="text-xs text-[#b9b8bb]">total credits</p>
            </div>
            <span className="h-8 w-px bg-white/[0.16]" aria-hidden="true" />
            <div>
              <p className="font-mono text-2xl text-white tabular-nums" style={{ fontFamily: 'var(--font-strata-display)' }}>
                100%
              </p>
              <p className="text-xs text-[#b9b8bb]">browser local</p>
            </div>
          </div>

          {/* Mobile artwork + staggered glass cards */}
          <div className="relative mx-auto mt-8 max-w-[360px]">
            <div className="strata-artwork-mask strata-bob aspect-square w-full overflow-hidden">
              {reducedMotion ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={ARTWORK_STILL_URL}
                  alt=""
                  width={1200}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={ARTWORK_STILL_URL}
                  className="h-full w-full object-cover"
                  aria-hidden="true"
                >
                  <source src={ARTWORK_VIDEO_URL} type="video/mp4" />
                </video>
              )}
            </div>

            <div className="relative z-10 -mt-12 space-y-3 text-left">
              <a
                href="#live-preview"
                className="strata-glass flex items-center gap-3 rounded-2xl p-3.5"
              >
                <span className="strata-glass flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                  <NetworkGraphIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-[#bdf7ee]">Live Engine</span>
                  <span className="mt-0.5 block text-sm font-medium text-white">
                    R-2024 Curriculum: Sem 5–8 Auto-Filled.
                  </span>
                </span>
              </a>

              <a
                href="#privacy"
                className="strata-glass flex items-center gap-3 rounded-2xl p-3.5"
              >
                <span className="strata-glass flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                  <FortressLockIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-[#bdf7ee]">Local-First</span>
                  <span className="mt-0.5 block text-sm font-medium text-white">
                    Zero Servers: Browser Storage &amp; Exports.
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#bcbcbf]"
            style={{ fontFamily: 'var(--font-strata-display)' }}
          >
            <span className="font-bold italic">AIML Track</span>
            <span className="font-bold italic">CSec Track</span>
            <span className="tracking-[0.2em]">nep r-2024</span>
            <span className="font-bold italic uppercase">VIT B.TECH IT</span>
          </div>
        </div>
      </div>
    </section>
  )
}

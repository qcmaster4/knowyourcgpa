'use client'

import {
  ArrowRight,
  BookOpen,
  Calculator,
  HelpCircle,
  Home,
  Menu,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { storeActions } from '@/lib/store'

const SPACE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4'

const NAV_ITEMS = [
  { label: 'Calculator', href: '/calculator' },
  { label: 'Setup', href: '/start' },
  { label: 'How it Works', href: '/#how-it-works' },
  { label: 'Formula', href: '/#formula' },
  { label: 'Help', href: '/help' },
  { label: 'Privacy', href: '/#privacy' },
] as const

const FOOTER_COLUMNS = [
  {
    title: 'SEMESTERS',
    links: [
      { label: 'Semesters 1–4', href: '/calculator?sem=1' },
      { label: 'Semester 5 (28 cr)', href: '/calculator?sem=5' },
      { label: 'Semester 6 (18 cr)', href: '/calculator?sem=6' },
      { label: 'Semester 7 (22 cr)', href: '/calculator?sem=7' },
      { label: 'Semester 8 (10 cr)', href: '/calculator?sem=8' },
    ],
  },
  {
    title: 'TRACKS',
    links: [
      { label: 'AIML Track', href: '/start' },
      { label: 'CSec Track', href: '/start' },
      { label: 'MDM Options', href: '/start' },
      { label: 'VEC Options', href: '/start' },
    ],
  },
  {
    title: 'HELP US',
    links: [
      { label: 'Grade Table', href: '/help' },
      { label: 'Worked Example', href: '/help' },
      { label: 'Marks Converter', href: '/help' },
      { label: 'SGPA Formula', href: '/#formula' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'ABOUT',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Live Preview', href: '/#live-preview' },
      { label: 'Features', href: '/#features' },
      { label: 'Browser Privacy', href: '/#privacy' },
      { label: 'Open Calculator', href: '/calculator' },
    ],
  },
] as const

const SOCIAL_LINKS = [
  { label: 'CGPA Calci Home', href: '/', Icon: Home },
  { label: 'Formula Guide', href: '/#formula', Icon: BookOpen },
  { label: 'Live Preview', href: '/#live-preview', Icon: SlidersHorizontal },
  { label: 'Help Center', href: '/help', Icon: HelpCircle },
  { label: 'Privacy', href: '/#privacy', Icon: ShieldCheck },
  { label: 'Open Calculator', href: '/calculator', Icon: Calculator },
] as const

export interface NexovaErrorPageProps {
  code?: string
  line1?: string
  line2?: string
  onReset?: () => void
}

export function NexovaErrorPage({
  code = '404',
  line1 = 'This page seems to have',
  line2 = 'slipped beyond our reach :/',
  onReset,
}: NexovaErrorPageProps) {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [menuVisible, setMenuVisible] = useState(false)
  const [quickName, setQuickName] = useState('')
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoRef.current?.pause()
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const frame = requestAnimationFrame(() => {
      setMenuVisible(true)
    })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuVisible(false)
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
        closeTimerRef.current = setTimeout(() => setMobileMenuOpen(false), 500)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  const openMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setMobileMenuOpen(true)
  }

  const closeMenu = () => {
    setMenuVisible(false)
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => {
      setMobileMenuOpen(false)
    }, 500)
  }

  const handleToggleMenu = () => {
    if (mobileMenuOpen) closeMenu()
    else openMenu()
  }

  const handleQuickLaunch = (e: FormEvent) => {
    e.preventDefault()
    if (quickName.trim()) {
      storeActions.setProfile({ name: quickName.trim() })
    }
    router.push('/calculator')
  }

  return (
    <div
      className="relative flex min-h-screen flex-col overflow-x-clip bg-[#040712]"
      style={{ fontFamily: '"Helvetica Now Var", Helvetica, Arial, sans-serif' }}
    >
      <link
        href="https://db.onlinewebfonts.com/c/e66905e07608167a84e6ad52f638c3c6?family=Helvetica+Now+Var"
        rel="stylesheet"
        precedence="medium"
      />

      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src={SPACE_VIDEO_URL} type="video/mp4" />
      </video>

      {/* Subtle dark legibility veil over space video */}
      <div className="pointer-events-none absolute inset-0 bg-black/30" aria-hidden="true" />

      {/* Content Wrapper */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Navigation Bar */}
        <header className="relative flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <svg
              viewBox="0 0 480 480"
              className="h-8 w-8 fill-white"
              aria-hidden="true"
            >
              <path d="M480 240a240 240 0 0 0-240 240 240 240 0 0 0 240-240Z" />
              <path d="M240 0A240 240 0 0 0 0 240 240 240 0 0 0 240 0Z" />
              <path d="M480 240A240 240 0 0 0 240 0a240 240 0 0 0 240 240Z" />
              <path d="M240 480A240 240 0 0 0 0 240a240 240 0 0 0 240 240Z" />
            </svg>
            <span translate="no" className="text-xl font-bold tracking-wider text-white">
              CGPA CALCI
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm tracking-wide text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded px-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/calculator"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 lg:inline-flex"
          >
            <span>OPEN APP</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleToggleMenu}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="relative z-[60] inline-flex h-11 w-11 items-center justify-center rounded-lg text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 lg:hidden cursor-pointer"
          >
            <Menu
              className={`absolute h-6 w-6 transition-all duration-300 ${
                mobileMenuOpen
                  ? 'scale-75 rotate-90 opacity-0'
                  : 'scale-100 rotate-0 opacity-100'
              }`}
              aria-hidden="true"
            />
            <X
              className={`absolute h-6 w-6 transition-all duration-300 ${
                mobileMenuOpen
                  ? 'scale-100 rotate-0 opacity-100'
                  : 'scale-75 -rotate-90 opacity-0'
              }`}
              aria-hidden="true"
            />
          </button>
        </header>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen ? (
          <>
            <div
              onClick={closeMenu}
              aria-hidden="true"
              className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-md transition-opacity duration-[400ms] lg:hidden ${
                menuVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div className="absolute right-0 left-0 top-[68px] z-50 lg:hidden">
              <div
                className={`relative overflow-hidden rounded-b-2xl transition-opacity duration-[400ms] ${
                  menuVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="absolute inset-0 rounded-b-2xl backdrop-blur-xl" aria-hidden="true" />
                <nav
                  aria-label="Mobile menu"
                  className="relative z-10 flex flex-col items-center gap-4 px-6 py-8"
                >
                  {NAV_ITEMS.map((item, index) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      style={{
                        transitionDelay: menuVisible ? `${350 + index * 50}ms` : '0ms',
                      }}
                      className={`text-lg font-light tracking-[0.08em] text-white/80 transition-[opacity,transform,color] duration-[400ms] ease-out hover:text-white sm:text-xl ${
                        menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}

                  <Link
                    href="/calculator"
                    onClick={closeMenu}
                    style={{
                      transitionDelay: menuVisible ? `${350 + NAV_ITEMS.length * 50}ms` : '0ms',
                    }}
                    className={`mt-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white transition-[opacity,transform] duration-[400ms] ease-out ${
                      menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                    }`}
                  >
                    <span>OPEN APP</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </nav>
              </div>
            </div>
          </>
        ) : null}

        {/* Hero / 404 Section */}
        <main
          id="main-content"
          className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-6 sm:py-16 md:py-0"
        >
          <h1 className="mb-1 text-lg leading-snug font-light tracking-tight text-white/80 sm:mb-2 sm:text-3xl md:text-5xl">
            {line1}
          </h1>
          <h1 className="mb-8 text-lg leading-snug font-light tracking-tight text-white/80 sm:mb-12 sm:text-3xl md:text-5xl">
            {line2}
          </h1>

          <div className="relative mb-8 flex w-full justify-center overflow-visible sm:mb-12">
            <span className="four-oh-four select-none text-[80px] leading-none font-black tracking-tighter text-white sm:text-[140px] md:text-[200px] lg:text-[260px]">
              {code}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="liquid-glass inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3 text-[10px] font-semibold tracking-[0.15em] text-white uppercase transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:px-8 sm:py-3.5 sm:text-sm sm:tracking-[0.2em]"
            >
              Return to Main Page
            </Link>

            {onReset ? (
              <button
                type="button"
                onClick={onReset}
                className="liquid-glass inline-flex cursor-pointer items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3 text-[10px] font-semibold tracking-[0.15em] text-white uppercase transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:px-8 sm:py-3.5 sm:text-sm sm:tracking-[0.2em]"
              >
                Try Again
              </button>
            ) : null}
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 px-4 pt-10 pb-8 sm:px-6 sm:pt-16 sm:pb-10 md:px-12 lg:px-16">
          <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4 lg:grid-cols-6 lg:gap-6">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="mb-3 text-[10px] font-bold tracking-[0.15em] text-white sm:mb-4 sm:text-xs">
                  {col.title}
                </h2>
                <ul className="space-y-2 sm:space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[10px] text-white/50 transition-colors duration-200 hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded sm:text-xs"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 lg:col-span-2">
              <h2 className="mb-3 text-[10px] font-bold tracking-[0.15em] text-white sm:mb-4 sm:text-xs">
                QUICK LAUNCH TO SHEET
              </h2>
              <form onSubmit={handleQuickLaunch} className="flex max-w-sm">
                <label htmlFor="nexova-quick-name" className="sr-only">
                  Your name for export sheet
                </label>
                <input
                  id="nexova-quick-name"
                  name="quick-name"
                  type="text"
                  autoComplete="name"
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  placeholder="Enter your name to open calculator…"
                  className="min-w-0 flex-1 rounded-l-md bg-white px-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-r-md bg-gradient-to-r from-emerald-400 to-cyan-500 px-4 py-2 text-[10px] font-bold tracking-wider text-white uppercase transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:text-xs"
                >
                  GO NOW
                </button>
              </form>

              <h2 className="mt-5 mb-3 text-[10px] font-bold tracking-[0.15em] text-white sm:mt-6 sm:text-xs">
                EXPLORE
              </h2>
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    className="rounded p-1 text-white/50 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

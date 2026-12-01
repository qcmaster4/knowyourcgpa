import type { Metadata, Viewport } from 'next'
import { DM_Sans, Geist, Geist_Mono, Inter } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'CGPA Calci — VIT B.Tech IT (NEP R-2024)',
    template: '%s — CGPA Calci',
  },
  description:
    'Fast, private SGPA & CGPA calculator for B.Tech Information Technology (NEP R-2024) at Vidyalankar Institute of Technology. Runs entirely in your browser.',
  openGraph: {
    title: 'CGPA Calci — VIT B.Tech IT (NEP R-2024)',
    description:
      'Calculate your SGPA & CGPA live, run what-if projections, and export to Excel or PDF. Nothing leaves your browser.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0d0c11',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${dmSans.variable} ${inter.variable} antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-dvh bg-bg text-text flex flex-col selection:bg-accent-tint selection:text-accent"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-raised focus:border focus:border-accent focus:px-3 focus:py-2 focus:text-sm focus:text-text"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}

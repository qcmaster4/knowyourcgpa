import Link from 'next/link'

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center"
    >
      <p className="font-mono text-sm text-text-tertiary tabular-nums">404</p>
      <h1 className="mt-2 text-2xl font-medium tracking-tight text-text">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-sm text-text-secondary">
        That route doesn&apos;t exist in CGPA Calci. Head back to the calculator or home page.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link
          href="/calculator"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-bg transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          Open calculator
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          Back home
        </Link>
      </div>
    </main>
  )
}

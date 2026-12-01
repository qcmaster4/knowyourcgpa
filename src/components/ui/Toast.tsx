'use client'

import { CheckCircle2 } from 'lucide-react'

export function Toast({ message }: { message: string | null }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 sm:bottom-6 print:hidden"
    >
      {message ? (
        <div className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-overlay panel-edge px-3.5 py-2.5 text-sm text-text">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
          <span>{message}</span>
        </div>
      ) : null}
    </div>
  )
}

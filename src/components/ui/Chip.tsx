import type { ButtonHTMLAttributes, ReactNode } from 'react'

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
  tone?: 'default' | 'danger' | 'warning' | 'accent'
  children: ReactNode
}

export function Chip({
  selected = false,
  tone = 'default',
  type = 'button',
  className = '',
  children,
  ...rest
}: ChipProps) {
  let stateClass =
    'border-white/20 bg-raised text-text hover:border-white/40 hover:bg-overlay'

  if (selected) {
    if (tone === 'danger') {
      stateClass = 'border-danger/70 bg-danger/20 text-red-200'
    } else if (tone === 'warning') {
      stateClass = 'border-warning/70 bg-warning/20 text-amber-200'
    } else {
      stateClass = 'border-accent bg-accent/20 text-accent'
    }
  } else if (tone === 'danger') {
    stateClass = 'border-white/20 bg-raised text-red-300 hover:border-danger/60 hover:text-red-200'
  }

  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`inline-flex min-h-[44px] items-center justify-center rounded-lg border px-3 font-mono text-sm font-medium tabular-nums transition-colors duration-150 ease-[var(--ease-ui)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg cursor-pointer ${stateClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

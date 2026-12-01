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
    'border-border bg-raised text-text-secondary hover:border-border-strong hover:text-text'

  if (selected) {
    if (tone === 'danger') {
      stateClass = 'border-danger/50 bg-danger/15 text-danger'
    } else if (tone === 'warning') {
      stateClass = 'border-warning/50 bg-warning/15 text-warning'
    } else {
      stateClass = 'border-accent/60 bg-accent-tint text-accent'
    }
  } else if (tone === 'danger') {
    stateClass = 'border-border bg-raised text-danger/85 hover:border-danger/40 hover:text-danger'
  }

  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`inline-flex min-h-[44px] items-center justify-center rounded-lg border px-3 font-mono text-sm font-medium tabular-nums transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg cursor-pointer ${stateClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-on-accent font-semibold border border-accent-hover/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-accent-hover active:opacity-95 disabled:opacity-45 disabled:pointer-events-none',
  secondary:
    'bg-raised text-text border border-white/25 panel-edge font-medium hover:bg-overlay hover:border-white/40 disabled:opacity-45 disabled:pointer-events-none',
  ghost:
    'bg-white/[0.04] text-text-secondary border border-white/15 font-medium hover:text-text hover:bg-white/[0.10] hover:border-white/30 disabled:opacity-45 disabled:pointer-events-none',
  danger:
    'bg-danger/20 text-red-200 border border-danger/55 font-medium hover:bg-danger/30 disabled:opacity-45 disabled:pointer-events-none',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 min-h-[36px] px-3.5 text-xs rounded-lg gap-1.5',
  md: 'h-11 min-h-[44px] px-4 text-sm rounded-lg gap-2',
  lg: 'h-12 min-h-[48px] px-5 text-sm rounded-lg gap-2',
}

export function Button({
  variant = 'secondary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center whitespace-nowrap transition-colors duration-150 ease-[var(--ease-ui)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

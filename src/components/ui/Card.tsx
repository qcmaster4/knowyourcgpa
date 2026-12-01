import type { HTMLAttributes, ReactNode } from 'react'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  raised?: boolean
  children: ReactNode
}

export function Card({ raised = false, className = '', children, ...rest }: CardProps) {
  return (
    <div
      className={`rounded-xl border panel-edge ${
        raised
          ? 'border-border-strong bg-raised'
          : 'border-border bg-surface'
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

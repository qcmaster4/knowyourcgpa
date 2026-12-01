'use client'

export interface TabItem<T extends string> {
  id: T
  label: string
}

export interface SegmentedTabsProps<T extends string> {
  items: readonly TabItem<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
  className?: string
}

export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  className = '',
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex rounded-lg border border-border bg-bg p-1 ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`min-h-[36px] rounded-[6px] px-3 text-xs font-medium transition-colors duration-150 ease-[var(--ease-ui)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer ${
              active
                ? 'bg-raised text-text border border-border-strong panel-edge'
                : 'text-text-secondary hover:text-text border border-transparent'
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export function BrandMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.5"
      />
      <path
        d="M7 8.5H17"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 12.5H13.5"
        stroke="currentColor"
        strokeOpacity="0.88"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M7 16.5H11"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="16.25" cy="15.75" r="1.75" fill="var(--color-accent)" />
    </svg>
  )
}

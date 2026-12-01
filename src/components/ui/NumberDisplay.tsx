'use client'

import { useEffect, useRef, useState } from 'react'

export interface NumberDisplayProps {
  value: number | null
  decimals?: number
  placeholder?: string
  className?: string
  animate?: boolean
}

/**
 * Displays a numeric readout in Geist Mono with tabular-nums and a subtle
 * 160ms value tween on changes (respecting prefers-reduced-motion).
 */
export function NumberDisplay({
  value,
  decimals = 2,
  placeholder = '–',
  className = '',
  animate = true,
}: NumberDisplayProps) {
  const [tween, setTween] = useState<{ target: number; current: number } | null>(null)
  const prevRef = useRef<number | null>(value)

  useEffect(() => {
    const startVal = prevRef.current
    prevRef.current = value

    if (
      !animate ||
      value === null ||
      !Number.isFinite(value) ||
      startVal === null ||
      !Number.isFinite(startVal) ||
      Math.abs(value - startVal) < 0.001 ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return
    }

    let rafId = 0
    const duration = 160
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - (1 - progress) * (1 - progress)
      const current = startVal + (value - startVal) * eased
      setTween({ target: value, current })
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [value, animate])

  const displayed =
    value === null || !Number.isFinite(value)
      ? null
      : tween !== null && tween.target === value
        ? tween.current
        : value

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {displayed === null ? placeholder : displayed.toFixed(decimals)}
    </span>
  )
}

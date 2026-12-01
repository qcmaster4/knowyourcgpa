'use client'

import { NexovaErrorPage } from '@/components/error/NexovaErrorPage'

export default function GlobalRouteError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <NexovaErrorPage
      code="ERR"
      line1="Something unexpected seems to have"
      line2="interrupted this page :/"
      onReset={reset}
    />
  )
}

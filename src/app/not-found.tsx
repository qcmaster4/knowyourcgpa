import { NexovaErrorPage } from '@/components/error/NexovaErrorPage'

export default function NotFound() {
  return (
    <NexovaErrorPage
      code="404"
      line1="This page seems to have"
      line2="slipped beyond our reach :/"
    />
  )
}

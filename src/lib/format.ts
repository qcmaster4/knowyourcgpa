export function formatScore(value: number | null | undefined, decimals = 2): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '–'
  return value.toFixed(decimals)
}

export function formatGradePointLabel(gp: number | null | undefined): string {
  if (gp === null || gp === undefined || !Number.isFinite(gp)) return '–'
  if (gp === 0) return 'F'
  return String(gp)
}

export function formatDelta(delta: number | null): { text: string; direction: 'up' | 'down' | 'flat' } {
  if (delta === null || !Number.isFinite(delta) || Math.abs(delta) < 0.005) {
    return { text: '0.00', direction: 'flat' }
  }
  const abs = Math.abs(delta).toFixed(2)
  if (delta > 0) return { text: `+${abs}`, direction: 'up' }
  return { text: `−${abs}`, direction: 'down' }
}

export function formatExportDate(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatDisplayDate(date = new Date()): string {
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

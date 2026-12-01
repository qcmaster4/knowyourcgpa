export type CgpaMethod = 'mean-of-sgpa' | 'credit-weighted'

export interface GradeBand {
  readonly minPercentage: number
  readonly maxPercentageExclusive: number | null
  readonly gradePoint: number
  readonly label: string
  readonly rangeText: string
}

/**
 * Percentage-to-grade-point mapping (NEP R-2024).
 * Evaluated top-down; percentages are NOT rounded before lookup.
 */
export const GRADE_BANDS: readonly GradeBand[] = [
  { minPercentage: 80, maxPercentageExclusive: null, gradePoint: 10, label: '10', rangeText: '80% and above' },
  { minPercentage: 75, maxPercentageExclusive: 80, gradePoint: 9, label: '9', rangeText: '75% to below 80%' },
  { minPercentage: 70, maxPercentageExclusive: 75, gradePoint: 8, label: '8', rangeText: '70% to below 75%' },
  { minPercentage: 60, maxPercentageExclusive: 70, gradePoint: 7, label: '7', rangeText: '60% to below 70%' },
  { minPercentage: 50, maxPercentageExclusive: 60, gradePoint: 6, label: '6', rangeText: '50% to below 60%' },
  { minPercentage: 40, maxPercentageExclusive: 50, gradePoint: 5, label: '5', rangeText: '40% to below 50%' },
  { minPercentage: 0, maxPercentageExclusive: 40, gradePoint: 0, label: 'F', rangeText: 'Below 40% (Fail)' },
] as const

export const VALID_GRADE_POINTS = [10, 9, 8, 7, 6, 5, 0] as const

export const CGPA_METHOD: CgpaMethod = 'mean-of-sgpa'

export const TOTAL_SEMESTERS = 8
export const PASS_PERCENTAGE = 40
export const MAX_GRADE_POINT = 10
export const MIN_GRADE_POINT = 0
export const STORAGE_KEY = 'cgpa-calci:v1'

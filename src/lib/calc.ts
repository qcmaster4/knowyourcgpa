import {
  CGPA_METHOD,
  GRADE_BANDS,
  MAX_GRADE_POINT,
  MIN_GRADE_POINT,
  TOTAL_SEMESTERS,
  type CgpaMethod,
} from '@/config/rules'
import {
  SEMESTER_CREDITS,
  buildSemester,
  type AnySemNo,
  type Course,
  type MdmId,
  type SemNo,
  type TrackId,
  type VecId,
} from '@/data/curriculum'

export type Entry =
  | { mode: 'gp'; gp: number | null }
  | { mode: 'marks'; isa: number | null; mse: number | null; ese: number | null }

export type Profile = {
  track: TrackId | null
  mdm: MdmId | null
  vec: VecId | null
  name: string
}

export type CompleteProfile = {
  track: TrackId
  mdm: MdmId
  vec: VecId
  name: string
}

export type CourseComputation = {
  course: Course
  gp: number | null
  weighted: number | null
  percentage: number | null
}

export type SubjectSemesterResult = {
  totalCredits: number
  enteredCredits: number
  enteredCount: number
  totalCount: number
  weightedTotal: number
  isComplete: boolean
  /** Full-precision SGPA when every course has a score; null otherwise. */
  sgpa: number | null
  /** Full-precision SGPA over entered subjects only (for incomplete semesters). */
  provisionalSgpa: number | null
  rows: CourseComputation[]
}

export type SemesterSummary = {
  sem: AnySemNo
  credits: number
  mode: 'sgpa' | 'subjects'
  isComplete: boolean
  /** Full-precision SGPA when complete; null otherwise. */
  sgpa: number | null
  /** Rounded to 2 decimals (marksheet representation) when complete; null otherwise. */
  displaySgpa: number | null
  /** Provisional SGPA for incomplete subject semesters; null if none entered or complete. */
  provisionalSgpa: number | null
  enteredCount: number
  totalCount: number
  weightedTotal: number
  rows: CourseComputation[]
}

export type CgpaResult = {
  cgpa: number | null
  countedCount: number
  totalSemesters: number
  method: CgpaMethod
  semesters: SemesterSummary[]
}

export type TargetPlanResult = {
  remainingCount: number
  requiredAverageSgpa: number | null
  isAchievable: boolean
  isAlreadyMet: boolean
}

export function isProfileComplete(profile: Profile): profile is CompleteProfile {
  return profile.track !== null && profile.mdm !== null && profile.vec !== null
}

export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function courseMaxMarks(course: Course): number {
  return course.marks.isa + (course.marks.mse ?? 0) + (course.marks.ese ?? 0)
}

/**
 * Converts a raw percentage (0..100) to an integer grade point without prior rounding.
 */
export function percentageToGradePoint(percentage: number): number {
  if (!Number.isFinite(percentage) || percentage < 0) return 0
  for (const band of GRADE_BANDS) {
    if (percentage >= band.minPercentage) {
      return band.gradePoint
    }
  }
  return 0
}

export function isValidGradePoint(gp: number | null | undefined): gp is number {
  return (
    typeof gp === 'number' &&
    Number.isInteger(gp) &&
    gp >= MIN_GRADE_POINT &&
    gp <= MAX_GRADE_POINT
  )
}

export function isValidSgpa(sgpa: number | null | undefined): sgpa is number {
  return typeof sgpa === 'number' && Number.isFinite(sgpa) && sgpa >= 0 && sgpa <= 10
}

export function marksToPercentage(
  marks: { isa: number | null; mse: number | null; ese: number | null },
  course: Course,
): number | null {
  if (marks.isa === null || !Number.isFinite(marks.isa) || marks.isa < 0 || marks.isa > course.marks.isa) {
    return null
  }
  let obtained = marks.isa

  if (course.marks.mse !== undefined) {
    if (marks.mse === null || !Number.isFinite(marks.mse) || marks.mse < 0 || marks.mse > course.marks.mse) {
      return null
    }
    obtained += marks.mse
  }

  if (course.marks.ese !== undefined) {
    if (marks.ese === null || !Number.isFinite(marks.ese) || marks.ese > course.marks.ese || marks.ese < 0) {
      return null
    }
    obtained += marks.ese
  }

  const max = courseMaxMarks(course)
  if (max <= 0) return null
  return (obtained / max) * 100
}

export function resolveCourseComputation(course: Course, entry: Entry | undefined): CourseComputation {
  if (!entry) {
    return { course, gp: null, weighted: null, percentage: null }
  }
  if (entry.mode === 'gp') {
    if (!isValidGradePoint(entry.gp)) {
      return { course, gp: null, weighted: null, percentage: null }
    }
    return {
      course,
      gp: entry.gp,
      weighted: entry.gp * course.credits,
      percentage: null,
    }
  }

  const pct = marksToPercentage(entry, course)
  if (pct === null) {
    return { course, gp: null, weighted: null, percentage: null }
  }
  const gp = percentageToGradePoint(pct)
  return {
    course,
    gp,
    weighted: gp * course.credits,
    percentage: pct,
  }
}

export function computeSubjectSemester(
  courses: readonly Course[],
  entries: Readonly<Record<string, Entry>>,
): SubjectSemesterResult {
  let totalCredits = 0
  let enteredCredits = 0
  let enteredCount = 0
  let weightedTotal = 0
  const rows: CourseComputation[] = []

  for (const course of courses) {
    totalCredits += course.credits
    const row = resolveCourseComputation(course, entries[course.id])
    rows.push(row)
    if (row.gp !== null && row.weighted !== null) {
      enteredCount += 1
      enteredCredits += course.credits
      weightedTotal += row.weighted
    }
  }

  const totalCount = courses.length
  const isComplete = totalCount > 0 && enteredCount === totalCount
  const sgpa = isComplete && totalCredits > 0 ? weightedTotal / totalCredits : null
  const provisionalSgpa = !isComplete && enteredCredits > 0 ? weightedTotal / enteredCredits : null

  return {
    totalCredits,
    enteredCredits,
    enteredCount,
    totalCount,
    weightedTotal,
    isComplete,
    sgpa,
    provisionalSgpa,
    rows,
  }
}

/**
 * Computes overall CGPA from an array of per-semester summaries or raw SGPA entries.
 * Uses each completed semester's SGPA rounded to 2 decimals.
 */
export function computeCgpaFromSemesters(
  semesters: readonly Pick<SemesterSummary, 'sem' | 'credits' | 'isComplete' | 'sgpa'>[],
  method: CgpaMethod = CGPA_METHOD,
): { cgpa: number | null; countedCount: number } {
  let sumSgpa = 0
  let sumWeightedSgpa = 0
  let sumCredits = 0
  let countedCount = 0

  for (const sem of semesters) {
    if (!sem.isComplete || sem.sgpa === null || !Number.isFinite(sem.sgpa)) continue
    const rounded = round2(sem.sgpa)
    sumSgpa += rounded
    sumWeightedSgpa += rounded * sem.credits
    sumCredits += sem.credits
    countedCount += 1
  }

  if (countedCount === 0) {
    return { cgpa: null, countedCount: 0 }
  }

  if (method === 'credit-weighted') {
    return {
      cgpa: sumCredits > 0 ? sumWeightedSgpa / sumCredits : null,
      countedCount,
    }
  }

  return {
    cgpa: sumSgpa / countedCount,
    countedCount,
  }
}

export function computeProgramResults(params: {
  profile: Profile
  sgpaOnly: Readonly<Record<1 | 2 | 3 | 4, number | null>>
  semMode: Readonly<Record<SemNo, 'subjects' | 'sgpa'>>
  semSgpa: Readonly<Record<SemNo, number | null>>
  entries: Readonly<Record<string, Entry>>
  method?: CgpaMethod
}): CgpaResult {
  const { profile, sgpaOnly, semMode, semSgpa, entries, method = CGPA_METHOD } = params
  const semesters: SemesterSummary[] = []

  for (const sem of [1, 2, 3, 4] as const) {
    const val = sgpaOnly[sem]
    const complete = isValidSgpa(val)
    semesters.push({
      sem,
      credits: SEMESTER_CREDITS[sem],
      mode: 'sgpa',
      isComplete: complete,
      sgpa: complete ? val : null,
      displaySgpa: complete ? round2(val) : null,
      provisionalSgpa: null,
      enteredCount: complete ? 1 : 0,
      totalCount: 1,
      weightedTotal: 0,
      rows: [],
    })
  }

  const readyProfile = isProfileComplete(profile) ? profile : null

  for (const sem of [5, 6, 7, 8] as const) {
    const mode = semMode[sem]
    if (mode === 'sgpa') {
      const val = semSgpa[sem]
      const complete = isValidSgpa(val)
      const courses = readyProfile ? buildSemester(sem, readyProfile) : []
      semesters.push({
        sem,
        credits: SEMESTER_CREDITS[sem],
        mode: 'sgpa',
        isComplete: complete,
        sgpa: complete ? val : null,
        displaySgpa: complete ? round2(val) : null,
        provisionalSgpa: null,
        enteredCount: complete ? 1 : 0,
        totalCount: 1,
        weightedTotal: 0,
        rows: courses.map((course) => ({ course, gp: null, weighted: null, percentage: null })),
      })
    } else {
      const courses = readyProfile ? buildSemester(sem, readyProfile) : []
      const res = computeSubjectSemester(courses, entries)
      semesters.push({
        sem,
        credits: res.totalCredits || SEMESTER_CREDITS[sem],
        mode: 'subjects',
        isComplete: res.isComplete,
        sgpa: res.sgpa,
        displaySgpa: res.sgpa !== null ? round2(res.sgpa) : null,
        provisionalSgpa: res.provisionalSgpa,
        enteredCount: res.enteredCount,
        totalCount: res.totalCount,
        weightedTotal: res.weightedTotal,
        rows: res.rows,
      })
    }
  }

  const { cgpa, countedCount } = computeCgpaFromSemesters(semesters, method)

  return {
    cgpa,
    countedCount,
    totalSemesters: TOTAL_SEMESTERS,
    method,
    semesters,
  }
}

export function computeTargetPlan(
  targetCgpa: number | null,
  semesters: readonly SemesterSummary[],
  method: CgpaMethod = CGPA_METHOD,
): TargetPlanResult {
  const remaining = semesters.filter((s) => !s.isComplete)
  const completed = semesters.filter((s) => s.isComplete && s.sgpa !== null)

  if (remaining.length === 0 || targetCgpa === null || !Number.isFinite(targetCgpa) || targetCgpa < 0 || targetCgpa > 10) {
    return {
      remainingCount: remaining.length,
      requiredAverageSgpa: null,
      isAchievable: false,
      isAlreadyMet: false,
    }
  }

  if (method === 'credit-weighted') {
    const completedCredits = completed.reduce((acc, s) => acc + s.credits, 0)
    const remainingCredits = remaining.reduce((acc, s) => acc + s.credits, 0)
    const completedWeighted = completed.reduce((acc, s) => acc + round2(s.sgpa!) * s.credits, 0)
    const totalCredits = completedCredits + remainingCredits
    if (remainingCredits <= 0) {
      return { remainingCount: 0, requiredAverageSgpa: null, isAchievable: false, isAlreadyMet: false }
    }
    const required = (targetCgpa * totalCredits - completedWeighted) / remainingCredits
    return {
      remainingCount: remaining.length,
      requiredAverageSgpa: Math.max(0, required),
      isAchievable: required <= 10,
      isAlreadyMet: required <= 0,
    }
  }

  const totalCount = completed.length + remaining.length
  const completedSum = completed.reduce((acc, s) => acc + round2(s.sgpa!), 0)
  const required = (targetCgpa * totalCount - completedSum) / remaining.length

  return {
    remainingCount: remaining.length,
    requiredAverageSgpa: Math.max(0, required),
    isAchievable: required <= 10,
    isAlreadyMet: required <= 0,
  }
}

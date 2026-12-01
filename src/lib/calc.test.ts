import { describe, expect, it } from 'vitest'
import { buildSemester } from '@/data/curriculum'
import {
  computeCgpaFromSemesters,
  computeProgramResults,
  computeSubjectSemester,
  computeTargetPlan,
  percentageToGradePoint,
  type Entry,
} from './calc'

const sampleProfile = {
  track: 'aiml' as const,
  mdm: 'rb' as const,
  vec: 'vec03' as const,
  name: 'Test Student',
}

function gpEntries(scores: Record<string, number>): Record<string, Entry> {
  const out: Record<string, Entry> = {}
  for (const [id, gp] of Object.entries(scores)) {
    out[id] = { mode: 'gp', gp }
  }
  return out
}

describe('CGPA Calci acceptance tests', () => {
  it('1. Sem 6 scores yield credits 18, weighted 147, SGPA 8.1667', () => {
    const sem6 = buildSemester(6, sampleProfile)
    const result = computeSubjectSemester(
      sem6,
      gpEntries({
        PCIT16: 9, // DevOps Lab (2cr)
        PCIT13T: 7, // Cloud (2cr)
        PCIT13P: 8, // Cloud Lab (1cr)
        PCIT14T: 7, // STQA (2cr)
        PCIT14P: 8, // STQA Lab (1cr)
        PEIT25T: 7, // PE2 (2cr)
        MDM03: 8, // PCD3 (1cr)
        PRJIT04: 10, // Project-1 (3cr)
        PEIT25P: 8, // PE2 Lab (1cr)
        PEIT29T: 8, // PE3 (2cr)
        PEIT29P: 9, // PE3 Lab (1cr)
      }),
    )

    expect(result.isComplete).toBe(true)
    expect(result.totalCredits).toBe(18)
    expect(result.weightedTotal).toBe(147)
    expect(result.sgpa).toBeCloseTo(8.1667, 4)
  })

  it('2. Sem 7 scores yield credits 22, weighted 182, SGPA 8.2727', () => {
    const sem7 = buildSemester(7, sampleProfile)
    const result = computeSubjectSemester(
      sem7,
      gpEntries({
        MDM04: 8, // PCD4 (1cr)
        PCIT53T: 7, // Distributed Computing (2cr)
        PCIT53P: 8, // Distributed Computing Lab (1cr)
        PEIT33T: 7, // PE4
        PEIT33P: 8,
        PEIT37T: 7, // PE5
        PEIT37P: 8,
        PEIT41T: 7, // PE6
        PEIT41P: 8,
        PRJIT03: 9, // Project-2 (4cr)
        OJT01: 10, // OJT01 (5cr)
      }),
    )

    expect(result.isComplete).toBe(true)
    expect(result.totalCredits).toBe(22)
    expect(result.weightedTotal).toBe(182)
    expect(result.sgpa).toBeCloseTo(8.2727, 4)
  })

  it('3. Sem 8 with OJT02 9 and RM01 8 yields credits 10, weighted 87, SGPA 8.7', () => {
    const sem8 = buildSemester(8, sampleProfile)
    const result = computeSubjectSemester(
      sem8,
      gpEntries({
        OJT02: 9,
        RM01: 8,
      }),
    )

    expect(result.isComplete).toBe(true)
    expect(result.totalCredits).toBe(10)
    expect(result.weightedTotal).toBe(87)
    expect(result.sgpa).toBeCloseTo(8.7, 6)
  })

  it('4. Sem 5 credits equal 28 and Sem 6/7/8 equal 18/22/10 for both tracks', () => {
    for (const track of ['aiml', 'csec'] as const) {
      const p = { ...sampleProfile, track }
      const sum = (sem: 5 | 6 | 7 | 8) => buildSemester(sem, p).reduce((acc, c) => acc + c.credits, 0)
      expect(sum(5)).toBe(28)
      expect(sum(6)).toBe(18)
      expect(sum(7)).toBe(22)
      expect(sum(8)).toBe(10)
    }
  })

  it('5. CGPA of SGPAs 9.5, 9.79, 9.41, 9.42, 9.4, 8.16, 8.2, 8.7 equals 9.0725', () => {
    const sgpas = [9.5, 9.79, 9.41, 9.42, 9.4, 8.16, 8.2, 8.7] as const
    const credits = [20, 19, 24, 22, 28, 18, 22, 10] as const
    const result = computeCgpaFromSemesters(
      sgpas.map((sgpa, i) => ({
        sem: (i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8,
        credits: credits[i],
        isComplete: true,
        sgpa,
      })),
      'mean-of-sgpa',
    )

    expect(result.countedCount).toBe(8)
    expect(result.cgpa).toBeCloseTo(9.0725, 6)
  })

  it('6. Band edges map without prior rounding', () => {
    expect(percentageToGradePoint(79.99)).toBe(9)
    expect(percentageToGradePoint(80)).toBe(10)
    expect(percentageToGradePoint(74.99)).toBe(8)
    expect(percentageToGradePoint(59.99)).toBe(6)
    expect(percentageToGradePoint(39.99)).toBe(0)
  })

  it('7. An incomplete semester is excluded from the CGPA', () => {
    const result = computeProgramResults({
      profile: sampleProfile,
      sgpaOnly: { 1: 9.0, 2: 9.2, 3: null, 4: null },
      semMode: { 5: 'subjects', 6: 'subjects', 7: 'subjects', 8: 'subjects' },
      semSgpa: { 5: null, 6: null, 7: null, 8: null },
      entries: {
        // Only one of two subjects in Sem 8 entered -> incomplete!
        OJT02: { mode: 'gp', gp: 10 },
      },
    })

    const sem8 = result.semesters.find((s) => s.sem === 8)!
    expect(sem8.isComplete).toBe(false)
    expect(sem8.sgpa).toBeNull()
    expect(sem8.provisionalSgpa).toBe(10)
    expect(result.countedCount).toBe(2)
    expect(result.cgpa).toBeCloseTo(9.1, 6)
  })

  it('8. Marks mode computes percentage and grade point accurately', () => {
    const sem8 = buildSemester(8, sampleProfile)
    // RM01: ISA 20 + MSE 30 + ESE 50 = 100. 16 + 24 + 40 = 80% -> GP 10
    // OJT02: ISA 100 + ESE 100 = 200. 75 + 75 = 150 -> 75% -> GP 9
    const result = computeSubjectSemester(sem8, {
      RM01: { mode: 'marks', isa: 16, mse: 24, ese: 40 },
      OJT02: { mode: 'marks', isa: 75, mse: null, ese: 75 },
    })

    expect(result.isComplete).toBe(true)
    expect(result.rows[0].gp).toBe(9) // OJT02
    expect(result.rows[1].gp).toBe(10) // RM01
    expect(result.weightedTotal).toBe(7 * 9 + 3 * 10)
    expect(result.sgpa).toBeCloseTo(9.3, 6)
  })

  it('9. Target planner computes required average SGPA across remaining semesters', () => {
    const result = computeProgramResults({
      profile: sampleProfile,
      sgpaOnly: { 1: 9.0, 2: 9.0, 3: 9.0, 4: 9.0 },
      semMode: { 5: 'sgpa', 6: 'subjects', 7: 'subjects', 8: 'subjects' },
      semSgpa: { 5: 9.0, 6: null, 7: null, 8: null },
      entries: {},
    })

    const plan = computeTargetPlan(9.3, result.semesters, 'mean-of-sgpa')
    // (9.3 * 8 - 5 * 9.0) / 3 = (74.4 - 45) / 3 = 29.4 / 3 = 9.8
    expect(plan.remainingCount).toBe(3)
    expect(plan.isAchievable).toBe(true)
    expect(plan.requiredAverageSgpa).toBeCloseTo(9.8, 4)

    const impossible = computeTargetPlan(9.9, result.semesters, 'mean-of-sgpa')
    expect(impossible.isAchievable).toBe(false)
  })

  it('10. AIML + Robotics + VEC03 Sem 5 has exact 15 courses totaling 28 credits', () => {
    const sem5 = buildSemester(5, { track: 'aiml', mdm: 'rb', vec: 'vec03' })
    expect(sem5).toHaveLength(15)
    expect(sem5.map((c) => c.id)).toEqual([
      'PCIT10T',
      'PCIT10P',
      'PCIT15T',
      'PCIT15P',
      'PCIT12T',
      'PCIT12P',
      'PCIT03T',
      'PCIT03P',
      'PEIT21T',
      'PEIT21P',
      'MDMRB03',
      'VEC03',
      'OEC15',
      'PRJIT05',
      'OEC01',
    ])
    expect(sem5.reduce((acc, c) => acc + c.credits, 0)).toBe(28)
  })
})

import { describe, expect, it } from 'vitest'
import { computeProgramResults } from './calc'
import { buildCgpaWorkbook } from './export-xlsx'

describe('Excel workbook export', () => {
  it('generates Summary and Sem 5-8 sheets with live formulas and cached values', async () => {
    const profile = {
      track: 'aiml' as const,
      mdm: 'rb' as const,
      vec: 'vec03' as const,
      name: 'Aarav',
    }
    const result = computeProgramResults({
      profile,
      sgpaOnly: { 1: 9.5, 2: 9.79, 3: 9.41, 4: 9.42 },
      semMode: { 5: 'sgpa', 6: 'sgpa', 7: 'sgpa', 8: 'subjects' },
      semSgpa: { 5: 9.4, 6: 8.16, 7: 8.2, 8: null },
      entries: {
        OJT02: { mode: 'gp', gp: 9 },
        RM01: { mode: 'gp', gp: 8 },
      },
    })

    const wb = await buildCgpaWorkbook({ profile, result })
    expect(wb.worksheets.map((w) => w.name)).toEqual([
      'Summary',
      'Sem 5',
      'Sem 6',
      'Sem 7',
      'Sem 8',
    ])

    const sem8 = wb.getWorksheet('Sem 8')!
    expect(sem8.getCell('E2').value).toEqual({ formula: 'D2*C2', result: 63 })
    expect(sem8.getCell('E3').value).toEqual({ formula: 'D3*C3', result: 24 })
    expect(sem8.getCell('C4').value).toEqual({ formula: 'SUM(C2:C3)', result: 10 })
    expect(sem8.getCell('E4').value).toEqual({ formula: 'SUM(E2:E3)', result: 87 })
    expect(sem8.getCell('E5').value).toEqual({ formula: 'ROUND(E4/C4,2)', result: 8.7 })

    const summary = wb.getWorksheet('Summary')!
    expect(summary.getCell('D13').value).toEqual({ formula: "'Sem 8'!E5", result: 8.7 })
    expect(summary.getCell('D15').value).toEqual({
      formula: 'AVERAGE(D6:D13)',
      result: 9.0725,
    })

    const buffer = await wb.xlsx.writeBuffer()
    expect(buffer.byteLength).toBeGreaterThan(1000)
  })
})

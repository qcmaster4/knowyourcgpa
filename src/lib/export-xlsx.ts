import { CGPA_METHOD } from '@/config/rules'
import { MDM_COURSE3, TRACKS, VEC_OPTIONS } from '@/data/curriculum'
import type { CgpaResult, CompleteProfile } from './calc'
import { formatExportDate } from './format'

export async function buildCgpaWorkbook(params: {
  profile: CompleteProfile
  result: CgpaResult
}) {
  const { profile, result } = params
  const excelModule = await import('exceljs')
  const ExcelJS =
    'Workbook' in excelModule
      ? excelModule
      : (excelModule as { default: typeof excelModule }).default

  const workbook = new ExcelJS.Workbook()
  workbook.creator = 'CGPA Calci'
  workbook.created = new Date()

  const summary = workbook.addWorksheet('Summary')
  summary.columns = [
    { key: 'a', width: 22 },
    { key: 'b', width: 14 },
    { key: 'c', width: 18 },
    { key: 'd', width: 14 },
  ]

  summary.getCell('A1').value = 'CGPA Calci — VIT B.Tech IT (NEP R-2024)'
  summary.getCell('A1').font = { bold: true, size: 13 }

  summary.getCell('A2').value = 'Student'
  summary.getCell('B2').value = profile.name.trim() || 'Not specified'
  summary.getCell('C2').value = 'Exported'
  summary.getCell('D2').value = formatExportDate()

  summary.getCell('A3').value = 'Track / Minor / VEC'
  summary.getCell('B3').value = `${TRACKS[profile.track].short} · ${MDM_COURSE3[profile.mdm].title} · ${VEC_OPTIONS[profile.vec].code}`

  summary.getRow(5).values = ['Semester', 'Credits', 'Entry Mode', 'SGPA']
  summary.getRow(5).font = { bold: true }

  // Build Sem 5-8 sheets first so we know exact SGPA cell coordinates
  const semSgpaCellRef: Partial<Record<5 | 6 | 7 | 8, string>> = {}

  for (const semSummary of result.semesters) {
    if (semSummary.sem < 5) continue
    const semNo = semSummary.sem as 5 | 6 | 7 | 8
    const sheetName = `Sem ${semNo}`
    const ws = workbook.addWorksheet(sheetName)
    ws.columns = [
      { key: 'subject', width: 42 },
      { key: 'code', width: 14 },
      { key: 'credits', width: 10 },
      { key: 'score', width: 10 },
      { key: 'weighted', width: 12 },
    ]

    ws.getRow(1).values = ['Subject', 'Code', 'Credits', 'Score', 'Weighted']
    ws.getRow(1).font = { bold: true }

    const rows = semSummary.rows
    rows.forEach((row, index) => {
      const r = index + 2
      const excelRow = ws.getRow(r)
      excelRow.getCell(1).value = row.course.name
      excelRow.getCell(2).value = row.course.code
      excelRow.getCell(3).value = row.course.credits
      excelRow.getCell(4).value = row.gp !== null ? row.gp : null
      excelRow.getCell(5).value = {
        formula: `D${r}*C${r}`,
        result: row.weighted !== null ? row.weighted : 0,
      }
      excelRow.getCell(3).numFmt = '0'
      excelRow.getCell(4).numFmt = '0'
      excelRow.getCell(5).numFmt = '0'
    })

    const lastDataRow = rows.length + 1
    const totalRowIdx = lastDataRow + 1
    const totalRow = ws.getRow(totalRowIdx)
    totalRow.font = { bold: true }
    totalRow.getCell(1).value = 'Totals'
    totalRow.getCell(3).value = {
      formula: `SUM(C2:C${lastDataRow})`,
      result: semSummary.credits,
    }
    totalRow.getCell(5).value = {
      formula: `SUM(E2:E${lastDataRow})`,
      result: semSummary.weightedTotal,
    }

    const sgpaRowIdx = totalRowIdx + 1
    const sgpaRow = ws.getRow(sgpaRowIdx)
    sgpaRow.font = { bold: true }
    sgpaRow.getCell(1).value = 'SGPA'
    if (semSummary.mode === 'sgpa') {
      sgpaRow.getCell(5).value = semSummary.displaySgpa
    } else {
      sgpaRow.getCell(5).value = semSummary.isComplete
        ? {
            formula: `ROUND(E${totalRowIdx}/C${totalRowIdx},2)`,
            result: semSummary.displaySgpa ?? 0,
          }
        : null
    }
    sgpaRow.getCell(5).numFmt = '0.00'
    semSgpaCellRef[semNo] = `'${sheetName}'!E${sgpaRowIdx}`
  }

  // Populate Summary rows 6..13 for Sems 1..8
  result.semesters.forEach((s, idx) => {
    const r = 6 + idx
    const row = summary.getRow(r)
    row.getCell(1).value = `Semester ${s.sem}`
    row.getCell(2).value = s.credits
    row.getCell(3).value = s.mode === 'sgpa' ? 'Official SGPA' : 'Subject scores'

    if (s.sem <= 4 || s.mode === 'sgpa') {
      row.getCell(4).value = s.isComplete && s.displaySgpa !== null ? s.displaySgpa : null
    } else if (s.isComplete && s.displaySgpa !== null) {
      const ref = semSgpaCellRef[s.sem as 5 | 6 | 7 | 8]
      row.getCell(4).value = ref
        ? { formula: ref, result: s.displaySgpa }
        : s.displaySgpa
    } else {
      row.getCell(4).value = null
    }
    row.getCell(4).numFmt = '0.00'
  })

  const cgpaRow = summary.getRow(15)
  cgpaRow.font = { bold: true, size: 12 }
  cgpaRow.getCell(1).value =
    CGPA_METHOD === 'credit-weighted' ? 'CGPA (credit-weighted)' : 'CGPA (average of completed SGPAs)'
  cgpaRow.getCell(2).value = `${result.countedCount} of ${result.totalSemesters} semesters`

  if (result.countedCount > 0 && result.cgpa !== null) {
    cgpaRow.getCell(4).value =
      CGPA_METHOD === 'credit-weighted'
        ? {
            formula: 'SUMPRODUCT(B6:B13,D6:D13)/SUMIF(D6:D13,">0",B6:B13)',
            result: Number(result.cgpa.toFixed(4)),
          }
        : {
            formula: 'AVERAGE(D6:D13)',
            result: Number(result.cgpa.toFixed(4)),
          }
    cgpaRow.getCell(4).numFmt = '0.00'
  } else {
    cgpaRow.getCell(4).value = null
  }

  return workbook
}

export async function exportCgpaWorkbook(params: {
  profile: CompleteProfile
  result: CgpaResult
}): Promise<string> {
  const workbook = await buildCgpaWorkbook(params)
  const buffer = await workbook.xlsx.writeBuffer()
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
  const filename = `cgpa-sheet-${formatExportDate()}.xlsx`

  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)

  return filename
}

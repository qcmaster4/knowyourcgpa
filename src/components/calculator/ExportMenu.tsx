'use client'

import { FileSpreadsheet, Printer } from 'lucide-react'
import { useState } from 'react'
import { Sheet } from '@/components/ui/Sheet'
import type { CgpaResult, CompleteProfile } from '@/lib/calc'
import { exportCgpaWorkbook } from '@/lib/export-xlsx'

export interface ExportMenuProps {
  open: boolean
  onClose: () => void
  profile: CompleteProfile
  result: CgpaResult
  onNotify: (message: string) => void
}

export function ExportMenu({
  open,
  onClose,
  profile,
  result,
  onNotify,
}: ExportMenuProps) {
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState<string | null>(null)

  const handleExcelExport = async () => {
    setExportError(null)
    setExporting(true)
    try {
      const filename = await exportCgpaWorkbook({ profile, result })
      onNotify(`Downloaded ${filename}`)
      onClose()
    } catch {
      setExportError('Could not generate the Excel file. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  const handlePdfPrint = () => {
    onClose()
    setTimeout(() => {
      window.print()
    }, 120)
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Export sheet"
      subtitle="Everything is generated locally in your browser."
    >
      <div className="space-y-3">
        <button
          type="button"
          disabled={exporting}
          onClick={handleExcelExport}
          className="flex min-h-[60px] w-full items-center gap-3.5 rounded-xl border border-border-strong bg-raised panel-edge px-4 py-3 text-left transition-colors duration-150 hover:border-accent/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 disabled:opacity-50 cursor-pointer"
        >
          <FileSpreadsheet className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
          <span className="block min-w-0">
            <span className="block text-sm font-medium text-text">
              {exporting ? 'Building Excel workbook…' : 'Download Excel (.xlsx)'}
            </span>
            <span className="mt-0.5 block text-xs text-text-secondary">
              Summary + Sem 5–8 sheets with live formulas and cached values.
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={handlePdfPrint}
          className="flex min-h-[60px] w-full items-center gap-3.5 rounded-xl border border-border-strong bg-raised panel-edge px-4 py-3 text-left transition-colors duration-150 hover:border-accent/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
        >
          <Printer className="h-5 w-5 shrink-0 text-text-secondary" strokeWidth={1.5} aria-hidden="true" />
          <span className="block min-w-0">
            <span className="block text-sm font-medium text-text">Print / Save as PDF</span>
            <span className="mt-0.5 block text-xs text-text-secondary">
              On your phone, choose Save as PDF in the print dialog.
            </span>
          </span>
        </button>

        {exportError ? (
          <p role="alert" className="text-xs text-danger">
            {exportError}
          </p>
        ) : null}
      </div>
    </Sheet>
  )
}

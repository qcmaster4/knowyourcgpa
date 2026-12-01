'use client'

import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Sheet } from '@/components/ui/Sheet'
import {
  MDM_COURSE3,
  TRACKS,
  VEC_OPTIONS,
  type MdmId,
  type TrackId,
  type VecId,
} from '@/data/curriculum'
import type { CompleteProfile } from '@/lib/calc'
import { storeActions } from '@/lib/store'

export interface SettingsSheetProps {
  open: boolean
  onClose: () => void
  profile: CompleteProfile
  onNotify: (msg: string) => void
}

export function SettingsSheet({
  open,
  onClose,
  profile,
  onNotify,
}: SettingsSheetProps) {
  const router = useRouter()
  const nameInputId = useId()
  const trackSelectId = useId()
  const mdmSelectId = useId()
  const vecSelectId = useId()
  const [confirmClear, setConfirmClear] = useState(false)

  const handleClose = () => {
    setConfirmClear(false)
    onClose()
  }

  const handleClearAll = () => {
    storeActions.clearAllData()
    setConfirmClear(false)
    onClose()
    router.push('/start')
  }

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      title="Settings"
      subtitle="Curriculum options & local data controls"
      maxWidthClass="sm:max-w-lg"
    >
      <div className="space-y-5">
        <div>
          <label htmlFor={nameInputId} className="block text-xs font-medium text-text">
            Your name (optional)
          </label>
          <p className="mt-0.5 text-xs text-text-secondary">
            Shown on your exported Excel sheet and PDF report.
          </p>
          <input
            id={nameInputId}
            name="student-name"
            type="text"
            autoComplete="name"
            value={profile.name}
            onChange={(e) => storeActions.setProfile({ name: e.target.value })}
            placeholder="e.g. Aarav Sharma…"
            className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-raised px-3 text-base text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          />
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <div>
            <label htmlFor={trackSelectId} className="block text-xs font-medium text-text">
              Specialization track
            </label>
            <select
              id={trackSelectId}
              value={profile.track}
              onChange={(e) => {
                storeActions.setProfile({ track: e.target.value as TrackId })
                onNotify('Updated specialization track')
              }}
              className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-raised px-3 text-sm text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
            >
              {(['aiml', 'csec'] as const).map((id) => (
                <option key={id} value={id} className="bg-raised text-text">
                  {TRACKS[id].short} — {TRACKS[id].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={mdmSelectId} className="block text-xs font-medium text-text">
              Multidisciplinary Minor (MDM)
            </label>
            <select
              id={mdmSelectId}
              value={profile.mdm}
              onChange={(e) => {
                storeActions.setProfile({ mdm: e.target.value as MdmId })
                onNotify('Updated MDM minor')
              }}
              className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-raised px-3 text-sm text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
            >
              {(['bi', 'ie', 'bd', 'rb'] as const).map((id) => (
                <option key={id} value={id} className="bg-raised text-text">
                  {MDM_COURSE3[id].title} ({MDM_COURSE3[id].code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={vecSelectId} className="block text-xs font-medium text-text">
              Value Education Course (Sem 5)
            </label>
            <select
              id={vecSelectId}
              value={profile.vec}
              onChange={(e) => {
                storeActions.setProfile({ vec: e.target.value as VecId })
                onNotify('Updated VEC course')
              }}
              className="mt-1.5 h-11 w-full rounded-lg border border-border-strong bg-raised px-3 text-sm text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 cursor-pointer"
            >
              {(['vec02', 'vec03', 'vec04', 'vec05'] as const).map((id) => (
                <option key={id} value={id} className="bg-raised text-text">
                  {VEC_OPTIONS[id].code} — {VEC_OPTIONS[id].name}
                </option>
              ))}
            </select>
          </div>

          <p className="text-xs text-text-tertiary">
            Scores for courses that no longer apply stay saved in local storage but are ignored in calculations.
          </p>
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <p className="text-xs leading-relaxed text-text-secondary">
            All data is stored only in this browser&apos;s <span className="font-mono text-text">localStorage</span>. Nothing is ever sent to any server.
          </p>

          {!confirmClear ? (
            <Button
              variant="danger"
              size="md"
              className="w-full"
              onClick={() => setConfirmClear(true)}
            >
              Clear all my data
            </Button>
          ) : (
            <div className="rounded-xl border border-danger/45 bg-danger/10 p-3.5">
              <p className="text-sm font-medium text-text">
                Erase all saved scores and track setup?
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                This permanently clears your local storage on this device and returns to setup.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <Button variant="danger" size="sm" onClick={handleClearAll}>
                  Yes, clear all data
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setConfirmClear(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Sheet>
  )
}

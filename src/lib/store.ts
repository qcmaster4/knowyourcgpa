'use client'

import { useSyncExternalStore } from 'react'
import { STORAGE_KEY } from '@/config/rules'
import type { MdmId, SemNo, TrackId, VecId } from '@/data/curriculum'
import { isValidGradePoint, isValidSgpa, type Entry, type Profile } from './calc'

export type AppState = {
  v: 1
  profile: Profile
  sgpaOnly: Record<1 | 2 | 3 | 4, number | null>
  semMode: Record<SemNo, 'subjects' | 'sgpa'>
  semSgpa: Record<SemNo, number | null>
  entries: Record<string, Entry>
}

export type StoreSnapshot = {
  hydrated: boolean
  state: AppState
  baseline: AppState
}

export function createEmptyState(): AppState {
  return {
    v: 1,
    profile: { track: null, mdm: null, vec: null, name: '' },
    sgpaOnly: { 1: null, 2: null, 3: null, 4: null },
    semMode: { 5: 'subjects', 6: 'subjects', 7: 'subjects', 8: 'subjects' },
    semSgpa: { 5: null, 6: null, 7: null, 8: null },
    entries: {},
  }
}

function isTrack(v: unknown): v is TrackId {
  return v === 'aiml' || v === 'csec'
}
function isMdm(v: unknown): v is MdmId {
  return v === 'bi' || v === 'ie' || v === 'bd' || v === 'rb'
}
function isVec(v: unknown): v is VecId {
  return v === 'vec02' || v === 'vec03' || v === 'vec04' || v === 'vec05'
}

function sanitizeNumberOrNull(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null
}

function sanitizeEntry(raw: unknown): Entry | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  if (r.mode === 'gp') {
    const gp = sanitizeNumberOrNull(r.gp)
    return { mode: 'gp', gp: gp !== null && isValidGradePoint(gp) ? gp : null }
  }
  if (r.mode === 'marks') {
    return {
      mode: 'marks',
      isa: sanitizeNumberOrNull(r.isa),
      mse: sanitizeNumberOrNull(r.mse),
      ese: sanitizeNumberOrNull(r.ese),
    }
  }
  return null
}

export function parseAppState(raw: string | null): AppState {
  const empty = createEmptyState()
  if (!raw) return empty
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    if (!parsed || typeof parsed !== 'object' || parsed.v !== 1) return empty

    const p = (parsed.profile && typeof parsed.profile === 'object'
      ? parsed.profile
      : {}) as Record<string, unknown>

    const profile: Profile = {
      track: isTrack(p.track) ? p.track : null,
      mdm: isMdm(p.mdm) ? p.mdm : null,
      vec: isVec(p.vec) ? p.vec : null,
      name: typeof p.name === 'string' ? p.name.slice(0, 80) : '',
    }

    const sOnly = (parsed.sgpaOnly && typeof parsed.sgpaOnly === 'object'
      ? parsed.sgpaOnly
      : {}) as Record<string, unknown>
    const sgpaOnly: Record<1 | 2 | 3 | 4, number | null> = {
      1: null,
      2: null,
      3: null,
      4: null,
    }
    for (const sem of [1, 2, 3, 4] as const) {
      const n = sanitizeNumberOrNull(sOnly[String(sem)])
      sgpaOnly[sem] = n !== null && isValidSgpa(n) ? n : null
    }

    const sMode = (parsed.semMode && typeof parsed.semMode === 'object'
      ? parsed.semMode
      : {}) as Record<string, unknown>
    const semMode: Record<SemNo, 'subjects' | 'sgpa'> = {
      5: sMode['5'] === 'sgpa' ? 'sgpa' : 'subjects',
      6: sMode['6'] === 'sgpa' ? 'sgpa' : 'subjects',
      7: sMode['7'] === 'sgpa' ? 'sgpa' : 'subjects',
      8: sMode['8'] === 'sgpa' ? 'sgpa' : 'subjects',
    }

    const sSgpa = (parsed.semSgpa && typeof parsed.semSgpa === 'object'
      ? parsed.semSgpa
      : {}) as Record<string, unknown>
    const semSgpa: Record<SemNo, number | null> = { 5: null, 6: null, 7: null, 8: null }
    for (const sem of [5, 6, 7, 8] as const) {
      const n = sanitizeNumberOrNull(sSgpa[String(sem)])
      semSgpa[sem] = n !== null && isValidSgpa(n) ? n : null
    }

    const rawEntries = (parsed.entries && typeof parsed.entries === 'object'
      ? parsed.entries
      : {}) as Record<string, unknown>
    const entries: Record<string, Entry> = {}
    for (const [key, val] of Object.entries(rawEntries)) {
      const clean = sanitizeEntry(val)
      if (clean) entries[key] = clean
    }

    return { v: 1, profile, sgpaOnly, semMode, semSgpa, entries }
  } catch {
    return empty
  }
}

const SERVER_SNAPSHOT: StoreSnapshot = {
  hydrated: false,
  state: createEmptyState(),
  baseline: createEmptyState(),
}

let clientSnapshot: StoreSnapshot = SERVER_SNAPSHOT
let initialized = false
const listeners = new Set<() => void>()

function readFromStorage(): AppState {
  if (typeof window === 'undefined') return createEmptyState()
  try {
    return parseAppState(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    return createEmptyState()
  }
}

function writeToStorage(state: AppState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota / private mode errors; in-memory state still works.
  }
}

function removeFromStorage(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore private mode errors.
  }
}

function ensureInitialized(): void {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  const initial = readFromStorage()
  clientSnapshot = {
    hydrated: true,
    state: initial,
    baseline: structuredClone(initial),
  }
  window.addEventListener('storage', (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return
    const next = readFromStorage()
    clientSnapshot = {
      hydrated: true,
      state: next,
      baseline: clientSnapshot.baseline,
    }
    emit()
  })
}

function emit(): void {
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void): () => void {
  ensureInitialized()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): StoreSnapshot {
  ensureInitialized()
  return clientSnapshot
}

function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT
}

function updateState(updater: (prev: AppState) => AppState): void {
  ensureInitialized()
  const next = updater(clientSnapshot.state)
  clientSnapshot = {
    ...clientSnapshot,
    hydrated: true,
    state: next,
  }
  writeToStorage(next)
  emit()
}

export const storeActions = {
  setProfile(patch: Partial<Profile>) {
    updateState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }))
  },
  completeOnboarding(profile: { track: TrackId; mdm: MdmId; vec: VecId }) {
    updateState((prev) => {
      const next: AppState = {
        ...prev,
        profile: { ...prev.profile, ...profile },
      }
      // Update baseline when onboarding completes so delta starts at 0.00
      clientSnapshot = {
        ...clientSnapshot,
        baseline: structuredClone(next),
      }
      return next
    })
  },
  setSgpaOnly(sem: 1 | 2 | 3 | 4, value: number | null) {
    updateState((prev) => ({
      ...prev,
      sgpaOnly: { ...prev.sgpaOnly, [sem]: value },
    }))
  },
  setSemMode(sem: SemNo, mode: 'subjects' | 'sgpa') {
    updateState((prev) => ({
      ...prev,
      semMode: { ...prev.semMode, [sem]: mode },
    }))
  },
  setSemSgpa(sem: SemNo, value: number | null) {
    updateState((prev) => ({
      ...prev,
      semSgpa: { ...prev.semSgpa, [sem]: value },
    }))
  },
  setCourseEntry(courseId: string, entry: Entry | null) {
    updateState((prev) => {
      const entries = { ...prev.entries }
      if (entry === null) {
        delete entries[courseId]
      } else {
        entries[courseId] = entry
      }
      return { ...prev, entries }
    })
  },
  resetSessionChanges() {
    ensureInitialized()
    const restored = structuredClone(clientSnapshot.baseline)
    clientSnapshot = {
      ...clientSnapshot,
      hydrated: true,
      state: restored,
    }
    writeToStorage(restored)
    emit()
  },
  clearAllData() {
    ensureInitialized()
    const empty = createEmptyState()
    clientSnapshot = {
      hydrated: true,
      state: empty,
      baseline: createEmptyState(),
    }
    removeFromStorage()
    emit()
  },
}

export function useAppStore(): StoreSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

import type { TaskDB } from './types'

const KEY = 'vibe_trainer_db_v1'

export function loadDB(fallback: TaskDB): TaskDB {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return structuredClone(fallback)
    const db = JSON.parse(raw) as TaskDB
    if (!db?.subjects) return structuredClone(fallback)
    return db
  } catch {
    return structuredClone(fallback)
  }
}

export function saveDB(db: TaskDB) {
  localStorage.setItem(KEY, JSON.stringify(db))
}

export function resetDB() {
  localStorage.removeItem(KEY)
}

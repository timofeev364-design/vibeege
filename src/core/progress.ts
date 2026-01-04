const KEY = 'vibe_trainer_progress_v1'

export type TopicProgress = {
  attempts: number
  correct: number
  timeSumSec: number
  ewmaCorrect: number
  updatedAt: number
}

export type SubjectProgress = {
  topics: Record<string, TopicProgress>
  byTaskNumber?: Record<number, { attempts: number; correct: number }>
  totalAttempts: number
  totalCorrect: number
  updatedAt: number
}

export type ProgressDB = {
  version: 1
  subjects: Record<string, SubjectProgress>
  dailyActivity?: Record<string, number> // YYYY-MM-DD -> count
  dailyTask?: { date: string; taskId: string; correct: boolean }
  favoriteTextbooks?: string[]
}

const DEFAULT_EWMA = 0.6
const ALPHA = 0.2

function fresh(): ProgressDB {
  return { version: 1, subjects: {}, dailyActivity: {} }
}

export function loadProgress(): ProgressDB {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return fresh()
    const obj = JSON.parse(raw) as ProgressDB
    if (!obj?.subjects) return fresh()
    return obj
  } catch {
    return fresh()
  }
}

export function saveProgress(db: ProgressDB) {
  localStorage.setItem(KEY, JSON.stringify(db))
}

export function resetProgress() {
  localStorage.removeItem(KEY)
}

function getTodayStr() {
  return new Date().toISOString().split('T')[0]
}

export function recordAttempt(args: {
  subjectId: string
  topic: string
  taskNumber?: number // NEW: 1..19
  correct: boolean
  timeSec: number
}) {
  const { subjectId, topic, correct, timeSec } = args
  const db = loadProgress()

  const sp: SubjectProgress =
    db.subjects[subjectId] ??
    (db.subjects[subjectId] = {
      topics: {},
      totalAttempts: 0,
      totalCorrect: 0,
      updatedAt: Date.now()
    })

  const tp: TopicProgress =
    sp.topics[topic] ??
    (sp.topics[topic] = {
      attempts: 0,
      correct: 0,
      timeSumSec: 0,
      ewmaCorrect: DEFAULT_EWMA,
      updatedAt: Date.now()
    })

  tp.attempts += 1
  tp.correct += correct ? 1 : 0

  // Minimal 15s charge for engagement if time tracking failed or was instant
  const chargeTime = (timeSec && timeSec > 0) ? timeSec : 15
  tp.timeSumSec += chargeTime

  tp.ewmaCorrect = (1 - ALPHA) * tp.ewmaCorrect + ALPHA * (correct ? 1 : 0)
  tp.updatedAt = Date.now()

  sp.totalAttempts += 1
  sp.totalCorrect += correct ? 1 : 0
  sp.updatedAt = Date.now()

  // Daily activity
  if (!db.dailyActivity) db.dailyActivity = {}
  const today = getTodayStr()
  db.dailyActivity[today] = (db.dailyActivity[today] || 0) + 1

  // Update byTaskNumber
  let finalTaskNum = args.taskNumber
  if (!finalTaskNum && topic) {
    const m = topic.match(/Задание\s+(\d+)/i)
    if (m) finalTaskNum = parseInt(m[1], 10)
  }

  if (finalTaskNum && !isNaN(finalTaskNum)) {
    if (!sp.byTaskNumber) sp.byTaskNumber = {}
    const entry = sp.byTaskNumber[finalTaskNum] || { attempts: 0, correct: 0 }
    entry.attempts += 1
    entry.correct += correct ? 1 : 0
    sp.byTaskNumber[finalTaskNum] = entry
  }

  saveProgress(db)
}

export function mastery(tp?: TopicProgress): number {
  if (!tp) return Math.round(DEFAULT_EWMA * 100)
  return Math.round(Math.max(0, Math.min(1, tp.ewmaCorrect)) * 100)
}

export function overallMastery(sp?: SubjectProgress): number {
  if (!sp) return Math.round(DEFAULT_EWMA * 100)
  const topics = Object.entries(sp.topics)
  if (!topics.length) return Math.round(DEFAULT_EWMA * 100)

  let wSum = 0
  let mSum = 0
  for (const [, tp] of topics) {
    const w = Math.max(1, tp.attempts) // веса по реальному опыту
    wSum += w
    mSum += w * mastery(tp)
  }
  return Math.round(mSum / wSum)
}

export function weakestTopics(
  sp: SubjectProgress | undefined,
  topN = 5
): Array<{ topic: string; m: number; attempts: number }> {
  if (!sp) return []
  return Object.entries(sp.topics)
    .map(([topic, tp]) => ({ topic, m: mastery(tp), attempts: tp.attempts }))
    .sort((a, b) => a.m - b.m || b.attempts - a.attempts)
    .slice(0, topN)
}

export function getWeakTaskNumbers(sp?: SubjectProgress, topN = 3): Array<{ num: number; acc: number; attempts: number }> {
  if (!sp || !sp.byTaskNumber) return []
  return Object.entries(sp.byTaskNumber)
    .map(([nStr, data]) => {
      const num = parseInt(nStr, 10)
      const acc = data.attempts > 0 ? (data.correct / data.attempts) * 100 : 0
      return { num, acc, attempts: data.attempts }
    })
    .filter(x => x.attempts >= 5) // Minimum 5 attempts to be considered "weak"
    .sort((a, b) => a.acc - b.acc) // Lowest accuracy first
    .slice(0, topN)
}

export function getStreak(db: ProgressDB): number {
  if (!db.dailyActivity) return 0
  const dates = Object.keys(db.dailyActivity).sort()
  if (!dates.length) return 0

  let streak = 0
  const today = getTodayStr()
  const oneDay = 24 * 60 * 60 * 1000

  // Check if today or yesterday has activity to start/continue streak
  let current = new Date()
  let dateStr = current.toISOString().split('T')[0]

  // If no activity today, check yesterday
  if (!db.dailyActivity[dateStr]) {
    current.setDate(current.getDate() - 1)
    dateStr = current.toISOString().split('T')[0]
    if (!db.dailyActivity[dateStr]) return 0 // Streak broken or not started
  }

  while (db.dailyActivity[dateStr] && db.dailyActivity[dateStr] >= 1) {
    streak++
    current.setDate(current.getDate() - 1)
    dateStr = current.toISOString().split('T')[0]
  }
  return streak
}

export function getGlobalStats() {
  const db = loadProgress()
  let totalAttempts = 0
  let totalCorrect = 0
  let totalTime = 0

  for (const sp of Object.values(db.subjects)) {
    totalAttempts += sp.totalAttempts
    totalCorrect += sp.totalCorrect
    for (const tp of Object.values(sp.topics)) {
      totalTime += tp.timeSumSec
    }
  }

  return {
    solved: totalCorrect,
    attempts: totalAttempts,
    accuracy: totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0,
    timeSec: totalTime,
    streak: getStreak(db)
  }
}

export function setDailyStatus(taskId: string, correct: boolean) {
  const db = loadProgress()
  db.dailyTask = {
    date: new Date().toISOString().split('T')[0],
    taskId,
    correct
  }
  saveProgress(db)
}

export function getDailyStatus() {
  return loadProgress().dailyTask
}


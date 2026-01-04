import type { Attempt, Mode, Session, Task } from '../core/types'

export const nowMs = () => Date.now()

export function makeAttempts(tasks: Task[]): Attempt[] {
  return tasks.map(t => ({
    
    taskId: t.id,
    startedAt: null,
    answeredAt: null,
    answer: '',
    isCorrect: null,
    runs: 0,
    penalty: 0,
    pointsAwarded: 0,
    hintsUsed: 0,
    hintLevelMax: 0,
    timeSec: 0,
    extra: {}
  }))
}

export function finalizeAttemptTiming(a: Attempt) {
  if (a.startedAt && !a.answeredAt) a.answeredAt = nowMs()
  if (a.startedAt && a.answeredAt) a.timeSec = Math.max(0, (a.answeredAt - a.startedAt) / 1000)
}

export function recomputeScore(session: Session) {
  const base = session.attempts.reduce((sum, a) => sum + (a.pointsAwarded || 0), 0)
  const pen = session.attempts.reduce((sum, a) => sum + (a.penalty || 0), 0)
  session.score = base - pen
}


export function createSession(params: {
  track: Session['track']
  subjectId: string
  setId: string
  mode: Mode
  timeLimitSec: number
  tasks: Task[]
}): Session {
  const { track, subjectId, setId, mode, timeLimitSec, tasks } = params
  const startedAt = nowMs()
  return {
    track,
    subjectId,
    setId,
    mode,
    timeLimitSec,
    tasks,
    attempts: makeAttempts(tasks),
    taskIdx: 0,
    startedAt,
    finishedAt: null,
    score: 0
  }
}

import type { Attempt, Task } from '../core/types'

const clamp = (a: number, b: number, x: number) => Math.max(a, Math.min(b, x))

export function computeIndependence(attempt: Attempt, task: Task, mode: 'training' | 'strict' | 'contest'): number {
  let s = 100
  const hl = attempt.hintLevelMax || 0
  if (hl === 1) s -= 12
  if (hl === 2) s -= 28
  if (hl >= 3) s -= 50

  const t = attempt.timeSec || 0
  if ((task.difficulty ?? 1) >= 3 && t > 0 && t < 8) s -= 18
  if ((task.difficulty ?? 1) >= 4 && t > 0 && t < 12) s -= 12

  if (mode === 'strict' && hl > 0) s -= 30
  return clamp(0, 100, s)
}

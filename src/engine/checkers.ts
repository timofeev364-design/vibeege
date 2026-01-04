import type { AnswerKey, Task } from '../core/types'

export function normalizeNumber(raw: string): number | null {
  const s = String(raw ?? '').trim().replace(',', '.')
  if (!s) return null
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

export function checkShort(task: Task, userAnswer: string): { ok: boolean; note?: string } {
  const key = task.answerKey as AnswerKey | undefined
  if (!key) return { ok: false, note: 'Нет ключа ответа' }

  if (key.kind === 'string') return { ok: userAnswer.trim() === key.value.trim() }

  if (key.kind === 'number') {
    const ua = normalizeNumber(userAnswer)
    if (ua === null) return { ok: false, note: 'Ответ должен быть числом' }
    const tol = key.tol ?? 1e-9
    return { ok: Math.abs(ua - key.value) <= tol }
  }

  if (key.kind === 'set') {
    const ua = userAnswer.trim().replace(/\s+/g, '')
    return { ok: key.values.map(v => v.trim().replace(/\s+/g, '')).includes(ua) }
  }

  return { ok: false, note: 'Неизвестный тип ключа' }
}

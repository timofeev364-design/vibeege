// src/engine/metrics.ts
// Простые метрики для отчёта. Без “магии”, но стабильно.

type TopicStat = {
  attempts?: number
  correct?: number
  mastery?: number // если у тебя уже где-то считается 0..1
}

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n))
}

function topicMastery(t: TopicStat): number {
  if (typeof t.mastery === 'number') return clamp(t.mastery, 0, 1)
  const att = t.attempts ?? 0
  const cor = t.correct ?? 0
  if (att <= 0) return 0
  return clamp(cor / att, 0, 1)
}

/**
 * Прогноз на 0..100 по текущему прогрессу предмета.
 * subject можно не использовать — оставлен на будущее.
 */
export function predictScore100(subject: any, sp: any): number {
  const topicsObj: Record<string, TopicStat> =
    sp?.topics ?? sp?.byTopic ?? sp?.topicStats ?? {}

  const arr = Object.values(topicsObj)
  if (!arr.length) return 0

  let sum = 0
  let wsum = 0

  for (const t of arr) {
    const m = topicMastery(t)
    const a = t.attempts ?? 0
    const w = 1 + Math.log1p(Math.max(0, a)) // больше попыток = больше вес
    sum += m * w
    wsum += w
  }

  const avg = wsum ? sum / wsum : 0
  // лёгкий “подъём” чтобы не было вечных 0 на старте
  const boosted = 0.15 + 0.85 * avg
  return clamp(Math.round(boosted * 100), 0, 100)
}

// На всякий случай алиас (если где-то импортируют другое имя)
export const predictScore = predictScore100


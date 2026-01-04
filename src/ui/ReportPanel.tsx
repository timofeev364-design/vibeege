import React, { useMemo } from 'react'
import type { Session, TaskDB } from '../core/types'
import { computeIndependence } from '../engine/independence'
import { loadProgress, overallMastery, weakestTopics } from '../core/progress'
import { predictScore100 } from '../engine/metrics'

export default function ReportPanel({
  session,
  db,
  subjectId
}: {
  session: Session | null
  db: TaskDB
  subjectId: string
}) {
  const progressDB = useMemo(() => loadProgress(), [session?.score, session?.taskIdx, subjectId])
  const subj = useMemo(() => db.subjects.find(s => s.id === subjectId) ?? null, [db, subjectId])

  const sp = progressDB.subjects[subjectId]
  const persistMastery = overallMastery(sp)
  const weak = weakestTopics(sp, 6)
  const pred100 = subj ? predictScore100(subj, sp) : null

  const summary = useMemo(() => {
    if (!session) return null
    const total = session.tasks.length
    const correct = session.attempts.filter(a => a.isCorrect === true).length
    const acc = total ? correct / total : 0

    let wSum = 0
    let indSum = 0
    for (let i = 0; i < total; i++) {
      const t = session.tasks[i]
      const a = session.attempts[i]
      const w = 1 + 0.25 * (t.difficulty || 1) + 0.15 * (t.points || 1)
      const ind = computeIndependence(a, t, session.mode)
      wSum += w
      indSum += w * ind
    }
    return { acc, indAvg: wSum ? indSum / wSum : 0 }
  }, [session])

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-base font-semibold">Постоянный прогресс</div>
            <div className="mt-1 text-xs text-white/65">Сохраняется между сессиями</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Kpi label="Мастерство" value={`${persistMastery}%`} />
            <Kpi label="Прогноз /100" value={pred100 === null ? '—' : String(pred100)} />
          </div>
        </div>

        <div className="my-4 h-px bg-white/10" />

        {weak.length === 0 ? (
          <div className="text-sm text-white/65">Пока нет данных — реши 3–5 задач.</div>
        ) : (
          <div className="space-y-2">
            {weak.map(x => (
              <div key={x.topic} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold">{x.topic}</div>
                  <div className="text-xs text-white/70">
                    {x.m}% · {x.attempts} попыток
                  </div>
                </div>
                <ProgressBar value={x.m} />
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <div className="text-base font-semibold">Отчёт по сессии</div>
        <div className="mt-1 text-xs text-white/65">Для текущей сессии</div>

        <div className="my-4 h-px bg-white/10" />

        <div className="flex flex-wrap gap-2">
          <Kpi label="Баллы" value={session ? String(session.score) : '—'} />
          <Kpi label="Точность" value={summary ? `${Math.round(summary.acc * 100)}%` : '—'} />
          <Kpi label="Самост." value={summary ? `${Math.round(summary.indAvg)}%` : '—'} />
        </div>
      </Card>
    </div>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glow">{children}</div>
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80">
      {label}: <b className="text-white">{value}</b>
    </span>
  )
}

function ProgressBar({ value }: { value: number }) {
  const v = Math.max(0, Math.min(100, value))
  return (
    <div className="mt-2 h-2 overflow-hidden rounded-full border border-white/10 bg-white/5">
      <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-blue-400 to-violet-400" style={{ width: `${v}%` }} />
    </div>
  )
}


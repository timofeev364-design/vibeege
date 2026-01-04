import { recordAttempt } from '../core/progress'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import type { Session, Task } from '../core/types'
import { checkShort } from '../engine/checkers'
import { runCodeTask } from '../engine/codeRunner'
import { finalizeAttemptTiming, recomputeScore } from '../engine/session'
import { MathText } from '../components/MathText'
import { TaskMedia } from '../components/TaskMedia'

function fmtTime(sec: number) {
  sec = Math.max(0, Math.floor(sec))
  const m = String(Math.floor(sec / 60)).padStart(2, '0')
  const s = String(sec % 60).padStart(2, '0')
  return `${m}:${s}`
}

export default function PlayerScreen({
  session,
  onUpdateSession,
  onFinish,
  toast
}: {
  session: Session
  onUpdateSession: (s: Session) => void
  onFinish: () => void
  toast: (m: string) => void
}) {
  const [tick, setTick] = useState(0)
  const startedAt = session.startedAt

  useEffect(() => {
    const id = window.setInterval(() => setTick(x => x + 1), 250)
    return () => window.clearInterval(id)
  }, [])

  const elapsed = useMemo(() => (Date.now() - startedAt) / 1000, [tick, startedAt])
  const remain = useMemo(() => (session.timeLimitSec > 0 ? Math.max(0, session.timeLimitSec - elapsed) : null), [elapsed, session.timeLimitSec])

  useEffect(() => {
    if (session.timeLimitSec > 0 && remain !== null && remain <= 0 && !session.finishedAt) {
      const s = structuredClone(session)
      s.finishedAt = Date.now()
      recomputeScore(s)
      onUpdateSession(s)
      toast('Время вышло. Сессия завершена.')
    }
  }, [remain, session, onUpdateSession, toast])

  const task = session.tasks[session.taskIdx]
  const attempt = session.attempts[session.taskIdx]

  useEffect(() => {
    if (attempt && attempt.startedAt === null) {
      const s = structuredClone(session)
      s.attempts[s.taskIdx].startedAt = Date.now()
      onUpdateSession(s)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.taskIdx])

  if (!task || !attempt) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glow">
        <div className="rounded-2xl border border-dashed border-white/15 bg-amber-300/10 p-3 text-sm text-white/80">
          <b>Нет заданий.</b> Вернись домой и импортируй набор.
        </div>
      </div>
    )
  }

  const progress = Math.round(((session.taskIdx + 1) / Math.max(1, session.tasks.length)) * 100)

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glow">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold">Сессия</div>
          <div className="mt-1 text-xs text-white/70">
            {session.mode === 'strict' ? 'строгий режим' : 'тренировка'} · задача {session.taskIdx + 1}/{session.tasks.length}
          </div>
        </div>
        <div className="text-xs text-white/70">
          ⏱️ {fmtTime(elapsed)} {session.timeLimitSec > 0 && remain !== null ? ` / осталось ${fmtTime(remain)}` : ''}
        </div>
      </div>

      <div className="my-4 h-px bg-white/10" />

      <div className="h-2 overflow-hidden rounded-full border border-white/10 bg-white/5">
        <div className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs text-white/80">
        <Tag k="Тема" v={task.topic} />
        <Tag k="Сложность" v={'★'.repeat(task.difficulty)} />
        <Tag k="Тип" v={task.type === 'short' ? 'краткий ответ' : 'код (JS)'} />
        <Tag k="Очки" v={String(task.points)} />
      </div>

      <div className="my-4 h-px bg-white/10" />

      <div className="text-sm leading-relaxed whitespace-pre-wrap">
        <b className="mr-2">{session.taskIdx + 1}.</b>
        <div className="inline-block align-top">
          <MathText text={task.statement} />
        </div>
        {task.image && (
          <div className="mt-4 max-w-md">
            <TaskMedia assetKey={task.image} className="w-full" />
          </div>
        )}
      </div>

      <div className="mt-3">
        {task.type === 'short' ? (
          <ShortAnswer task={task} session={session} onUpdateSession={onUpdateSession} toast={toast} />
        ) : (
          <CodeTask task={task} session={session} onUpdateSession={onUpdateSession} toast={toast} />
        )}
      </div>

      {attempt.hintLevelMax > 0 && task.hints?.length ? (
        <div className="mt-3 rounded-2xl border border-dashed border-white/15 bg-amber-300/10 p-3 text-xs text-white/85">
          <div className="font-semibold">Подсказки</div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-white/80">
            {task.hints.slice(0, Math.min(attempt.hintLevelMax, task.hints.length)).map((h, i) => (
              <li key={i}>
                <MathText text={h} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="my-4 h-px bg-white/10" />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10" onClick={() => nav(session, onUpdateSession, -1)}>
            Назад
          </button>
          <button
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10"
            onClick={() => {
              const isLast = session.taskIdx >= session.tasks.length - 1
              if (isLast) onFinish()
              else nav(session, onUpdateSession, +1)
            }}
          >
            Далее
          </button>
        </div>

        <div className="flex gap-2">
          <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10" onClick={() => hint(session, onUpdateSession, toast)}>
            Подсказка
          </button>
          <button
            className="rounded-xl border border-blue-400/35 bg-gradient-to-b from-blue-400/25 to-blue-400/10 px-4 py-2 text-sm font-semibold hover:from-blue-400/30 hover:to-blue-400/15"
            onClick={() => toast('Для проверки нажми “Проверить”/“Запустить тесты” внутри задания.')}
          >
            Проверить
          </button>
        </div>
      </div>
    </div>
  )
}

function Tag({ k, v }: { k: string; v: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
      {k}: <b className="text-white/90">{v}</b>
    </span>
  )
}

function nav(session: Session, onUpdateSession: (s: Session) => void, dir: -1 | 1) {
  const s = structuredClone(session)
  const a = s.attempts[s.taskIdx]
  finalizeAttemptTiming(a)
  s.taskIdx = Math.max(0, Math.min(s.tasks.length - 1, s.taskIdx + dir))
  onUpdateSession(s)
}

function hint(session: Session, onUpdateSession: (s: Session) => void, toast: (m: string) => void) {
  const s = structuredClone(session)
  const t = s.tasks[s.taskIdx]
  const a = s.attempts[s.taskIdx]

  if (s.mode !== 'training') {
    toast('В строгом/контест режиме подсказки отключены.')
    return
  }


  if (!t.hints?.length) {
    toast('Для этой задачи подсказок пока нет.')
    return
  }
  a.hintsUsed += 1
  a.hintLevelMax = Math.min((a.hintLevelMax || 0) + 1, t.hints.length)
  onUpdateSession(s)
}

function ShortAnswer({
  task,
  session,
  onUpdateSession,
  toast
}: {
  task: Task
  session: Session
  onUpdateSession: (s: Session) => void
  toast: (m: string) => void
}) {
  const a = session.attempts[session.taskIdx]
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[260px] flex-1">
        <div className="mb-1 text-xs text-white/70">Ответ</div>
        <input
          value={a.answer}
          onChange={e => {
            const s = structuredClone(session)
            s.attempts[s.taskIdx].answer = e.target.value
            onUpdateSession(s)
          }}
          className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-blue-400/15"
          placeholder="Введите ответ…"
        />
      </div>

      <div className="min-w-[260px] flex-1">
        <div className="mb-1 text-xs text-white/70">Комментарий</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-white/80 min-h-[44px]">
          {a.isCorrect === null ? (
            'Пока не проверяли.'
          ) : a.isCorrect ? (
            <span className="text-emerald-300 font-semibold">Верно.</span>
          ) : (
            <span className="text-rose-300 font-semibold">Неверно.</span>
          )}
        </div>
      </div>

      <button
        className="rounded-xl border border-blue-400/35 bg-gradient-to-b from-blue-400/25 to-blue-400/10 px-4 py-2 text-sm font-semibold hover:from-blue-400/30 hover:to-blue-400/15"
        onClick={() => {
          const s = structuredClone(session)
          const a2 = s.attempts[s.taskIdx]
          const res = checkShort(task, a2.answer)
          a2.isCorrect = res.ok
          a2.pointsAwarded = res.ok ? task.points : 0
          finalizeAttemptTiming(a2)
          recordAttempt({
            subjectId: task.subjectId,
            topic: task.topic,
            correct: res.ok,
            timeSec: a2.timeSec
          })
          recomputeScore(s)
          onUpdateSession(s)
          if (res.note) toast(res.note)
        }}
      >
        Проверить
      </button>

      {a.isCorrect !== null ? (
        <div className="mt-3 w-full rounded-2xl border border-dashed border-white/15 bg-white/5 p-3 text-xs text-white/80">
          <div className="font-semibold">Разбор</div>
          <div className="mt-2 text-white/70">
            <MathText text={task.solutionNote ?? '—'} />
          </div>
        </div>
      ) : null}
    </div>
  )
}

function CodeTask({
  task,
  session,
  onUpdateSession,
  toast
}: {
  task: Task
  session: Session
  onUpdateSession: (s: Session) => void
  toast: (m: string) => void
}) {
  const a = session.attempts[session.taskIdx]
  const code = (a.extra.code as string | undefined) ?? task.codeTemplate ?? 'function solve(input){return ""}'
  const [out, setOut] = useState<string>('—')
  const [status, setStatus] = useState<'—' | 'AC' | 'WA'>('—')
  const codeRef = useRef<HTMLTextAreaElement | null>(null)

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-dashed border-white/15 bg-amber-300/10 p-3 text-xs text-white/85">
        <b>Правило:</b> объяви функцию{' '}
        <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5 font-mono text-[11px]">solve(input)</span> и верни строку с \n в конце.
        <div className="mt-1 text-white/70">Это локальный прототип: код выполняется в браузере через eval().</div>
      </div>

      <div>
        <div className="mb-1 text-xs text-white/70">Код</div>
        <textarea
          ref={codeRef}
          defaultValue={code}
          spellCheck={false}
          className="min-h-[260px] w-full resize-y rounded-2xl border border-white/10 bg-black/20 p-3 font-mono text-[12.5px] leading-relaxed outline-none focus:ring-4 focus:ring-blue-400/15"
          onChange={e => {
            const s = structuredClone(session)
            s.attempts[s.taskIdx].extra.code = e.target.value
            onUpdateSession(s)
          }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10"
          onClick={() => {
            const src = codeRef.current?.value ?? code
            const includeHidden = session.mode === 'contest'
            const res = runCodeTask(task, src, { includeHidden })

            const s = structuredClone(session)
            const a2 = s.attempts[s.taskIdx]

            a2.extra.code = src
            a2.extra.lastRun = res.details

            a2.runs = (a2.runs || 0) + 1

            // штраф: первая попытка бесплатна, дальше +5 за запуск
            if (session.mode === 'contest') {
              const penaltyPerRun = 5
              a2.penalty = Math.max(0, a2.runs - 1) * penaltyPerRun
            } else {
              a2.penalty = 0
            }

            a2.isCorrect = res.ok
            a2.pointsAwarded = res.ok ? task.points : 0

            finalizeAttemptTiming(a2)
            recordAttempt({
              subjectId: task.subjectId,
              topic: task.topic,
              correct: res.ok,
              timeSec: a2.timeSec
            })

            recomputeScore(s)
            onUpdateSession(s)

            setOut(res.details)
            setStatus(res.ok ? 'AC' : 'WA')
            toast(res.ok ? (includeHidden ? 'AC (sample+hidden)' : 'AC') : 'WA')

          }}
        >
          Запустить тесты
        </button>

        <span className="text-xs text-white/70">
          Вердикт: {status === 'AC' ? <b className="text-emerald-300">AC</b> : status === 'WA' ? <b className="text-rose-300">WA</b> : '—'}
        </span>
      </div>
      <span className="text-xs text-white/70">
        Запуски: <b className="text-white/90">{a.runs || 0}</b> · Штраф: <b className="text-white/90">{a.penalty || 0}</b>
      </span>


      <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-white/80 whitespace-pre-wrap">{out}</div>
    </div>
  )
}

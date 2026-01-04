import React, { useMemo } from 'react'
import type { Mode, Subject, TaskDB, Track } from '../core/types'

export default function HomeScreen({
  db,
  track,
  subjectId,
  setId,
  mode,
  timeMin,
  count,
  onChange,
  onStart,
  onQuickDemo
}: {
  db: TaskDB
  track: Track
  subjectId: string
  setId: string
  mode: Mode
  timeMin: number
  count: number
  onChange: (patch: Partial<{ track: Track; subjectId: string; setId: string; mode: Mode; timeMin: number; count: number }>) => void
  onStart: () => void
  onQuickDemo: () => void
}) {
  const subjects = useMemo(() => db.subjects.filter(s => s.track === track), [db, track])
  const subject: Subject | undefined = useMemo(() => db.subjects.find(s => s.id === subjectId), [db, subjectId])
  const sets = subject?.sets ?? []

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glow">
      <div className="text-base font-semibold">Старт</div>
      <div className="mt-1 text-xs leading-relaxed text-white/70">
        Выбери трек, предмет и набор — и сразу решай. Это Day‑1 перенос в VSCode (React + TS + Tailwind).
      </div>

      <div className="my-4 h-px bg-white/10" />

      <div className="flex flex-wrap gap-3">
        <Field label="Трек">
          <select
            value={track}
            onChange={e => onChange({ track: e.target.value as Track })}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-blue-400/15"
          >
            <option value="exam">Экзамены (ЕГЭ/ОГЭ)</option>
            <option value="olymp">Олимпиады</option>
          </select>
        </Field>

        <Field label="Предмет">
          <select
            value={subjectId}
            onChange={e => onChange({ subjectId: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-blue-400/15"
          >
            {subjects.map(s => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Набор / вариант">
          <select
            value={setId}
            onChange={e => onChange({ setId: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-blue-400/15"
          >
            {sets.map(ss => (
              <option key={ss.id} value={ss.id}>
                {ss.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-3 flex flex-wrap gap-3">
        <Field label="Режим">
          <select
           value={mode}
            onChange={e => onChange({ mode: e.target.value as Mode })}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-blue-400/15"
>
        <option value="training">Тренировка (подсказки можно)</option>
  {track === 'exam' ? (
    <option value="strict">Пробник (строго)</option>
  ) : (
    <option value="contest">Контест (строго)</option>
  )}
</select>

        </Field>

        <Field label="Длительность (строгий/контест)">
          <select
            value={String(timeMin)}
            onChange={e => onChange({ timeMin: Number(e.target.value) })}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-blue-400/15"
          >
            <option value="0">Без таймера</option>
            <option value="20">20 минут</option>
            <option value="45">45 минут</option>
            <option value="120">120 минут</option>
          </select>
        </Field>

        <Field label="Размер сессии">
          <select
            value={String(count)}
            onChange={e => onChange({ count: Number(e.target.value) })}
            className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-blue-400/15"
          >
            <option value="0">Все задания набора</option>
            <option value="5">5 заданий</option>
            <option value="10">10 заданий</option>
            <option value="20">20 заданий</option>
          </select>
        </Field>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          onClick={onStart}
          className="rounded-xl border border-blue-400/35 bg-gradient-to-b from-blue-400/25 to-blue-400/10 px-4 py-2 text-sm font-semibold hover:from-blue-400/30 hover:to-blue-400/15"
        >
          Начать
        </button>
        <button onClick={onQuickDemo} className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10">
          Демо‑сессия (2+2)
        </button>
        <div className="text-xs text-white/55">
          Для информатики олимпа: код — функция{' '}
          <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5 font-mono text-[11px] text-white/80">solve(input)</span>
        </div>
      </div>

      <div className="my-4 h-px bg-white/10" />

      <div className="rounded-2xl border border-dashed border-white/15 bg-amber-300/10 p-3 text-xs leading-relaxed text-white/85">
        <div className="font-semibold">Что есть уже сегодня</div>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-white/80">
          <li>2 трека: Экзамены / Олимпиады</li>
          <li>Математика проф: краткий ответ + проверка</li>
          <li>Информатика олимп: код (JS) + запуск тестов</li>
          <li>Подсказки ступенями (в тренировке), запрет подсказок в строгом режиме</li>
          <li>Импорт/экспорт JSON</li>
        </ul>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-[240px] flex-1">
      <div className="mb-1 text-xs text-white/70">{label}</div>
      {children}
    </div>
  )
}

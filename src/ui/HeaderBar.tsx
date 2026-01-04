import React, { useEffect, useMemo, useState } from 'react'

function fmtTime(sec: number) {
  sec = Math.max(0, Math.floor(sec))
  const m = String(Math.floor(sec / 60)).padStart(2, '0')
  const s = String(sec % 60).padStart(2, '0')
  return `${m}:${s}`
}

export default function HeaderBar({
  onHome,
  onExport,
  onImport,
  onReset
}: {
  onHome: () => void
  onExport: () => void
  onImport: () => void
  onReset: () => void
}) {
  const [t0] = useState(() => Date.now())
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setTick(x => x + 1), 250)
    return () => window.clearInterval(id)
  }, [])
  const elapsed = useMemo(() => (Date.now() - t0) / 1000, [tick, t0])

  return (
    <div className="sticky top-4 z-10 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 shadow-glow backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl border border-white/15 bg-gradient-to-br from-blue-400/90 via-violet-400/60 to-white/10 shadow-glow" />
          <div>
            <div className="text-sm font-semibold">Vibe‑Тренажёр (VSCode)</div>
            <div className="text-xs text-white/70">
              Экзамены + Олимпиады · Математика профиль + Информатика
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80">
            ⏱️ {fmtTime(elapsed)}
          </div>
          <button onClick={onHome} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10">
            Домой
          </button>
          <button onClick={onExport} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10">
            Экспорт базы
          </button>
          <button onClick={onImport} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10">
            Импорт JSON
          </button>
          <button
            onClick={onReset}
            className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs font-semibold hover:bg-rose-400/15"
          >
            Сброс
          </button>
        </div>
      </div>
    </div>
  )
}

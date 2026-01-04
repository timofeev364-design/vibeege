import React, { useEffect, useState } from 'react'

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null)
  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(null), 2600)
    return () => clearTimeout(t)
  }, [msg])
  return { msg, toast: (m: string) => setMsg(m) }
}

export default function Toast({ msg }: { msg: string | null }) {
  return (
    <div
      className={[
        'fixed right-4 bottom-4 max-w-[420px] rounded-2xl border border-white/10 bg-black/35 px-4 py-3 shadow-glow backdrop-blur',
        msg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      ].join(' ')}
    >
      <div className="text-sm leading-relaxed">{msg ?? ''}</div>
    </div>
  )
}

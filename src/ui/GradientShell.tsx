import React from 'react'

export default function GradientShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0b1020] text-white overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 -left-40 h-[700px] w-[900px] rounded-full bg-blue-400/25 blur-3xl" />
        <div className="absolute -top-40 right-[-220px] h-[650px] w-[850px] rounded-full bg-violet-400/20 blur-3xl" />
        <div className="absolute bottom-[-260px] left-[45%] h-[700px] w-[900px] rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1020] to-[#0b1a2a]" />
      </div>
      {children}
    </div>
  )
}

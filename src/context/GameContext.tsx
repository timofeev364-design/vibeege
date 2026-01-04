import React, { createContext, useContext, useState, useEffect, useMemo } from 'react'
import { defaultDB } from '../core/defaultDB'
import { loadDB, resetDB, saveDB } from '../core/storage'
import { createSession, recomputeScore } from '../engine/session'
import type { Mode, Session, Track, TaskDB } from '../core/types'

interface GameContextType {
    db: TaskDB
    track: Track
    subjectId: string
    setId: string
    mode: Mode
    session: Session | null
    setSession: (s: Session | null) => void

    // Actions
    setTrack: (t: Track) => void
    setSubjectId: (id: string) => void
    setSetId: (id: string) => void
    setMode: (m: Mode) => void
    startSession: (config: { timeMin: number; count: number }) => void
    quickDemo: () => void
    finishSession: () => void
    clearSession: () => void
    resetProgress: () => void
    importDB: (data: any) => void
    exportDB: () => void
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: React.ReactNode }) {
    const [db, setDB] = useState<TaskDB>(() => loadDB(defaultDB))
    const [track, setTrack] = useState<Track>('exam')
    const [subjectId, setSubjectId] = useState('math_profile')
    const [setId, setSetId] = useState('demo_math_01')
    const [mode, setMode] = useState<Mode>('training')
    const [session, setSession] = useState<Session | null>(null)

    // Sync defaults when track changes
    const subjectsByTrack = useMemo(() => db.subjects.filter(s => s.track === track), [db, track])

    useEffect(() => {
        if (!subjectsByTrack.length) return
        if (!subjectsByTrack.some(s => s.id === subjectId)) {
            setSubjectId(subjectsByTrack[0].id)
            setSetId(subjectsByTrack[0].sets[0]?.id ?? '')
        }
    }, [track, subjectsByTrack, subjectId])

    useEffect(() => {
        const subj = db.subjects.find(s => s.id === subjectId)
        if (!subj) return
        if (!subj.sets.some(ss => ss.id === setId)) {
            setSetId(subj.sets[0]?.id ?? '')
        }
    }, [db, subjectId, setId])

    const startSession = ({ timeMin, count }: { timeMin: number; count: number }) => {
        const subj = db.subjects.find(s => s.id === subjectId)
        const ss = subj?.sets.find(x => x.id === setId)
        if (!subj || !ss) throw new Error('Набор не найден')

        let tasks = ss.tasks.slice().sort(() => Math.random() - 0.5)
        if (count > 0) tasks = tasks.slice(0, count)

        const timeLimitSec = mode === 'strict' && timeMin > 0 ? timeMin * 60 : 0
        const s = createSession({ track, subjectId, setId, mode, timeLimitSec, tasks })
        setSession(s)
    }

    const quickDemo = () => {
        const math = db.subjects.find(s => s.id === 'math_profile')?.sets[0]?.tasks?.slice(0, 2) ?? []
        const inf = db.subjects.find(s => s.id === 'inf_olymp')?.sets[0]?.tasks?.slice(0, 2) ?? []
        const tasks = [...math, ...inf].sort(() => Math.random() - 0.5)
        const s = createSession({ track: 'mixed', subjectId: '__mixed__', setId: '__demo__', mode: 'training', timeLimitSec: 0, tasks })
        setSession(s)
    }

    const finishSession = () => {
        if (!session) return
        const s = structuredClone(session)
        s.finishedAt = Date.now()
        recomputeScore(s)
        setSession(s)
    }

    const clearSession = () => setSession(null)

    const resetProgress = () => {
        resetDB()
        const fresh = structuredClone(defaultDB)
        setDB(fresh)
        saveDB(fresh)
        setSession(null)
        setTrack('exam')
    }

    const importDB = (obj: any) => {
        setDB(obj)
        saveDB(obj)
    }

    const exportDB = () => {
        const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'vibe_task_db.json'
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <GameContext.Provider value={{
            db, track, subjectId, setId, mode, session, setSession,
            setTrack, setSubjectId, setSetId, setMode,
            startSession, quickDemo, finishSession, clearSession, resetProgress, importDB, exportDB
        }}>
            {children}
        </GameContext.Provider>
    )
}

export const useGame = () => {
    const context = useContext(GameContext)
    if (!context) throw new Error('useGame must be used within a GameProvider')
    return context
}

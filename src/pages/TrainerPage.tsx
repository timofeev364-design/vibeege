import React, { useState, Suspense } from 'react'
import { useGame } from '../context/GameContext'
import HomeScreen from '../ui/HomeScreen'
import PlayerScreen from '../ui/PlayerScreen'
import ErrorBoundary from '../ui/ErrorBoundary'

// Lazy load report to save initial bundle size
const ReportPanel = React.lazy(() => import('../ui/ReportPanel'))

export default function TrainerPage() {
    const {
        db, track, subjectId, setId, mode, session,
        setTrack, setSubjectId, setSetId, setMode,
        startSession, quickDemo, finishSession, setSession
    } = useGame()

    // Local state for the configuration form
    const [timeMin, setTimeMin] = useState(0)
    const [count, setCount] = useState(10)

    const handleConfigChange = (patch: Partial<any>) => {
        if (patch.track) setTrack(patch.track)
        if (patch.subjectId) setSubjectId(patch.subjectId)
        if (patch.setId) setSetId(patch.setId)
        if (patch.mode) setMode(patch.mode)
        if (typeof patch.timeMin === 'number') setTimeMin(patch.timeMin)
        if (typeof patch.count === 'number') setCount(patch.count)
    }

    const handleStart = () => {
        startSession({ timeMin, count })
    }

    return (
        <div className="p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-[1600px] mx-auto">
            <div className="space-y-6">
                {!session ? (
                    <div className="animate-in fade-in slide-in-from-left duration-500">
                        <HomeScreen
                            db={db}
                            track={track}
                            subjectId={subjectId}
                            setId={setId}
                            mode={mode}
                            timeMin={timeMin}
                            count={count}
                            onChange={handleConfigChange}
                            onStart={handleStart}
                            onQuickDemo={quickDemo}
                        />
                    </div>
                ) : (
                    <div className="animate-in zoom-in duration-300">
                        <PlayerScreen
                            session={session}
                            onUpdateSession={setSession}
                            onFinish={finishSession}
                            toast={(msg) => console.log(msg) /* specific toast hook needed */}
                        />
                    </div>
                )}
            </div>

            <div className="animate-in fade-in slide-in-from-right duration-500 delay-100">
                <ErrorBoundary>
                    <Suspense fallback={<div className="text-white/50">Загрузка аналитики...</div>}>
                        <ReportPanel session={session} db={db} subjectId={subjectId} />
                    </Suspense>
                </ErrorBoundary>
            </div>
        </div>
    )
}

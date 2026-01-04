import { useState, useMemo } from 'react'
import { useGame } from '../context/GameContext'
import { CleanCard } from '../components/design/CleanCard'
import { MinimalButton } from '../components/design/MinimalButton'
import { useNavigate } from 'react-router-dom'
import { TrendingUp, Award, Clock, Zap, BrainCircuit, ArrowRight, CheckCircle } from 'lucide-react'
import { MathText } from '../components/MathText'
import { TaskMedia } from '../components/TaskMedia'
import { getGlobalStats, loadProgress, overallMastery, weakestTopics, getWeakTaskNumbers, setDailyStatus } from '../core/progress'
import { cn } from '../lib/utils'

import { TaskSolver } from '../components/TaskSolver'
import { AnimatePresence, motion } from 'framer-motion'

export default function DashboardPage() {
    const { db, quickDemo } = useGame()
    const navigate = useNavigate()
    const [isSolverOpen, setIsSolverOpen] = useState(false)

    // Real Stats
    const stats = useMemo(() => getGlobalStats(), []) // computes once on mount
    const progressDB = useMemo(() => loadProgress(), [isSolverOpen]) // reload when solver closes (to update stats)

    // Task of the Day Logic
    const dailyTask = useMemo(() => {
        const todayStr = new Date().toISOString().split('T')[0]
        const hash = todayStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        const subj = db.subjects[0] // Default to first subject (Math)
        if (!subj) return null

        const allTasks = subj.sets.flatMap(s => s.tasks)
        // Filter for tasks with images or rich content for better vibe? or just any.
        // Let's filter for non-trivial ones if possible, but for now ANY is fine.
        if (!allTasks.length) return null

        return allTasks[hash % allTasks.length]
    }, [db])

    const dailyStatus = progressDB.dailyTask
    const isDailySolved = dailyStatus?.date === new Date().toISOString().split('T')[0] && dailyStatus?.taskId === dailyTask?.id && dailyStatus?.correct



    const mathSubjectId = db.subjects[0]?.id || 'math_profile'
    const sp = progressDB.subjects[mathSubjectId]
    const mastery = overallMastery(sp)
    const weak = weakestTopics(sp, 3)

    return (
        <div className="p-6 lg:p-12 max-w-7xl mx-auto space-y-12">
            {/* Hero Section */}
            <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
                <div className="space-y-6 max-w-2xl relative z-10">
                    {/* ... Hero Content ... */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        Готов к сезону экзаменов
                    </div>
                    <div className="flex items-center gap-4">
                        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tight leading-none uppercase">
                            СДАЙ <span className="text-red-500">ЕГЭ!</span>
                        </h1>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed max-w-lg">
                        Персональный ИИ-тренажер. Минимум шума, максимум фокуса.
                        Решай задачи, получай инсайты, расти над собой.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <MinimalButton variant="primary" size="lg" onClick={() => navigate('/train')}>
                            Начать тренировку <ArrowRight className="w-4 h-4 ml-2" />
                        </MinimalButton>
                        <MinimalButton variant="ghost" size="lg" onClick={quickDemo}>
                            Демо версия
                        </MinimalButton>
                    </div>
                </div>

                {/* Daily Task Card (Replaces Hero Image) */}
                <div className="hidden lg:block relative w-[400px]">
                    {dailyTask ? (
                        <div
                            className={cn(
                                "relative z-10 w-full bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border-4 border-white dark:border-slate-700 overflow-hidden cursor-pointer group transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-500/20",
                                isDailySolved ? "border-emerald-500/50" : "border-white dark:border-slate-700"
                            )}
                            onClick={() => setIsSolverOpen(true)}
                        >
                            {/* Header */}
                            <div className={cn("p-6", isDailySolved ? "bg-emerald-500 text-white" : "bg-gradient-to-br from-blue-600 to-violet-600 text-white")}>
                                <div className="flex items-center gap-3 mb-2">
                                    {isDailySolved ? <CheckCircle className="w-6 h-6" /> : <Zap className="w-6 h-6 animate-pulse" />}
                                    <span className="font-bold tracking-wider uppercase text-sm">
                                        {isDailySolved ? "Выполнено" : "Задача дня"}
                                    </span>
                                </div>
                                <div className="opacity-90 text-sm font-medium">
                                    {isDailySolved ? "Отличный результат! Заходи завтра." : "Реши задачу и продли стрик!"}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-4">
                                <div className="text-sm font-serif text-slate-800 dark:text-slate-200 line-clamp-6 leading-relaxed">
                                    <MathText text={dailyTask.statement} />
                                </div>
                                {dailyTask.image && (
                                    <div className="rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700 h-32 flex items-center justify-center bg-slate-50 dark:bg-slate-900/50">
                                        <TaskMedia assetKey={dailyTask.image} className="w-full h-full max-h-32 object-contain" />
                                    </div>
                                )}

                                <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                                    <span>{dailyTask.topic.split('.')[0]}</span>
                                    <span className={cn("px-2 py-1 rounded-full font-bold", isDailySolved ? "bg-emerald-100 text-emerald-600" : "bg-blue-50 text-blue-600")}>
                                        {isDailySolved ? "SOLVED" : "Start ->"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="w-full h-64 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-slate-400">
                            Нет задачи на сегодня
                        </div>
                    )}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Решено (верно)', value: stats.solved, icon: Award, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' },
                    { label: 'Точность', value: `${stats.accuracy}%`, icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
                    { label: 'Время в потоке', value: `${Math.round(stats.timeSec / 60)}м`, icon: Clock, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
                    { label: 'Стрик', value: `${stats.streak} дн`, icon: Zap, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
                ].map((stat, i) => (
                    <CleanCard key={i} className="p-6 flex items-center gap-4 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                            <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
                        </div>
                    </CleanCard>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Progress Logic */}
                <div className="lg:col-span-2 space-y-8">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Мой прогресс</h2>

                    {/* Overall Progress Card */}
                    <CleanCard className="p-8 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                        <div className="flex justify-between items-end mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Общий прогресс</h3>
                                <p className="text-slate-500 dark:text-slate-400">Средний уровень по всем темам</p>
                            </div>
                            <div className="text-4xl font-black text-blue-500">{mastery}%</div>
                        </div>
                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${mastery}%` }} />
                        </div>
                    </CleanCard>

                    {/* Progress Map 1-19 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <Award className="w-5 h-5 text-blue-500" />
                                Карта прогресса ЕГЭ
                            </h3>
                            <div className="grid grid-cols-5 sm:grid-cols-5 gap-2">
                                {Array.from({ length: 19 }, (_, i) => i + 1).map(num => {
                                    const d = sp?.byTaskNumber?.[num]
                                    const attempts = d?.attempts || 0
                                    const acc = attempts > 0 ? Math.round((d!.correct / attempts) * 100) : 0

                                    let colorClass = "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500" // No attempts
                                    if (attempts > 0) {
                                        if (acc < 40) colorClass = "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                                        else if (acc < 70) colorClass = "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
                                        else colorClass = "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                                    }

                                    return (
                                        <div key={num} className={cn("aspect-square rounded-lg flex flex-col items-center justify-center text-xs font-bold transition-all hover:scale-105 cursor-default", colorClass)}>
                                            <span className="text-sm">{num}</span>
                                            {attempts > 0 && <span className="text-[10px] opacity-80">{acc}%</span>}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Weak Numbers */}
                        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-red-500" />
                                Слабые места
                            </h3>
                            {getWeakTaskNumbers(sp).length > 0 ? (
                                <div className="space-y-3">
                                    {getWeakTaskNumbers(sp).map(w => (
                                        <div key={w.num} className="flex justify-between items-center text-sm p-2 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-100 dark:border-slate-700/50">
                                            <span className="font-semibold text-slate-700 dark:text-slate-300">Задание №{w.num}</span>
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs text-slate-400">{w.attempts} попыток</span>
                                                <span className="font-mono font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-1.5 rounded">{Math.round(w.acc)}%</span>
                                            </div>
                                        </div>
                                    ))}
                                    <MinimalButton
                                        size="sm"
                                        variant="ghost"
                                        className="w-full mt-4 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                        onClick={() => navigate('/train', { state: { mode: 'weak_spots', numbers: getWeakTaskNumbers(sp).map(w => w.num) } })}
                                    >
                                        Тренировать эти номера
                                    </MinimalButton>
                                </div>
                            ) : (
                                <div className="text-slate-500 text-sm leading-relaxed">
                                    Пока нет явных пробелов. <br />
                                    <span className="text-xs opacity-75">(Нужно минимум 5 попыток на задание, чтобы оно попало сюда)</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Subjects Sidebar */}
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Курсы</h2>
                    <div className="space-y-4">
                        {db.subjects.map(subject => (
                            <CleanCard key={subject.id} className="p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" onClick={() => navigate('/train')}>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                        <BrainCircuit className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white">{subject.name}</h3>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">{subject.sets.length} наборов задач</div>
                                    </div>
                                </div>
                            </CleanCard>
                        ))}
                    </div>
                </div>
            </div>

            {/* Task Solver Modal */}
            <AnimatePresence>
                {isSolverOpen && dailyTask && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                            onClick={() => setIsSolverOpen(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="relative w-full max-w-2xl h-full max-h-[85vh] z-10"
                        >
                            <TaskSolver
                                task={dailyTask}
                                onClose={() => setIsSolverOpen(false)}
                                onComplete={(correct: boolean) => {
                                    if (correct) {
                                        setDailyStatus(dailyTask.id, true)
                                        setIsSolverOpen(false)
                                    }
                                }}
                            />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}

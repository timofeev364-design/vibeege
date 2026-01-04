import { useState, useMemo } from 'react'
import { MinimalButton } from './design/MinimalButton'
import { CleanCard } from './design/CleanCard'
import { MathText } from './MathText'
import { TaskMedia } from './TaskMedia'
import { Task, AnswerKey } from '../core/types'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, Check, X, AlertCircle } from 'lucide-react'
import { cn } from '../lib/utils'
import { checkShort } from '../engine/checkers'
import { recordAttempt } from '../core/progress'

type Props = {
    task: Task
    onClose: () => void
    onComplete?: (correct: boolean) => void
}

export function TaskSolver({ task, onClose, onComplete }: Props) {
    const [answer, setAnswer] = useState('')
    const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle')
    const [hintsShown, setHintsShown] = useState(0)

    const check = () => {
        if (!task) return
        const res = checkShort(task, answer)
        if (res.ok) {
            setStatus('correct')
            recordAttempt({
                subjectId: task.subjectId,
                topic: task.topic,
                correct: true,
                timeSec: 0 // TODO: tracking
            })
            onComplete?.(true)
        } else {
            setStatus('incorrect')
            recordAttempt({
                subjectId: task.subjectId,
                topic: task.topic,
                correct: false,
                timeSec: 0
            })
            onComplete?.(false)
        }
    }

    return (
        <div className="flex flex-col h-full max-h-[80vh] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl w-full max-w-2xl mx-auto border border-slate-200 dark:border-slate-700">
            <div className="p-6 overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
                <div className="flex justify-between mb-4">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{task.topic}</span>
                    <div className="flex gap-2">
                        {task.difficulty === 5 && <span className="bg-red-100 text-red-600 px-2 rounded text-xs">Hard</span>}
                    </div>
                </div>

                <div className="text-lg md:text-xl text-slate-800 dark:text-slate-100 font-serif leading-relaxed mb-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                        <div className="flex-1">
                            <MathText text={task.statement} />
                        </div>
                        {task.image && (
                            <div className="lg:w-1/3 shrink-0">
                                <TaskMedia assetKey={task.image} className="w-full" />
                            </div>
                        )}
                    </div>
                </div>


                <div className="space-y-4">
                    {task.hints?.slice(0, hintsShown).map((h, i) => (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={i} className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 rounded-lg text-sm flex gap-2">
                            <HelpCircle className="w-4 h-4 mt-0.5 shrink-0" />
                            <MathText text={h} />
                        </motion.div>
                    ))}

                    {task.hints && hintsShown < task.hints.length && status !== 'correct' && (
                        <button
                            onClick={() => setHintsShown(h => h + 1)}
                            className="text-xs text-slate-400 hover:text-blue-500 underline decoration-dashed"
                        >
                            Показать подсказку ({task.hints.length - hintsShown} left)
                        </button>
                    )}
                </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
                {status === 'correct' ? (
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 mb-2">
                            <Check className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Верно!</h3>
                        <div className="text-slate-600 dark:text-slate-400 text-sm">
                            <MathText text={task.solutionNote || "Отличное решение."} />
                        </div>
                        <MinimalButton onClick={onClose} className="w-full">Отлично</MinimalButton>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        <input
                            value={answer}
                            onChange={e => { setAnswer(e.target.value); setStatus('idle') }}
                            onKeyDown={e => e.key === 'Enter' && check()}
                            placeholder="Введите ответ..."
                            className={cn(
                                "w-full px-4 py-3 rounded-xl border outline-none font-medium transition-all bg-white dark:bg-slate-800 text-slate-900 dark:text-white",
                                status === 'incorrect'
                                    ? "border-red-300 bg-red-50 text-red-900 focus:ring-2 focus:ring-red-200 dark:bg-red-900/10 dark:border-red-800"
                                    : "border-slate-200 dark:border-slate-700 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/20"
                            )}
                        />
                        {status === 'incorrect' && (
                            <div className="text-red-500 text-sm font-medium flex items-center gap-1">
                                <X className="w-4 h-4" /> Неверно, попробуйте еще раз
                            </div>
                        )}
                        <div className="flex gap-3">
                            <MinimalButton variant="secondary" className="flex-1" onClick={onClose}>Отмена</MinimalButton>
                            <MinimalButton variant="primary" className="flex-[2]" onClick={check}>
                                Проверить
                            </MinimalButton>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

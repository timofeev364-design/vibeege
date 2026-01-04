import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MinimalButton } from '../components/design/MinimalButton'
import { CleanCard } from '../components/design/CleanCard'
import { MathText } from '../components/MathText'
import { TaskMedia } from '../components/TaskMedia'
import { ChevronDown, ChevronUp, CheckCircle, HelpCircle } from 'lucide-react'


interface TaskCardProps {
    task: {
        id: string
        statement: string
        points: number
        solutionNote?: string
        image?: string
    }
    showSolution?: boolean
}

export function TaskCard({ task, showSolution = false }: TaskCardProps) {
    const [isExpanded, setIsExpanded] = useState(false)

    return (
        <CleanCard className="p-0 overflow-hidden border-slate-200">
            {/* Header / Statement */}
            <div className="p-6 bg-white">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-slate-100 rounded text-xs font-mono text-slate-500">#{task.id}</span>
                        <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-semibold">{task.points} pts</span>
                    </div>
                    <MinimalButton variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </MinimalButton>
                </div>

                <div className="text-lg text-slate-800 leading-relaxed font-serif">
                    <MathText text={task.statement} />
                    {task.image && (
                        <div className="mt-4 rounded-xl overflow-hidden border border-slate-100">
                            <TaskMedia assetKey={task.image} className="w-full max-w-sm" />
                        </div>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                <MinimalButton variant="ghost" size="sm" className="bg-white border border-slate-200">
                    <HelpCircle className="w-4 h-4 mr-2 text-slate-400" />
                    Hint
                </MinimalButton>
                <MinimalButton variant="primary" size="sm">
                    Submit Answer
                </MinimalButton>
            </div>

            {/* Solution / Expansion */}
            <AnimatePresence>
                {(isExpanded || showSolution) && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-emerald-50/50 border-t border-emerald-100"
                    >
                        <div className="p-6">
                            <div className="flex items-center gap-2 mb-3 text-emerald-700 font-semibold">
                                <CheckCircle className="w-5 h-5" />
                                Solution
                            </div>
                            <div className="text-slate-700 leading-relaxed">
                                <MathText text={task.solutionNote || "Solution not available yet."} />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </CleanCard>
    )
}

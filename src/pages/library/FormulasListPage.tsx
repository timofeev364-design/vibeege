import { useNavigate } from 'react-router-dom'
import { CleanCard } from '../../components/design/CleanCard'
import { MinimalButton } from '../../components/design/MinimalButton'
import { formulasDB } from '../../data/formulasDB'
import { ArrowLeft, Calculator } from 'lucide-react'
import { cn } from '../../lib/utils'

export default function FormulasListPage() {
    const navigate = useNavigate()
    const taskNumbers = Array.from({ length: 19 }, (_, i) => i + 1)

    return (
        <div className="p-6 lg:p-12 max-w-7xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-4">
                <MinimalButton variant="ghost" onClick={() => navigate('/library')}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Назад
                </MinimalButton>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Формулы</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {taskNumbers.map(num => {
                    const data = formulasDB[String(num)]
                    const hasData = !!data

                    return (
                        <CleanCard
                            key={num}
                            className={cn(
                                "p-6 transition-all hover:shadow-lg group cursor-pointer border-slate-200 dark:border-slate-800",
                                !hasData && "opacity-50 grayscale cursor-not-allowed"
                            )}
                            onClick={() => hasData && navigate(`/library/formulas/${num}`)}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                                    {num}
                                </div>
                                {hasData && (
                                    <div className="text-xs font-medium px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                                        {data.items.length} ф-л
                                    </div>
                                )}
                            </div>
                            <h3 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">
                                {data?.title || "Тема в разработке"}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                                {hasData ? "Кликните чтобы открыть список формул." : "Скоро добавим материалы."}
                            </p>
                        </CleanCard>
                    )
                })}
            </div>
        </div>
    )
}

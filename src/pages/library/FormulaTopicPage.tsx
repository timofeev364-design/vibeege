import { useParams, useNavigate } from 'react-router-dom'
import { CleanCard } from '../../components/design/CleanCard'
import { MinimalButton } from '../../components/design/MinimalButton'
import { MathText } from '../../components/MathText'
import { formulasDB } from '../../data/formulasDB'
import { ArrowLeft, Zap } from 'lucide-react'

export default function FormulaTopicPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const data = formulasDB[id || '']

    if (!data) {
        return (
            <div className="p-12 text-center text-slate-500">
                Тема не найдена или еще не добавлена.
                <div className="mt-4">
                    <MinimalButton onClick={() => navigate('/library/formulas')}>Вернуться</MinimalButton>
                </div>
            </div>
        )
    }

    return (
        <div className="p-6 lg:p-12 max-w-4xl mx-auto space-y-8 animate-in slide-in-from-right-8 duration-500">
            <div className="flex flex-col gap-4">
                <MinimalButton variant="ghost" onClick={() => navigate('/library/formulas')} className="self-start">
                    <ArrowLeft className="w-4 h-4 mr-2" /> К списку
                </MinimalButton>

                <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                        <div className="text-sm font-bold text-blue-500 mb-1 uppercase tracking-wider">Задание №{id}</div>
                        <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">{data.title}</h1>
                    </div>
                    <MinimalButton variant="primary" onClick={() => navigate('/train')}>
                        <Zap className="w-4 h-4 mr-2" /> Тренировать
                    </MinimalButton>
                </div>
            </div>

            <div className="grid gap-6">
                {data.items.map((item, i) => (
                    <CleanCard key={i} className="p-6 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow">
                        <div className="text-xl md:text-2xl text-slate-800 dark:text-slate-100 font-serif mb-4 overflow-x-auto pb-2">
                            <MathText text={`$$${item.latex}$$`} />
                        </div>
                        {item.note && (
                            <div className="text-sm text-slate-500 dark:text-slate-400 border-l-2 border-blue-200 dark:border-blue-900 pl-3">
                                <MathText text={item.note} />
                            </div>
                        )}
                    </CleanCard>
                ))}
            </div>
        </div>
    )
}
